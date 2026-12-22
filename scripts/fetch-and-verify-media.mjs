import fs from "node:fs";
import path from "node:path";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const MIXKIT_VIDEO_CATS = [
  { url: "https://mixkit.co/free-stock-video/fashion/", tag: "cinema-editorial" },
  { url: "https://mixkit.co/free-stock-video/model/", tag: "portrait-reel" },
  { url: "https://mixkit.co/free-stock-video/woman/", tag: "portrait-reel" },
  { url: "https://mixkit.co/free-stock-video/neon/", tag: "hero-reel" },
  { url: "https://mixkit.co/free-stock-video/beauty/", tag: "lookbook" },
  { url: "https://mixkit.co/free-stock-video/futuristic/", tag: "developers" },
  { url: "https://mixkit.co/free-stock-video/studio/", tag: "voice-os" },
  { url: "https://mixkit.co/free-stock-video/city-night/", tag: "architecture" },
  { url: "https://mixkit.co/free-stock-video/abstract/", tag: "agents" },
  { url: "https://mixkit.co/free-stock-video/technology/", tag: "research" },
];

const MIXKIT_VERTICAL_CATS = [
  { url: "https://mixkit.co/free-stock-video/vertical/fashion/", tag: "portrait-reel" },
  { url: "https://mixkit.co/free-stock-video/vertical/woman/", tag: "portrait-reel" },
  { url: "https://mixkit.co/free-stock-video/vertical/neon/", tag: "cinema-editorial" },
];

const UNSPLASH_HTML_CATS = [
  "https://unsplash.com/s/photos/editorial-fashion-portrait-woman",
  "https://unsplash.com/s/photos/neon-portrait-woman",
  "https://unsplash.com/s/photos/luxury-fashion-studio",
  "https://unsplash.com/s/photos/futuristic-architecture-minimal",
  "https://unsplash.com/s/photos/cinematic-night-city-neon",
  "https://unsplash.com/s/photos/beauty-portrait-studio-lighting",
  "https://unsplash.com/s/photos/recording-studio-microphone",
  "https://unsplash.com/s/photos/minimalist-glass-architecture",
];

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/\\u002F/gi, "/")
    .replace(/\\\//g, "/")
    .replace(/\\u0026/gi, "&");
}

async function fetchHtml(url) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 14000);
  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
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

async function probe(url, kind) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": UA,
        Referer: "https://deducia.com/",
        Range: kind === "video" ? "bytes=0-2048" : "bytes=0-64",
      },
      signal: c.signal,
    });
    clearTimeout(t);
    const ct = (r.headers.get("content-type") || "").toLowerCase();
    const ok =
      (r.status === 200 || r.status === 206) &&
      (kind === "video"
        ? ct.includes("video")
        : ct.includes("image"));
    return { url, status: r.status, ct, ok };
  } catch {
    clearTimeout(t);
    return { url, status: 0, ct: "timeout", ok: false };
  }
}

async function runPool(items, concurrency, fn) {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

// 1. Harvest Mixkit videos + high-res thumbnails
console.log("Harvesting Mixkit landscape + vertical showcase clips...");
const rawVideos = new Map(); // videoUrl -> { poster, tag, title, vertical }

function parseMixkitVideos(html, tag, vertical) {
  // Match video item blocks containing mp4 + thumb
  const regex =
    /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:720|360|1080)\.mp4/g;
  const ids = new Set();
  let m;
  while ((m = regex.exec(html)) !== null) {
    ids.add(m[1]);
  }
  for (const id of ids) {
    // Prefer 720p for fast crisp streaming without stalling mobile browsers
    const videoUrl = `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`;
    const posterUrl = `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`;
    if (!rawVideos.has(videoUrl)) {
      // Grab alt/title if present near id
      const idx = html.indexOf(`assets.mixkit.co/videos/${id}/`);
      let title = "";
      if (idx > -1) {
        const slice = html.slice(Math.max(0, idx - 500), Math.min(html.length, idx + 500));
        const altM = slice.match(/alt="([^"]{6,72})"/i);
        if (altM) title = decodeHtml(altM[1]).replace(/\s+/g, " ").trim();
      }
      rawVideos.set(videoUrl, { id, videoUrl, posterUrl, tag, vertical, title });
    }
  }
}

for (const cat of MIXKIT_VIDEO_CATS) {
  const html = await fetchHtml(cat.url);
  parseMixkitVideos(html, cat.tag, false);
}
for (const cat of MIXKIT_VERTICAL_CATS) {
  const html = await fetchHtml(cat.url);
  parseMixkitVideos(html, cat.tag, true);
}
console.log(`Mixkit unique candidate video IDs: ${rawVideos.size}`);

// 2. Also grab Coverr curated videos + posters if needed
console.log("Harvesting Coverr editorial videos & images...");
const coverrVideos = new Map();
for (const q of ["fashion", "woman portrait", "neon", "studio", "futuristic"]) {
  const html = await fetchHtml(`https://coverr.co/s?q=${encodeURIComponent(q)}`);
  const mp4s = html.match(/https:\/\/cdn\.coverr\.co\/videos\/[^"'\s\\]+?\.mp4/g) || [];
  const uniqueMp4s = [...new Set(mp4s.map(decodeHtml))].filter(
    (u) => !/preview|360p|small/i.test(u)
  );
  for (const u of uniqueMp4s.slice(0, 12)) {
    const thumb = u.replace(/\/[^/]+\.mp4$/, "/thumbnail?width=720");
    if (!coverrVideos.has(u)) {
      coverrVideos.set(u, { videoUrl: u, posterUrl: thumb, q });
    }
  }
}
console.log(`Coverr unique candidate videos: ${coverrVideos.size}`);

// 3. Harvest editorial high-res images from Mixkit thumbnails + Mixkit free stock photo / Unsplash HTML
console.log("Harvesting high-resolution editorial still frames...");
const rawImages = new Set();

// First, check Unsplash HTML pages
let unsplashOk = 0;
for (const u of UNSPLASH_HTML_CATS) {
  const html = await fetchHtml(u);
  if (!html) continue;
  const matches = html.match(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g) || [];
  for (const m of matches) {
    if (/plus\.unsplash/.test(m)) continue;
    rawImages.add(`${m}?auto=format&fit=crop&w=1080&q=82`);
    unsplashOk++;
  }
}
console.log(`Unsplash raw photo hits: ${unsplashOk}, unique: ${rawImages.size}`);

// Also add Mixkit free stock photo/video thumb frames to ensure massive diversity
for (const v of rawVideos.values()) {
  rawImages.add(v.posterUrl);
  rawImages.add(`https://assets.mixkit.co/videos/${v.id}/${v.id}-thumb-720-2.jpg`);
}

// Fetch more Mixkit video listing thumbs for extra high-res editorial photography if < 260
if (rawImages.size < 280) {
  for (const extra of [
    "https://mixkit.co/free-stock-video/lifestyle/",
    "https://mixkit.co/free-stock-video/dance/",
    "https://mixkit.co/free-stock-video/luxury/",
    "https://mixkit.co/free-stock-video/lights/",
    "https://mixkit.co/free-stock-video/portrait/",
    "https://mixkit.co/free-stock-video/night/",
    "https://mixkit.co/free-stock-video/music/",
    "https://mixkit.co/free-stock-video/cyberpunk/",
  ]) {
    const html = await fetchHtml(extra);
    parseMixkitVideos(html, "cinema-editorial", false);
  }
  for (const v of rawVideos.values()) {
    rawImages.add(v.posterUrl);
  }
}

console.log(`Total candidate videos: ${rawVideos.size} (mixkit) + ${coverrVideos.size} (coverr)`);
console.log(`Total candidate images: ${rawImages.size}`);

// 4. Verify videos (pick ~80 candidates to guarantee >= 50 passing verified videos with posters)
const videoCandidates = [
  ...[...rawVideos.values()],
].slice(0, 120);

console.log(`Verifying ${videoCandidates.length} video + poster pairs...`);
const verifiedVideoResults = await runPool(videoCandidates, 12, async (item) => {
  const [vp, ip] = await Promise.all([
    probe(item.videoUrl, "video"),
    probe(item.posterUrl, "image"),
  ]);
  return { ...item, videoOk: vp.ok, posterOk: ip.ok, videoCt: vp.ct, status: vp.status };
});

const verifiedVideos = verifiedVideoResults.filter((x) => x.videoOk && x.posterOk);
console.log(`Verified videos (both mp4 + poster 200/206): ${verifiedVideos.length}`);

// 5. Verify images (check up to 310 candidates to guarantee >= 230 passing distinct images)
// Exclude images that are identical to video posters so the 220+ image pool stays cleanly distinct when desirable
const posterSet = new Set(verifiedVideos.map((v) => v.posterUrl));
const imgCandidates = [...rawImages].filter((u) => !posterSet.has(u)).slice(0, 320);

console.log(`Verifying ${imgCandidates.length} distinct editorial images...`);
const verifiedImgResults = await runPool(imgCandidates, 16, async (url) => {
  const res = await probe(url, "image");
  return res;
});
const verifiedImages = verifiedImgResults.filter((x) => x.ok).map((x) => x.url);
console.log(`Verified distinct editorial images: ${verifiedImages.length}`);

// Save raw verified pool to E:\.cache\media-fetch\verified-pool.json
const outFile = "E:\\.cache\\media-fetch\\verified-pool.json";
fs.writeFileSync(
  outFile,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      videoCount: verifiedVideos.length,
      imageCount: verifiedImages.length,
      videos: verifiedVideos.slice(0, 64),
      images: verifiedImages.slice(0, 250),
    },
    null,
    2
  )
);
console.log(`Saved verified pool to ${outFile}`);
