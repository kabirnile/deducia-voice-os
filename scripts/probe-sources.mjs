import fs from "node:fs";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

for (const f of ["seedance.html", "dreamina.html"]) {
  const txt = fs.readFileSync(`E:/.cache/media-fetch/${f}`, "utf8");
  const urls = [
    ...new Set(
      txt.match(
        /https?:\/\/[a-zA-Z0-9._-]+(?:byte|ibyted|capcut|tiktok|tos|sf16|lf16|p16|volc)[a-zA-Z0-9._/?=&%-]+/g
      ) || []
    ),
  ];
  const vidLike = urls.filter((u) => /video|mp4|media|vod|stream/i.test(u));
  console.log(f, "total cdn urls:", urls.length, "video-like:", vidLike.length);
  console.log("  sample:", vidLike.slice(0, 5));
}

// Probe mixkit and unsplash public listing reachability
async function testPage(name, url) {
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,application/json" } });
    const t = await r.text();
    const mp4 = t.match(/https:\/\/assets\.mixkit\.co\/videos\/[^"'\s]+\.mp4/g) || [];
    const cov = t.match(/https:\/\/cdn\.coverr\.co\/videos\/[^"'\s]+/g) || [];
    const px = t.match(/https:\/\/images\.pexels\.com\/photos\/\d+\/[^"'\s]+/g) || [];
    const un = t.match(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g) || [];
    console.log(name, r.status, "len:", t.length, "mixkit:", new Set(mp4).size, "coverr:", new Set(cov).size, "pexels:", new Set(px).size, "unsplash:", new Set(un).size);
  } catch (e) {
    console.log(name, "ERR:", e.message);
  }
}

await testPage("mixkit-fashion", "https://mixkit.co/free-stock-video/fashion/");
await testPage("mixkit-woman", "https://mixkit.co/free-stock-video/woman/");
await testPage("coverr-api", "https://coverr.co/s?q=fashion");
await testPage("unsplash-search", "https://unsplash.com/napi/search/photos?query=editorial+fashion+portrait+woman&per_page=30");
await testPage("pexels-html", "https://www.pexels.com/search/fashion%20portrait/");
