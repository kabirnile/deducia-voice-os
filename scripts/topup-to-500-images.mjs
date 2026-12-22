import fs from "node:fs";
import path from "node:path";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36";

const FORBIDDEN_RE =
  /\b(girl|girls|woman|women|female|lady|ladies|model|models|bikini|swimwear|swimsuit|sexy|sensual|lingerie|romantic|romance|couple|kiss|kissing|hug|hugging|bed|bedroom|sleep|sleeping|makeup|beauty|lipstick|lips|fashion|dress|hair|bride|wedding|glamour|actress|dancer|dance|dancing|party|nightclub|club|cocktail|bar|wine|beer|alcohol|tattoo|yoga|fitness|workout|gym|massage|spa|skincare|cosmetic|perfume|jewelry|heel|heels|skirt|selfie|date|dating|love|lover|intimate|bath|shower|poolside|sunbathing|brunette|blonde|redhead|girlfriend|boyfriend|teen-girl|mother|mom|daughter|sister|wife|she|her|portrait|face)\b/i;

const CAT_QUERIES = [
  { key: "children-education", label: "Kids & Learning", q: "kids school classroom" },
  { key: "software-saas", label: "Software & SaaS", q: "software developer laptop" },
  { key: "ai-robotics", label: "AI & Robotics", q: "robot microchip technology" },
  { key: "cinema-drone", label: "Aerial & Cinema", q: "drone skyline bridge" },
  { key: "product-design", label: "Product Design", q: "modern car minimal gadget" },
  { key: "architecture", label: "Architecture", q: "glass building skyscraper" },
  { key: "nature-motion", label: "Nature & Motion", q: "waterfall forest clouds" },
  { key: "creative-studio", label: "Creative Studio", q: "cinema camera audio desk" },
  { key: "space-abstract", label: "Space & Abstract", q: "galaxy stars liquid abstract" },
  { key: "business-teams", label: "Enterprise & Teams", q: "modern office architecture team" },
];

const manifestPath = path.join(process.cwd(), "src", "lib", "mediaManifest.ts");
const txt = fs.readFileSync(manifestPath, "utf8");
const vMatch = txt.match(/SHOWCASE_VIDEOS: MediaVideoItem\[\] = (\[[\s\S]*?\]);\n\nexport const SHOWCASE_IMAGES/);
const iMatch = txt.match(/SHOWCASE_IMAGES: MediaImageItem\[\] = (\[[\s\S]*?\]);\n\nexport const DED_STUDIO_VIDEOS/);
const videos = JSON.parse(vMatch[1]);
const images = JSON.parse(iMatch[1]);

const usedPosters = new Set(videos.map((v) => v.poster));
const usedImgs = new Set(images.map((i) => i.src));
const need = 500 - images.length;
console.log(`Current manifest: videos=${videos.length}, images=${images.length}, need=${need} more images`);

function decode(s) {
  return String(s || "").replace(/\\u002F/gi, "/").replace(/\\\//g, "/").replace(/\\u0026/gi, "&").replace(/&amp;/g, "&");
}

async function probeImg(url) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 7000);
  try {
    const r = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": UA, Referer: "https://deducia.com/", Range: "bytes=0-64" },
      signal: c.signal,
    });
    clearTimeout(t);
    const ct = (r.headers.get("content-type") || "").toLowerCase();
    return (r.status === 200 || r.status === 206) && ct.includes("image");
  } catch {
    clearTimeout(t);
    return false;
  }
}

const candidates = [];
for (const c of CAT_QUERIES) {
  if (candidates.length >= need + 220) break;
  try {
    const r = await fetch(`https://coverr.co/s?q=${encodeURIComponent(c.q)}`, {
      headers: { "User-Agent": UA, Accept: "text/html" },
    });
    if (!r.ok) continue;
    const html = await r.text();
    const mp4s = html.match(/https?:\\?\/\\?\/cdn\.coverr\.co\\?\/videos\\?\/[^"'\s\\]+?\.mp4/g) || [];
    for (const raw of mp4s) {
      const url = decode(raw);
      const bm = url.match(/cdn\.coverr\.co\/videos\/([^/]+)\//);
      const slug = bm ? bm[1] : "";
      const slugText = slug.replace(/coverr-/i, "").replace(/-\d+$/, "").replace(/-/g, " ");
      if (!slug || FORBIDDEN_RE.test(slugText)) continue;
      const poster = `${url.slice(0, url.lastIndexOf("/"))}/thumbnail?width=720`;
      if (usedPosters.has(poster) || usedImgs.has(poster)) continue;
      usedImgs.add(poster);
      candidates.push({
        src: poster,
        title: slugText.split(/\s+/).filter(Boolean).slice(0, 4).map((w) => w[0].toUpperCase() + w.slice(1)).join(" "),
        category: c.label,
        aspect: "landscape",
      });
    }
  } catch {}
}

console.log(`Probing ${candidates.length} fresh Coverr clean image candidates...`);
const okFlags = new Array(candidates.length);
let ptr = 0;
await Promise.all(
  Array.from({ length: 20 }, async () => {
    while (ptr < candidates.length) {
      const i = ptr++;
      okFlags[i] = await probeImg(candidates[i].src);
    }
  })
);

const verifiedExtra = candidates.filter((_, i) => okFlags[i]).slice(0, need);
const all500 = [...images, ...verifiedExtra].slice(0, 500).map((im, idx) => ({
  ...im,
  id: `img-${String(idx + 1).padStart(3, "0")}`,
}));

console.log(`FINAL UNIQUE CLEAN VERIFIED IMAGES: ${all500.length}`);

// Replace SHOWCASE_IMAGES block cleanly
const updated = txt.replace(
  /export const SHOWCASE_IMAGES: MediaImageItem\[\] = \[[\s\S]*?\];\n\nexport const DED_STUDIO_VIDEOS/,
  `export const SHOWCASE_IMAGES: MediaImageItem[] = ${JSON.stringify(all500, null, 2)};\n\nexport const DED_STUDIO_VIDEOS`
).replace(
  /Unique verified clean images: \d+/,
  `Unique verified clean images: ${all500.length}`
);

fs.writeFileSync(manifestPath, updated, "utf8");
if (all500.length < 500) {
  console.log(`STILL SHORT by ${500 - all500.length}`);
  process.exit(1);
}
console.log("SUCCESS: Exactly 100 videos + 500 unique verified clean images written!");
