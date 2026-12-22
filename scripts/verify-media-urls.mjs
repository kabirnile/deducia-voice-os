import fs from "node:fs";
import path from "node:path";

const manifestPath = path.join(process.cwd(), "src", "lib", "mediaManifest.ts");
const txt = fs.readFileSync(manifestPath, "utf8");

const vMatch = txt.match(/SHOWCASE_VIDEOS: MediaVideoItem\[\] = (\[[\s\S]*?\]);\n\nexport const SHOWCASE_IMAGES/);
const iMatch = txt.match(/SHOWCASE_IMAGES: MediaImageItem\[\] = (\[[\s\S]*?\]);\n\n\/\/ Homepage/);

if (!vMatch || !iMatch) {
  throw new Error("Could not parse mediaManifest.ts");
}

const videos = JSON.parse(vMatch[1]);
const images = JSON.parse(iMatch[1]);

const uniqVideos = new Set(videos.map((v) => v.src));
const uniqImages = new Set(images.map((i) => i.src));

console.log(`Manifest videos: ${videos.length} (unique: ${uniqVideos.size})`);
console.log(`Manifest images: ${images.length} (unique: ${uniqImages.size})`);

if (uniqVideos.size < 45) throw new Error(`Need >= 45 unique videos, got ${uniqVideos.size}`);
if (uniqImages.size < 200) throw new Error(`Need >= 200 unique images, got ${uniqImages.size}`);

// Verify portrait backdrop exists
const portrait = path.join(process.cwd(), "public", "images", "ai-modal-bg.jpg");
if (!fs.existsSync(portrait)) throw new Error("Missing public/images/ai-modal-bg.jpg");
console.log(`OK public/images/ai-modal-bg.jpg (${Math.round(fs.statSync(portrait).size / 1024)}KB)`);

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36";

async function check(url, kind) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": UA,
        Referer: "https://deducia.com/",
        Range: kind === "video" ? "bytes=0-1024" : "bytes=0-64",
      },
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

async function poolCheck(arr, conc, fn) {
  const out = new Array(arr.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: conc }, async () => {
      while (i < arr.length) {
        const idx = i++;
        out[idx] = await fn(arr[idx]);
      }
    })
  );
  return out;
}

const vOk = await poolCheck(videos, 12, (v) => check(v.src, "video"));
const pOk = await poolCheck(videos, 12, (v) => check(v.poster, "image"));
const iOk = await poolCheck(images, 16, (im) => check(im.src, "image"));

const vPass = vOk.filter(Boolean).length;
const pPass = pOk.filter(Boolean).length;
const iPass = iOk.filter(Boolean).length;

console.log(`VERIFIED LIVE: videos=${vPass}/${videos.length}, posters=${pPass}/${videos.length}, images=${iPass}/${images.length}`);

if (vPass !== videos.length || pPass !== videos.length || iPass !== images.length) {
  process.exit(1);
}
console.log("PASS: 100% of manifest media URLs verified HTTP 200/206.");
