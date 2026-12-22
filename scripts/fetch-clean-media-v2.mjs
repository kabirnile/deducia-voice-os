import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// ULTRA-STRICT CLEAN CONTENT DENYLIST (zero girls, women, glamour, romance, suggestive, fashion, alcohol)
const FORBIDDEN_RE =
  /\b(girl|girls|woman|women|female|lady|ladies|model|models|bikini|swimwear|swimsuit|sexy|sensual|lingerie|romantic|romance|couple|kiss|kissing|hug|hugging|bed|bedroom|sleep|sleeping|makeup|beauty|lipstick|lips|fashion|dress|hair|bride|wedding|glamour|actress|dancer|dance|dancing|party|nightclub|club|cocktail|bar|wine|beer|alcohol|tattoo|yoga|fitness|workout|gym|massage|spa|skincare|cosmetic|perfume|jewelry|heel|heels|skirt|lingerie|selfie|date|dating|love|lover|intimate|bath|shower|poolside|sunbathing|beach-body|brunette|blonde|redhead|girlfriend|boyfriend|portrait-of-a-young|young-adult-woman|pretty|cute-woman|asian-woman|black-woman|indian-woman|latina|teen-girl|mother|mom|daughter|sister|wife)\b/i;

const CLEAN_CATEGORIES = [
  {
    key: "children-education",
    label: "Kids & Learning",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/school/",
      "https://mixkit.co/free-stock-video/classroom/",
      "https://mixkit.co/free-stock-video/education/",
      "https://mixkit.co/free-stock-video/study/",
      "https://mixkit.co/free-stock-video/children/",
      "https://mixkit.co/free-stock-video/toy/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/study/",
      "https://mixkit.co/free-stock-video/vertical/book/",
      "https://mixkit.co/free-stock-video/vertical/school/",
      "https://mixkit.co/free-stock-video/vertical/child/",
    ],
  },
  {
    key: "software-saas",
    label: "Software & SaaS",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/coding/",
      "https://mixkit.co/free-stock-video/programming/",
      "https://mixkit.co/free-stock-video/computer/",
      "https://mixkit.co/free-stock-video/laptop/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/computer/",
      "https://mixkit.co/free-stock-video/vertical/laptop/",
      "https://mixkit.co/free-stock-video/vertical/technology/",
    ],
  },
  {
    key: "ai-robotics",
    label: "AI & Robotics",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/robot/",
      "https://mixkit.co/free-stock-video/data/",
      "https://mixkit.co/free-stock-video/circuit/",
      "https://mixkit.co/free-stock-video/technology/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/futuristic/",
      "https://mixkit.co/free-stock-video/vertical/science/",
      "https://mixkit.co/free-stock-video/vertical/digital/",
    ],
  },
  {
    key: "cinema-drone",
    label: "Aerial & Cinema",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/aerial/",
      "https://mixkit.co/free-stock-video/drone/",
      "https://mixkit.co/free-stock-video/skyline/",
      "https://mixkit.co/free-stock-video/highway/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/city/",
      "https://mixkit.co/free-stock-video/vertical/street/",
      "https://mixkit.co/free-stock-video/vertical/road/",
    ],
  },
  {
    key: "product-design",
    label: "Product Design",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/watch/",
      "https://mixkit.co/free-stock-video/smartphone/",
      "https://mixkit.co/free-stock-video/car/",
      "https://mixkit.co/free-stock-video/coffee/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/coffee/",
      "https://mixkit.co/free-stock-video/vertical/phone/",
      "https://mixkit.co/free-stock-video/vertical/car/",
    ],
  },
  {
    key: "architecture",
    label: "Architecture",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/architecture/",
      "https://mixkit.co/free-stock-video/building/",
      "https://mixkit.co/free-stock-video/skyscraper/",
      "https://mixkit.co/free-stock-video/interior/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/architecture/",
      "https://mixkit.co/free-stock-video/vertical/building/",
      "https://mixkit.co/free-stock-video/vertical/interior/",
    ],
  },
  {
    key: "nature-motion",
    label: "Nature & Motion",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/ocean/",
      "https://mixkit.co/free-stock-video/forest/",
      "https://mixkit.co/free-stock-video/mountain/",
      "https://mixkit.co/free-stock-video/waterfall/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/nature/",
      "https://mixkit.co/free-stock-video/vertical/ocean/",
      "https://mixkit.co/free-stock-video/vertical/forest/",
      "https://mixkit.co/free-stock-video/vertical/sky/",
    ],
  },
  {
    key: "creative-studio",
    label: "Creative Studio",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/camera/",
      "https://mixkit.co/free-stock-video/microphone/",
      "https://mixkit.co/free-stock-video/studio/",
      "https://mixkit.co/free-stock-video/editing/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/music/",
      "https://mixkit.co/free-stock-video/vertical/art/",
      "https://mixkit.co/free-stock-video/vertical/camera/",
    ],
  },
  {
    key: "space-abstract",
    label: "Space & Abstract",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/space/",
      "https://mixkit.co/free-stock-video/abstract/",
      "https://mixkit.co/free-stock-video/stars/",
      "https://mixkit.co/free-stock-video/smoke/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/abstract/",
      "https://mixkit.co/free-stock-video/vertical/space/",
      "https://mixkit.co/free-stock-video/vertical/clouds/",
      "https://mixkit.co/free-stock-video/vertical/rain/",
    ],
  },
  {
    key: "business-teams",
    label: "Enterprise & Teams",
    landscapeUrls: [
      "https://mixkit.co/free-stock-video/office/",
      "https://mixkit.co/free-stock-video/meeting/",
      "https://mixkit.co/free-stock-video/business/",
      "https://mixkit.co/free-stock-video/workspace/",
    ],
    verticalUrls: [
      "https://mixkit.co/free-stock-video/vertical/office/",
      "https://mixkit.co/free-stock-video/vertical/business/",
      "https://mixkit.co/free-stock-video/vertical/work/",
    ],
  },
];

// Additional clean pools strictly for expanding unique image count past 500
const EXTRA_CLEAN_IMAGE_PAGES = [
  "https://mixkit.co/free-stock-video/sky/",
  "https://mixkit.co/free-stock-video/sunset/",
  "https://mixkit.co/free-stock-video/cloud/",
  "https://mixkit.co/free-stock-video/river/",
  "https://mixkit.co/free-stock-video/snow/",
  "https://mixkit.co/free-stock-video/desert/",
  "https://mixkit.co/free-stock-video/train/",
  "https://mixkit.co/free-stock-video/airplane/",
  "https://mixkit.co/free-stock-video/bridge/",
  "https://mixkit.co/free-stock-video/light/",
  "https://mixkit.co/free-stock-video/rain/",
  "https://mixkit.co/free-stock-video/book/",
  "https://mixkit.co/free-stock-video/science/",
  "https://mixkit.co/free-stock-video/planet/",
  "https://mixkit.co/free-stock-video/galaxy/",
  "https://mixkit.co/free-stock-video/keyboard/",
];

function cleanText(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function isCleanEntry(text) {
  if (!text) return false;
  return !FORBIDDEN_RE.test(text);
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

function extractMixkitItems(html, categoryKey) {
  const found = [];
  const seen = new Set();
  const regex =
    /https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-(?:720|360|1080)\.mp4/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const id = m[1];
    if (seen.has(id)) continue;
    seen.add(id);

    const start = Math.max(0, m.index - 700);
    const end = Math.min(html.length, m.index + 700);
    const chunk = html.slice(start, end);

    const slugM = chunk.match(/\/free-stock-video\/([a-z0-9-]+)-\d+\/?/i);
    const altM = chunk.match(/alt="([^"]{4,100})"/i);
    const slug = slugM ? slugM[1] : "";
    const alt = altM ? cleanText(altM[1]) : "";
    const label = alt || slug.replace(/-/g, " ");

    // Strict clean filter on BOTH slug and alt text!
    if (!label || !isCleanEntry(slug) || !isCleanEntry(alt)) continue;
    // Skip vague people/person-only items unless education/kids/office context
    if (
      /\b(man|men|boy|girl|woman|person|people|face)\b/i.test(label) &&
      categoryKey !== "children-education" &&
      categoryKey !== "business-teams" &&
      categoryKey !== "software-saas"
    ) {
      continue;
    }

    found.push({
      id,
      slug,
      title: label.split(/\s+/).slice(0, 4).join(" "),
      fullTitle: label,
      src: `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`,
      poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`,
      altThumb1: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-1.jpg`,
      altThumb2: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-2.jpg`,
      category: categoryKey,
    });
  }
  return found;
}

async function probeVideoAndPosterDimensions(item) {
  const c1 = new AbortController();
  const t1 = setTimeout(() => c1.abort(), 8000);
  try {
    const vr = await fetch(item.src, {
      method: "GET",
      headers: { "User-Agent": UA, Referer: "https://deducia.com/", Range: "bytes=0-1024" },
      signal: c1.signal,
    });
    clearTimeout(t1);
    const vct = (vr.headers.get("content-type") || "").toLowerCase();
    if (!((vr.status === 200 || vr.status === 206) && vct.includes("video"))) {
      return null;
    }
  } catch {
    clearTimeout(t1);
    return null;
  }

  // Download poster fully to measure exact width/height with sharp!
  const c2 = new AbortController();
  const t2 = setTimeout(() => c2.abort(), 8000);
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

async function probeImageOk(url) {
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

async function runPool(items, concurrency, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    })
  );
  return out;
}

// 1. Extract real DED Studio showcase videos & posters from user's own live site!
console.log("=== 1. Extracting real showcase media from dedstudio.deducia.com ===");
const dedHtml = fs.readFileSync("E:\\.cache\\media-v2\\dedstudio.html", "utf8");
const dedVideoPaths = [
  ...new Set(
    [...dedHtml.matchAll(/src="(\/videos\/[^"]+\.(?:mp4|webm))"/gi)].map((m) => m[1])
  ),
];
const dedImgPaths = [
  ...new Set(
    [...dedHtml.matchAll(/(?:src|poster)="(\/images\/[^"]+\.(?:webp|png|jpe?g))"/gi)].map((m) => m[1])
  ),
];

const dedVerifiedVideos = [];
for (const vp of dedVideoPaths) {
  const vUrl = `https://dedstudio.deducia.com${vp}`;
  const slug = path.basename(vp, path.extname(vp));
  // Try matching poster path
  const posterMatch =
    dedImgPaths.find((ip) => ip.toLowerCase().includes(slug.toLowerCase())) ||
    "/images/posters/hero-studio-demo.webp";
  const pUrl = `https://dedstudio.deducia.com${posterMatch}`;
  const checked = await probeVideoAndPosterDimensions({
    id: `ded-${slug}`,
    slug,
    title: slug.replace(/^showcase-/, "DED ").replace(/-/g, " "),
    fullTitle: `DED Studio — ${slug.replace(/-/g, " ")}`,
    src: vUrl,
    poster: pUrl,
    category: "software-saas",
    source: "dedstudio.deducia.com",
  });
  if (checked) {
    dedVerifiedVideos.push(checked);
    console.log(`  DED OK: ${slug} (${checked.width}x${checked.height} ${checked.format})`);
  }
}

const dedVerifiedImgs = [];
for (const ip of dedImgPaths) {
  const full = `https://dedstudio.deducia.com${ip}`;
  if (await probeImageOk(full)) {
    dedVerifiedImgs.push({
      src: full,
      title: path.basename(ip, path.extname(ip)).replace(/-/g, " "),
      category: "software-saas",
    });
  }
}
console.log(`  DED Studio verified videos=${dedVerifiedVideos.length}, images=${dedVerifiedImgs.length}`);

// 2. Harvest Mixkit clean candidates across all 10 categories (landscape + vertical)
console.log("\n=== 2. Harvesting clean Mixkit candidates (10 categories) ===");
const allGlobalSeenIds = new Set();
const catCandidates = {}; // key -> { landscape: [], vertical: [] }

for (const cat of CLEAN_CATEGORIES) {
  catCandidates[cat.key] = { landscape: [], vertical: [] };
  for (const u of cat.landscapeUrls) {
    const html = await fetchHtml(u);
    if (!html) continue;
    for (const item of extractMixkitItems(html, cat.key)) {
      if (allGlobalSeenIds.has(item.id)) continue;
      allGlobalSeenIds.add(item.id);
      catCandidates[cat.key].landscape.push(item);
    }
  }
  for (const u of cat.verticalUrls) {
    const html = await fetchHtml(u);
    if (!html) continue;
    for (const item of extractMixkitItems(html, cat.key)) {
      if (allGlobalSeenIds.has(item.id)) continue;
      allGlobalSeenIds.add(item.id);
      catCandidates[cat.key].vertical.push(item);
    }
  }
  console.log(
    `  ${cat.key}: L=${catCandidates[cat.key].landscape.length}, V=${catCandidates[cat.key].vertical.length}`
  );
}

// 3. Probe candidate videos per category with exact poster sharp dimension check!
// Goal: EXACTLY 6 landscape (16:9) + 4 vertical (9:16) per category = 60 L + 40 V = 100 total!
console.log("\n=== 3. Probing video MIME + exact natural poster orientation ===");
const finalVideos = [];
const usedVideoUrls = new Set();
const reserveCleanPool = []; // for surplus landscape/vertical swaps & image pool

// Seed software-saas with real DED Studio verified landscape videos!
const dedSeedCount = Math.min(3, dedVerifiedVideos.length);
const perCatL = {};
const perCatV = {};
for (const cat of CLEAN_CATEGORIES) {
  perCatL[cat.key] = [];
  perCatV[cat.key] = [];
}

for (const dv of dedVerifiedVideos) {
  if (perCatL["software-saas"].length < 6 && dv.format === "16:9") {
    perCatL["software-saas"].push(dv);
    usedVideoUrls.add(dv.src);
  }
}

for (const cat of CLEAN_CATEGORIES) {
  const toCheck = [
    ...catCandidates[cat.key].landscape.slice(0, 18),
    ...catCandidates[cat.key].vertical.slice(0, 14),
  ];
  const checked = await runPool(toCheck, 14, (it) => probeVideoAndPosterDimensions(it));
  for (const res of checked) {
    if (!res) continue;
    reserveCleanPool.push(res);
    if (res.format === "16:9" && perCatL[cat.key].length < 6 && !usedVideoUrls.has(res.src)) {
      perCatL[cat.key].push(res);
      usedVideoUrls.add(res.src);
    } else if (res.format === "9:16" && perCatV[cat.key].length < 4 && !usedVideoUrls.has(res.src)) {
      perCatV[cat.key].push(res);
      usedVideoUrls.add(res.src);
    }
  }
  console.log(
    `  ${cat.key} verified -> L=${perCatL[cat.key].length}/6, V=${perCatV[cat.key].length}/4`
  );
}

// Fill any category shortfall from clean reserve pool of matching natural orientation
for (const cat of CLEAN_CATEGORIES) {
  for (const res of reserveCleanPool) {
    if (usedVideoUrls.has(res.src)) continue;
    if (perCatL[cat.key].length < 6 && res.format === "16:9") {
      perCatL[cat.key].push({ ...res, category: cat.key });
      usedVideoUrls.add(res.src);
    } else if (perCatV[cat.key].length < 4 && res.format === "9:16") {
      perCatV[cat.key].push({ ...res, category: cat.key });
      usedVideoUrls.add(res.src);
    }
  }
}

// Also harvest extra clean pages for images + any remaining vertical shortfall
console.log("\n=== 4. Harvesting extra clean pages to reach 500+ unique images ===");
const extraItems = [];
for (const u of EXTRA_CLEAN_IMAGE_PAGES) {
  const html = await fetchHtml(u);
  if (!html) continue;
  for (const it of extractMixkitItems(html, "nature-motion")) {
    if (allGlobalSeenIds.has(it.id)) continue;
    allGlobalSeenIds.add(it.id);
    extraItems.push(it);
  }
}

// Collect extra clean vertical videos if total V < 40
let totalV = CLEAN_CATEGORIES.reduce((acc, c) => acc + perCatV[c.key].length, 0);
if (totalV < 40) {
  for (const vu of [
    "https://mixkit.co/free-stock-video/vertical/sunset/",
    "https://mixkit.co/free-stock-video/vertical/water/",
    "https://mixkit.co/free-stock-video/vertical/mountain/",
    "https://mixkit.co/free-stock-video/vertical/flower/",
    "https://mixkit.co/free-stock-video/vertical/coffee/",
    "https://mixkit.co/free-stock-video/vertical/night/",
    "https://mixkit.co/free-stock-video/vertical/light/",
  ]) {
    const html = await fetchHtml(vu);
    const items = extractMixkitItems(html, "cinema-drone").filter((x) => !allGlobalSeenIds.has(x.id));
    items.forEach((x) => allGlobalSeenIds.add(x.id));
    const checked = await runPool(items.slice(0, 14), 12, (it) => probeVideoAndPosterDimensions(it));
    for (const res of checked) {
      if (!res || res.format !== "9:16" || usedVideoUrls.has(res.src)) continue;
      const deficitCat = CLEAN_CATEGORIES.find((c) => perCatV[c.key].length < 4);
      if (!deficitCat) break;
      perCatV[deficitCat.key].push({ ...res, category: deficitCat.key });
      usedVideoUrls.add(res.src);
      totalV++;
    }
    if (totalV >= 40) break;
  }
}

// Push all final 100 videos (10 per category: 6 landscape + 4 vertical)
for (const cat of CLEAN_CATEGORIES) {
  finalVideos.push(...perCatL[cat.key], ...perCatV[cat.key]);
}

const countL = finalVideos.filter((v) => v.format === "16:9").length;
const countV = finalVideos.filter((v) => v.format === "9:16").length;
console.log(`FINAL VIDEOS: total=${finalVideos.length} (16:9=${countL}, 9:16=${countV})`);

// 5. Build 500+ unique clean verified editorial image pool (DED Studio + Mixkit clean alt thumbs)
const imgCandidateMap = new Map(); // url -> { src, title, category, aspect }
const usedPosters = new Set(finalVideos.map((v) => v.poster));

for (const d of dedVerifiedImgs) {
  if (!usedPosters.has(d.src) && !imgCandidateMap.has(d.src)) {
    imgCandidateMap.set(d.src, { ...d, aspect: "landscape" });
  }
}

const allItemsForImages = [
  ...reserveCleanPool,
  ...Object.values(catCandidates).flatMap((c) => [...c.landscape, ...c.vertical]),
  ...extraItems,
];

for (const it of allItemsForImages) {
  if (imgCandidateMap.size >= 620) break;
  const thumbs = [it.poster, it.altThumb1, it.altThumb2].filter(Boolean);
  for (const tUrl of thumbs) {
    if (imgCandidateMap.has(tUrl) || usedPosters.has(tUrl)) continue;
    if (!isCleanEntry(it.fullTitle || it.title)) continue;
    imgCandidateMap.set(tUrl, {
      src: tUrl,
      title: it.title || "Editorial Frame",
      category: it.category || "architecture",
      aspect: it.format === "9:16" ? "portrait" : "landscape",
    });
  }
}

const imgCandidates = [...imgCandidateMap.values()];
console.log(`Verifying ${imgCandidates.length} distinct clean image URLs...`);
const imgOkFlags = await runPool(imgCandidates, 20, (im) => probeImageOk(im.src));
const verifiedImages = imgCandidates.filter((_, i) => imgOkFlags[i]).slice(0, 520);
console.log(`FINAL CLEAN VERIFIED IMAGES: ${verifiedImages.length}`);

// Save raw pool to E:\.cache\media-v2\clean-pool.json
fs.writeFileSync(
  "E:\\.cache\\media-v2\\clean-pool.json",
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      dedStudioVideos: dedVerifiedVideos,
      videoCount: finalVideos.length,
      landscapeCount: countL,
      verticalCount: countV,
      imageCount: verifiedImages.length,
      videos: finalVideos,
      images: verifiedImages,
    },
    null,
    2
  )
);
console.log("Saved clean pool to E:\\.cache\\media-v2\\clean-pool.json");
