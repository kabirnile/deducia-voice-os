import fs from "node:fs";
import path from "node:path";

const CACHE_DIR = "E:\\.cache\\media-fetch";
fs.mkdirSync(CACHE_DIR, { recursive: true });

const TARGETS = [
  "https://seed.bytedance.com/en/seedance2_5",
  "https://dreamina.capcut.com/",
];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function extractUrls(html) {
  const mp4s = new Set();
  const imgs = new Set();

  const urlRegex = /https?:\\?\/\\?\/[^"'\\s<>(){}[\],]+/g;
  const matches = html.match(urlRegex) || [];
  for (let raw of matches) {
    raw = raw.replace(/\\u002F/gi, "/").replace(/\\\//g, "/").replace(/\\u0026/gi, "&").replace(/&amp;/g, "&");
    raw = raw.replace(/[)"'\\]+$/, "");
    if (/\.(mp4|webm|m3u8)(\?|$)/i.test(raw)) {
      mp4s.add(raw);
    } else if (/\.(jpe?g|png|webp|avif)(\?|$)/i.test(raw)) {
      if (!/favicon|sprite|logo|icon|badge/i.test(raw)) {
        imgs.add(raw);
      }
    }
  }
  return { mp4s: [...mp4s], imgs: [...imgs] };
}

async function probeUrl(url, kind) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": UA,
        Referer: "https://deducia.com/",
        Range: kind === "video" ? "bytes=0-1024" : "bytes=0-64",
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    const ok =
      (res.status === 200 || res.status === 206) &&
      (kind === "video" ? ct.includes("video") || ct.includes("octet-stream") : ct.includes("image"));
    return { url, status: res.status, ct, ok };
  } catch (e) {
    return { url, status: 0, ct: String(e.name || e.message), ok: false };
  }
}

const report = { targets: {} };

for (const target of TARGETS) {
  console.log(`\nFetching ${target}...`);
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(target, {
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
      signal: controller.signal,
    });
    clearTimeout(timer);
    const html = await res.text();
    const slug = target.includes("seed") ? "seedance" : "dreamina";
    fs.writeFileSync(path.join(CACHE_DIR, `${slug}.html`), html, "utf8");
    const { mp4s, imgs } = extractUrls(html);
    console.log(`  status=${res.status}, bytes=${html.length}, found mp4=${mp4s.length}, img=${imgs.length}`);

    const sampleVideos = [];
    for (const v of mp4s.slice(0, 25)) {
      const p = await probeUrl(v, "video");
      if (p.ok) sampleVideos.push(p);
    }
    const sampleImages = [];
    for (const im of imgs.slice(0, 25)) {
      const p = await probeUrl(im, "image");
      if (p.ok) sampleImages.push(p);
    }
    console.log(`  verified sample videos=${sampleVideos.length}, sample imgs=${sampleImages.length}`);
    report.targets[slug] = {
      status: res.status,
      htmlBytes: html.length,
      rawVideoCount: mp4s.length,
      rawImgCount: imgs.length,
      rawVideos: mp4s.slice(0, 80),
      rawImgs: imgs.slice(0, 80),
      verifiedVideos: sampleVideos,
      verifiedImgs: sampleImages,
    };
  } catch (e) {
    console.log(`  ERROR: ${e.message}`);
    report.targets[target] = { error: e.message };
  }
}

fs.writeFileSync(path.join(CACHE_DIR, "reference-report.json"), JSON.stringify(report, null, 2));
console.log(`\nSaved report to ${path.join(CACHE_DIR, "reference-report.json")}`);
