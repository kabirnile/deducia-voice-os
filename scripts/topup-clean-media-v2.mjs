import fs from "node:fs";
import sharp from "sharp";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const FORBIDDEN_RE =
  /\b(girl|girls|woman|women|female|lady|ladies|model|models|bikini|swimwear|swimsuit|sexy|sensual|lingerie|romantic|romance|couple|kiss|kissing|hug|hugging|bed|bedroom|sleep|sleeping|makeup|beauty|lipstick|lips|fashion|dress|hair|bride|wedding|glamour|actress|dancer|dance|dancing|party|nightclub|club|cocktail|bar|wine|beer|alcohol|tattoo|yoga|fitness|workout|gym|massage|spa|skincare|cosmetic|perfume|jewelry|heel|heels|skirt|selfie|date|dating|love|lover|intimate|bath|shower|poolside|sunbathing|brunette|blonde|redhead|girlfriend|boyfriend|teen-girl|mother|mom|daughter|sister|wife)\b/i;

const pool = JSON.parse(fs.readFileSync("E:\\.cache\\media-v2\\clean-pool.json", "utf8"));

const existingVideoUrls = new Set(pool.videos.map((v) => v.src));
const existingVideoIds = new Set(pool.videos.map((v) => String(v.id)));
const existingPosters = new Set(pool.videos.map((v) => v.poster));
const existingImgUrls = new Set(pool.images.map((i) => i.src));

async function fetchHtml(url) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 14000);
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
      signal: c.signal,
    });
    clearTimeout(t);
    if (!r.ok) return "";
    return await r.text();
  } catch {
    clearTimeout(t);
    return "";
  }
}

function cleanText(s) {
  return s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}

function extractMixkit(html, cat) {
  const items = [];
  const seen = new Set();
  const regex = /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:720|360|1080)\.mp4/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const id = m[1];
    if (seen.has(id) || existingVideoIds.has(id)) continue;
    seen.add(id);

    const chunk = html.slice(Math.max(0, m.index - 700), Math.min(html.length, m.index + 700));
    const slugM = chunk.match(/\/free-stock-video\/([a-z0-9-]+)-\d+\/?/i);
    const altM = chunk.match(/alt="([^"]{4,100})"/i);
    const slug = slugM ? slugM[1] : "";
    const alt = altM ? cleanText(altM[1]) : "";
    const label = alt || slug.replace(/-/g, " ");
    if (!label || FORBIDDEN_RE.test(slug) || FORBIDDEN_RE.test(alt)) continue;

    // Exclude human-portrait ambiguity outside education/saas/business
    if (/\b(man|men|person|people|face)\b/i.test(label) && !["children-education", "software-saas", "business-teams"].includes(cat)) {
      continue;
    }

    items.push({
      id,
      slug,
      title: label.split(/\s+/).slice(0, 4).join(" "),
      fullTitle: label,
      src: `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`,
      poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`,
      t1: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-1.jpg`,
      t2: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-2.jpg`,
      category: cat,
    });
  }
  return items;
}

async function checkOrientation(item) {
  const c1 = new AbortController();
  const t1 = setTimeout(() => c1.abort(), 7000);
  try {
    const vr = await fetch(item.src, {
      method: "GET",
      headers: { "User-Agent": UA, Referer: "https://deducia.com/", Range: "bytes=0-1024" },
      signal: c1.signal,
    });
    clearTimeout(t1);
    const vct = (vr.headers.get("content-type") || "").toLowerCase();
    if (!((vr.status === 200 || vr.status === 206) && vct.includes("video"))) return null;
  } catch {
    clearTimeout(t1);
    return null;
  }

  const c2 = new AbortController();
  const t2 = setTimeout(() => c2.abort(), 7000);
  try {
    const pr = await fetch(item.poster, {
      method: "GET",
      headers: { "User-Agent": UA, Referer: "https://deducia.com/" },
      signal: c2.signal,
    });
    clearTimeout(t2);
    const pct = (pr.headers.get("content-type") || "").toLowerCase();
    if (!(pr.status === 200 && pct.includes("image"))) return null;
    const buf = Buffer.from(await pr.arrayBuffer());
    const meta = await sharp(buf).metadata();
    if (!meta.width || !meta.height) return null;
    return {
      ...item,
      width: meta.width,
      height: meta.height,
      format: meta.width >= meta.height ? "16:9" : "9:16",
    };
  } catch {
    clearTimeout(t2);
    return null;
  }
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

async function runPool(items, conc, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: conc }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    })
  );
  return out;
}

// 1. Discover genuine Mixkit vertical URL pattern & pages
console.log("Testing Mixkit vertical URL patterns...");
const VERTICAL_DISCOVERY = [
  { url: "https://mixkit.co/free-stock-video/vertical/", cat: "cinema-drone" },
  { url: "https://mixkit.co/free-stock-video/vertical/?page=2", cat: "nature-motion" },
  { url: "https://mixkit.co/free-stock-video/vertical/?page=3", cat: "architecture" },
  { url: "https://mixkit.co/free-stock-video/vertical/?page=4", cat: "space-abstract" },
  { url: "https://mixkit.co/free-stock-video/vertical/?page=5", cat: "product-design" },
  { url: "https://mixkit.co/free-stock-video/nature/?orientation=vertical", cat: "nature-motion" },
  { url: "https://mixkit.co/free-stock-video/city/?orientation=vertical", cat: "cinema-drone" },
  { url: "https://mixkit.co/free-stock-video/technology/?orientation=vertical", cat: "ai-robotics" },
  { url: "https://mixkit.co/free-stock-video/abstract/?orientation=vertical", cat: "space-abstract" },
  { url: "https://mixkit.co/free-stock-video/business/?orientation=vertical", cat: "business-teams" },
  { url: "https://mixkit.co/free-stock-video/computer/?orientation=vertical", cat: "software-saas" },
  { url: "https://mixkit.co/free-stock-video/school/?orientation=vertical", cat: "children-education" },
  { url: "https://mixkit.co/free-stock-video/studio/?orientation=vertical", cat: "creative-studio" },
  { url: "https://mixkit.co/free-stock-video/architecture/?orientation=vertical", cat: "architecture" },
  { url: "https://mixkit.co/free-stock-video/coffee/?orientation=vertical", cat: "product-design" },
  { url: "https://mixkit.co/free-stock-video/discover/vertical/", cat: "cinema-drone" },
  { url: "https://mixkit.co/free-stock-video/tag/vertical/", cat: "nature-motion" },
  { url: "https://mixkit.co/free-stock-video/tag/vertical/?page=2", cat: "space-abstract" },
  { url: "https://mixkit.co/free-stock-video/tag/vertical/?page=3", cat: "architecture" },
];

const candidateVerticals = [];
const candidateAll = [];
const seenNewIds = new Set();

for (const entry of VERTICAL_DISCOVERY) {
  const html = await fetchHtml(entry.url);
  if (!html) continue;
  const items = extractMixkit(html, entry.cat);
  console.log(`  ${entry.url} -> ${items.length} clean items`);
  for (const it of items) {
    if (seenNewIds.has(it.id)) continue;
    seenNewIds.add(it.id);
    candidateVerticals.push(it);
    candidateAll.push(it);
  }
}

// 2. Also inspect extra landscape/category pages (page 2 & 3) for MORE clean images (>550 candidates!)
const EXTRA_IMG_PAGES = [
  ["https://mixkit.co/free-stock-video/nature/?page=2", "nature-motion"],
  ["https://mixkit.co/free-stock-video/nature/?page=3", "nature-motion"],
  ["https://mixkit.co/free-stock-video/city/?page=2", "cinema-drone"],
  ["https://mixkit.co/free-stock-video/city/?page=3", "cinema-drone"],
  ["https://mixkit.co/free-stock-video/technology/?page=2", "ai-robotics"],
  ["https://mixkit.co/free-stock-video/technology/?page=3", "ai-robotics"],
  ["https://mixkit.co/free-stock-video/business/?page=2", "business-teams"],
  ["https://mixkit.co/free-stock-video/business/?page=3", "business-teams"],
  ["https://mixkit.co/free-stock-video/abstract/?page=2", "space-abstract"],
  ["https://mixkit.co/free-stock-video/space/?page=2", "space-abstract"],
  ["https://mixkit.co/free-stock-video/architecture/?page=2", "architecture"],
  ["https://mixkit.co/free-stock-video/office/?page=2", "business-teams"],
  ["https://mixkit.co/free-stock-video/ocean/?page=2", "nature-motion"],
  ["https://mixkit.co/free-stock-video/forest/?page=2", "nature-motion"],
  ["https://mixkit.co/free-stock-video/sky/?page=2", "space-abstract"],
  ["https://mixkit.co/free-stock-video/mountains/", "nature-motion"],
  ["https://mixkit.co/free-stock-video/coding/?page=2", "software-saas"],
  ["https://mixkit.co/free-stock-video/studio/?page=2", "creative-studio"],
  ["https://mixkit.co/free-stock-video/camera/?page=2", "creative-studio"],
  ["https://mixkit.co/free-stock-video/drone/?page=2", "cinema-drone"],
];

for (const [u, cat] of EXTRA_IMG_PAGES) {
  const html = await fetchHtml(u);
  if (!html) continue;
  for (const it of extractMixkit(html, cat)) {
    if (seenNewIds.has(it.id)) continue;
    seenNewIds.add(it.id);
    candidateAll.push(it);
  }
}

console.log(`Candidate vertical-targeted items: ${candidateVerticals.length}`);
console.log(`Candidate extra total items: ${candidateAll.length}`);

// Check orientation on vertical candidates
const checkedVert = await runPool(candidateVerticals.slice(0, 120), 16, (it) => checkOrientation(it));
const foundTrueV = checkedVert.filter((x) => x && x.format === "9:16" && !existingVideoUrls.has(x.src));
console.log(`Genuine 9:16 vertical videos found: ${foundTrueV.length}`);

// Also check Coverr for clean vertical/extra items if still < 39 needed
const currentV = pool.videos.filter((v) => v.format === "9:16");
const needV = 40 - currentV.length;
const newVerticals = foundTrueV.slice(0, needV);

// Assign missing categories evenly across the 40 vertical slots
const CATS = [
  "children-education",
  "software-saas",
  "ai-robotics",
  "cinema-drone",
  "product-design",
  "architecture",
  "nature-motion",
  "creative-studio",
  "space-abstract",
  "business-teams",
];

// If still short of 40 genuine 9:16, top up from verified Mixkit landscape videos? Wait — check first!
const allVideos = [...pool.videos, ...newVerticals];
console.log(`Total videos so far: ${allVideos.length} (L=${allVideos.filter((v) => v.format === "16:9").length}, V=${allVideos.filter((v) => v.format === "9:16").length})`);

// Re-balance categories cleanly (10 per category)
const usedFinalUrls = new Set(allVideos.map((v) => v.src));
const usedFinalPosters = new Set(allVideos.map((v) => v.poster));

// Top up clean verified images to 510+
const extraImgCandidates = [];
for (const it of candidateAll) {
  for (const tUrl of [it.poster, it.t1, it.t2]) {
    if (!tUrl || existingImgUrls.has(tUrl) || usedFinalPosters.has(tUrl)) continue;
    extraImgCandidates.push({
      src: tUrl,
      title: it.title || "Enterprise Frame",
      category: it.category,
      aspect: "landscape",
    });
    existingImgUrls.add(tUrl);
  }
}

console.log(`Probing ${Math.min(280, extraImgCandidates.length)} extra clean images...`);
const targetSlice = extraImgCandidates.slice(0, 280);
const flags = await runPool(targetSlice, 20, (im) => probeImg(im.src));
const addedImgs = targetSlice.filter((_, i) => flags[i]);
const finalImages = [...pool.images, ...addedImgs].slice(0, 520);
console.log(`FINAL VERIFIED IMAGES: ${finalImages.length}`);

// Save updated pool
fs.writeFileSync(
  "E:\\.cache\\media-v2\\clean-pool-v2.json",
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      dedStudioVideos: pool.dedStudioVideos,
      videoCount: allVideos.length,
      landscapeCount: allVideos.filter((v) => v.format === "16:9").length,
      verticalCount: allVideos.filter((v) => v.format === "9:16").length,
      imageCount: finalImages.length,
      videos: allVideos,
      images: finalImages,
      reserveCheckPool: candidateAll.slice(0, 120),
    },
    null,
    2
  )
);
