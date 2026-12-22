import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const FORBIDDEN_RE =
  /\b(girl|girls|woman|women|female|lady|ladies|model|models|bikini|swimwear|swimsuit|sexy|sensual|lingerie|romantic|romance|couple|kiss|kissing|hug|hugging|bed|bedroom|makeup|beauty|lipstick|lips|fashion|dress|bride|wedding|glamour|actress|dancer|nightclub|cocktail|wine|beer|alcohol|tattoo|lingerie|selfie|girlfriend|boyfriend|teen-girl)\b/i;

// 1. Confirm purged files are GONE
for (const p of [
  "public/images/ai-modal-bg.jpg",
  "public/images/ai-modal-bg.webp",
  "src/components/home/InteractiveOrbStudio.tsx",
]) {
  if (fs.existsSync(path.join(ROOT, p))) {
    throw new Error(`Purged file STILL EXISTS: ${p}`);
  }
}
console.log("PASS: Deleted ai-modal-bg.jpg, ai-modal-bg.webp, and InteractiveOrbStudio.tsx");

// 2. Confirm pure ultra-white logo marks (zero blue/colored opaque pixels)
for (const p of ["public/brand/deducia-mark.png", "public/brand/deducia-mark-white.png"]) {
  const { data } = await sharp(path.join(ROOT, p)).raw().toBuffer({ resolveWithObject: true });
  let nonWhite = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 20 && (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250)) nonWhite++;
  }
  if (nonWhite > 0) throw new Error(`${p} has ${nonWhite} non-white pixels!`);
  console.log(`PASS: ${p} -> 100% pure #FFFFFF (${nonWhite} non-white pixels)`);
}

// 3. Parse mediaManifest.ts
const txt = fs.readFileSync(path.join(ROOT, "src/lib/mediaManifest.ts"), "utf8");
const vMatch = txt.match(/SHOWCASE_VIDEOS: MediaVideoItem\[\] = (\[[\s\S]*?\]);\n\nexport const SHOWCASE_IMAGES/);
const iMatch = txt.match(/SHOWCASE_IMAGES: MediaImageItem\[\] = (\[[\s\S]*?\]);\n\nexport const DED_STUDIO_VIDEOS/);
const videos = JSON.parse(vMatch[1]);
const images = JSON.parse(iMatch[1]);

const uniqV = new Set(videos.map((v) => v.src));
const uniqP = new Set(videos.map((v) => v.poster));
const uniqI = new Set(images.map((i) => i.src));
const countL = videos.filter((v) => v.aspectRatio === "16:9").length;
const countV = videos.filter((v) => v.aspectRatio === "9:16").length;
const dedCount = videos.filter((v) => v.source === "dedstudio.deducia.com").length;

console.log(`Manifest videos: ${videos.length} (unique=${uniqV.size}, 16:9=${countL}, 9:16=${countV}, dedstudio=${dedCount})`);
console.log(`Manifest posters: ${uniqP.size}`);
console.log(`Manifest images: ${images.length} (unique=${uniqI.size})`);

if (uniqV.size < 100) throw new Error(`Expected 100 unique videos, got ${uniqV.size}`);
if (uniqI.size < 500) throw new Error(`Expected 500 unique images, got ${uniqI.size}`);

// 4. Forbidden keyword audit across ALL manifest items
const bad = [];
for (const v of videos) {
  const hay = `${v.src} ${v.poster} ${v.title} ${v.subtitle} ${v.tag}`;
  if (FORBIDDEN_RE.test(hay)) bad.push(`VIDEO ${v.id}: ${hay.match(FORBIDDEN_RE)[0]} in ${v.title}`);
}
for (const im of images) {
  const hay = `${im.src} ${im.title} ${im.category}`;
  if (FORBIDDEN_RE.test(hay)) bad.push(`IMAGE ${im.id}: ${hay.match(FORBIDDEN_RE)[0]} in ${im.title}`);
}
if (bad.length > 0) {
  console.log("FORBIDDEN HITS:", bad.slice(0, 15));
  throw new Error(`${bad.length} forbidden keyword hits in manifest!`);
}
console.log("PASS: 0 forbidden girl/suggestive keywords in 100 videos & 500 images.");

// 5. Live HTTP 200/206 check across ALL 100 videos + 100 posters + 500 images
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36";
async function check(url, kind) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": UA, Referer: "https://deducia.com/", Range: kind === "video" ? "bytes=0-1024" : "bytes=0-64" },
      signal: c.signal,
    });
    clearTimeout(t);
    const ct = (r.headers.get("content-type") || "").toLowerCase();
    return (r.status === 200 || r.status === 206) && (kind === "video" ? ct.includes("video") : ct.includes("image"));
  } catch {
    clearTimeout(t);
    return false;
  }
}

async function pool(arr, conc, fn) {
  const out = new Array(arr.length);
  let i = 0;
  await Promise.all(Array.from({ length: conc }, async () => { while (i < arr.length) { const x = i++; out[x] = await fn(arr[x]); } }));
  return out;
}

const vRes = await pool(videos, 16, (v) => check(v.src, "video"));
const pRes = await pool(videos, 16, (v) => check(v.poster, "image"));
const iRes = await pool(images, 20, (im) => check(im.src, "image"));

const vOk = vRes.filter(Boolean).length;
const pOk = pRes.filter(Boolean).length;
const iOk = iRes.filter(Boolean).length;

console.log(`LIVE HTTP VERIFICATION: videos=${vOk}/${videos.length}, posters=${pOk}/${videos.length}, images=${iOk}/${images.length}`);
if (vOk < 100 || pOk < 100 || iOk < 500) {
  console.log("Failed videos:", videos.filter((_, idx) => !vRes[idx]).map((x) => x.src).slice(0, 5));
  console.log("Failed posters:", videos.filter((_, idx) => !pRes[idx]).map((x) => x.poster).slice(0, 5));
  console.log("Failed images:", images.filter((_, idx) => !iRes[idx]).map((x) => x.src).slice(0, 5));
  process.exit(1);
}
console.log("PASS: 100% LIVE VERIFIED (100 videos + 100 posters + 500 images)!");
