import fs from "node:fs";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36";

const CHECK_URLS = [
  "https://dedstudio.deducia.com",
  "https://apps.microsoft.com/detail/9P8V09H9G2SJ",
  "https://apps.microsoft.com/detail/9mvzzmk8xm7m",
  "https://github.com/kabirnile/ded-studio-frontend",
  "https://api.github.com/users/kabirnile/repos?per_page=100",
  "https://app.deducia.com",
  "https://screen.studio",
  "https://supabase.com",
  "https://medusajs.com",
];

const results = {};
for (const u of CHECK_URLS) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 10000);
  try {
    const r = await fetch(u, {
      headers: { "User-Agent": UA, Accept: "text/html,application/json" },
      signal: c.signal,
    });
    clearTimeout(t);
    const txt = await r.text();
    console.log(`${r.status}  ${u}  (${txt.length} bytes)`);
    results[u] = { status: r.status, len: txt.length };
    if (u.includes("dedstudio.deducia.com")) {
      const vids = [...new Set(txt.match(/https?:\/\/[^"'\s<>]+\.(?:mp4|webm)/gi) || [])];
      const relVids = [...new Set(txt.match(/(?:src|href)=["']([^"']+\.(?:mp4|webm))["']/gi) || [])];
      const imgs = [...new Set(txt.match(/(?:src|poster)=["']([^"']+\.(?:png|jpe?g|webp))["']/gi) || [])];
      console.log("  DED Studio vids:", vids, "rel:", relVids, "imgs:", imgs.slice(0, 10));
      results[u].media = { vids, relVids, imgs: imgs.slice(0, 20) };
      fs.writeFileSync("E:\\.cache\\media-v2\\dedstudio.html", txt, "utf8");
    }
    if (u.includes("api.github.com")) {
      try {
        const repos = JSON.parse(txt);
        const agentRepos = repos
          .filter((rp) => /agent|ded|studio|deducia|ai/i.test(rp.name + " " + (rp.description || "")))
          .map((rp) => ({ name: rp.name, url: rp.html_url, desc: rp.description, homepage: rp.homepage }));
        console.log("  kabirnile relevant repos:", JSON.stringify(agentRepos, null, 2));
      } catch {}
    }
  } catch (e) {
    clearTimeout(t);
    console.log(`ERR  ${u}  ${e.message}`);
    results[u] = { error: e.message };
  }
}
fs.writeFileSync("E:\\.cache\\media-v2\\product-links-check.json", JSON.stringify(results, null, 2));
