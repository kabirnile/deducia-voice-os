const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36";

const tests = [
  "https://mixkit.co/free-stock-video/vertical/",
  "https://mixkit.co/free-stock-video/nature/",
  "https://coverr.co/s?q=city",
  "https://coverr.co/s?q=technology",
  "https://coverr.co/s?q=nature",
  "https://coverr.co/s?q=vertical+nature",
  "https://coverr.co/s?q=architecture",
  "https://coverr.co/s?q=office",
  "https://coverr.co/s?q=coding",
  "https://coverr.co/s?q=robot",
  "https://coverr.co/s?q=space",
  "https://coverr.co/s?q=school",
  "https://coverr.co/s?q=camera",
];

for (const u of tests) {
  try {
    const r = await fetch(u, { headers: { "User-Agent": UA, Accept: "text/html" } });
    const t = await r.text();
    const mk = new Set(t.match(/https:\/\/assets\.mixkit\.co\/videos\/\d+/g) || []).size;
    const cv = new Set(t.match(/https:\/\/cdn\.coverr\.co\/videos\/[^"'\s\\]+\.mp4/g) || []).size;
    console.log(r.status, u, "len=", t.length, "mixkit=", mk, "coverr=", cv);
  } catch (e) {
    console.log("ERR", u, e.message);
  }
}
