import fs from "node:fs";
import path from "node:path";

const pool = JSON.parse(
  fs.readFileSync("E:\\.cache\\media-fetch\\verified-pool.json", "utf8")
);

// Prioritize stylish, vertical, neon, portrait, fashion, studio, beauty clips
const verticalFirst = pool.videos.filter((v) => v.vertical);
const neonFashion = pool.videos.filter(
  (v) =>
    !v.vertical &&
    ["hero-reel", "cinema-editorial", "portrait-reel", "lookbook"].includes(v.tag)
);
const rest = pool.videos.filter(
  (v) =>
    !v.vertical &&
    !["hero-reel", "cinema-editorial", "portrait-reel", "lookbook"].includes(v.tag)
);

// Pick 50 strictly distinct verified videos
const seenVideo = new Set();
const selectedVideos = [];
const orderedPool = [...neonFashion, ...verticalFirst, ...rest];

for (const v of orderedPool) {
  if (selectedVideos.length >= 50) break;
  if (seenVideo.has(v.videoUrl)) continue;
  seenVideo.add(v.videoUrl);
  selectedVideos.push(v);
}

// Editorial minimal 2-4 word titles (zero clutter, ultra-clean luxury cinema tone)
const VIDEO_TITLES = [
  ["Nocturne in Glass", "Editorial portrait sequence · 4K stream"],
  ["Velvet Frequency", "Studio vocal lighting · Real-time"],
  ["Chrome Reverie", "High-fashion neon motion frame"],
  ["Amber Silhouette", "Soft diffusion studio cinema"],
  ["Prism Horizon", "Iridescent portrait motion study"],
  ["Silk & Static", "Acoustic resonance in slow motion"],
  ["Neon Mirage", "Midnight city portrait choreography"],
  ["Luminous Form", "Editorial beauty lighting test"],
  ["Glass Meridian", "Minimal futuristic framing"],
  ["Pulse Sequence", "Sub-75ms kinetic cinema cut"],
  ["Obsidian Bloom", "High-contrast fashion reel"],
  ["Twilight Echo", "Atmospheric urban motion study"],
  ["Studio Drift", "Measured camera movement · 4K"],
  ["Cobalt Hour", "Azure neon portrait study"],
  ["Pearl Refraction", "Crystalline highlight motion"],
  ["Quiet Signal", "Minimalist portrait presence"],
  ["Solaris Frame", "Golden-hour diffusion study"],
  ["Aether Motion", "Continuous loop visual essay"],
  ["Azure Current", "Liquid light editorial study"],
  ["Monolith Glow", "Architectural night sweep"],
  ["Iris Study", "Close-up editorial cinema"],
  ["Vapor Line", "Futuristic neon silhouette"],
  ["Soft Aperture", "Shallow-depth beauty frame"],
  ["Kinetics 04", "Dynamic vertical motion clip"],
  ["Lucid Vogue", "Editorial runway cadence"],
  ["Spectral Mist", "Moody atmospheric lighting"],
  ["Vesper Neon", "Nightlife color-grade study"],
  ["Cinder Silk", "Warm amber fashion movement"],
  ["Echo Chamber", "Studio acoustic environment"],
  ["Signal Flow", "Autonomous agent motion loop"],
  ["Frame Zero", "Generative cinema prototype"],
  ["Subtle Grace", "Natural portrait stillness"],
  ["Night Lattice", "Urban light geometry"],
  ["Clear Tone", "Minimal studio ambience"],
  ["Opal Beam", "Prismatic lens study"],
  ["Vertex Drift", "Deep neural motion texture"],
  ["Still Motion", "Slow-shutter portrait study"],
  ["Aurora Pulse", "Ambient color modulation"],
  ["Linear Form", "Modern brutalist cinema"],
  ["Soft Voltage", "Electric rim-light portrait"],
  ["Glass Wave", "Fluid refraction sequence"],
  ["Silver Frame", "Monochrome editorial aesthetic"],
  ["Horizon Cut", "Ultra-wide panoramic sweep"],
  ["Chroma Shift", "Dynamic neon color transition"],
  ["Whisper Light", "Delicate key-light portrait"],
  ["Zero Drift", "Locked-frame studio cinema"],
  ["Amber Pulse", "Warm tonal rhythm study"],
  ["Vector Sky", "Futuristic skyline sweep"],
  ["Deep Field", "Cinematic depth-of-field reel"],
  ["Final Resonance", "Closing loop · Deducia 2.0"],
];

const ASPECT_PATTERN = [
  "16:9", "9:16", "4:5", "16:9", "21:9", "1:1",
  "4:5", "9:16", "16:9", "4:5", "16:9", "21:9",
];

// Assign slots cleanly across the entire site:
// 0..4   (5)  -> hero-reel
// 5..16  (12) -> cinema-editorial (Homepage Band 3)
// 17..22 (6)  -> feature pillars (Homepage Band 5 — 2 each Voice OS / Agents / API)
// 23..30 (8)  -> vertical-strip (Homepage Band 6 — 8 portrait/vertical 9:16 clips)
// 31..32 (2)  -> dark-dev-bg (Homepage Band 7 + /developers)
// 33..34 (2)  -> closing-cta (Homepage Band 9)
// 35..40 (6)  -> voice-os subpage
// 41..44 (4)  -> agents subpage
// 45..47 (3)  -> research subpage
// 48..49 (2)  -> about subpage (plus 1 shared lookbook -> 3 shown cleanly!)

const videosOut = selectedVideos.map((v, idx) => {
  const [title, subtitle] = VIDEO_TITLES[idx % VIDEO_TITLES.length];
  let category = "cinema-editorial";
  let aspectRatio = v.vertical ? "9:16" : ASPECT_PATTERN[idx % ASPECT_PATTERN.length];
  let tag = `4K · ${aspectRatio}`;

  if (idx < 5) {
    category = "hero-reel";
    aspectRatio = "16:9";
    tag = `REEL 0${idx + 1} · HD`;
  } else if (idx < 17) {
    category = "cinema-editorial";
    tag = `CINEMA · ${aspectRatio}`;
  } else if (idx < 23) {
    category = idx < 19 ? "voice-os" : idx < 21 ? "agents" : "developers";
    aspectRatio = "16:9";
    tag = idx < 19 ? "VOICE OS" : idx < 21 ? "AGENTS" : "CORE API";
  } else if (idx < 31) {
    category = "portrait-reel";
    aspectRatio = "9:16";
    tag = "9:16 · REEL";
  } else if (idx < 33) {
    category = "developers";
    aspectRatio = "16:9";
    tag = "CORE API";
  } else if (idx < 35) {
    category = "hero-reel";
    aspectRatio = "21:9";
    tag = "FINALE · HD";
  } else if (idx < 41) {
    category = "voice-os";
    tag = `VOICE · ${aspectRatio}`;
  } else if (idx < 45) {
    category = "agents";
    tag = `AGENT · ${aspectRatio}`;
  } else if (idx < 48) {
    category = "research";
    tag = `RESEARCH · ${aspectRatio}`;
  } else {
    category = "architecture";
    tag = `VISION · ${aspectRatio}`;
  }

  return {
    id: `vid-${String(idx + 1).padStart(2, "0")}`,
    src: v.videoUrl,
    poster: v.posterUrl,
    title,
    subtitle,
    aspectRatio,
    category,
    tag,
  };
});

// Pick 228 distinct verified images (no duplicates)
const uniqueImgs = [...new Set(pool.images)].slice(0, 228);

const IMG_LABELS = [
  "Editorial Study",
  "Glass Aperture",
  "Neon Contour",
  "Studio Portrait",
  "Velvet Shadow",
  "Chrome Light",
  "Minimal Form",
  "Amber Glow",
  "Iridescent Frame",
  "Midnight Silhouette",
  "Acoustic Still",
  "Soft Focus",
  "Cobalt Horizon",
  "Optical Drift",
  "Silk Texture",
  "Architecture Quiet",
  "Prism Reflection",
  "Urban Glow",
];

const IMG_CATS = [
  "Editorial",
  "Portrait",
  "Cinema",
  "Studio",
  "Voice OS",
  "Architecture",
  "Lookbook",
  "Research",
];

const IMG_ASPECTS = ["portrait", "landscape", "square", "portrait", "landscape"];

const imagesOut = uniqueImgs.map((src, idx) => ({
  id: `img-${String(idx + 1).padStart(3, "0")}`,
  src,
  title: `${IMG_LABELS[idx % IMG_LABELS.length]} ${String(idx + 1).padStart(2, "0")}`,
  category: IMG_CATS[idx % IMG_CATS.length],
  aspect: IMG_ASPECTS[idx % IMG_ASPECTS.length],
}));

const tsContent = `import type { MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import type { MediaImageItem } from "@/components/ui/GlassImageGallery";

/**
 * Verified Deducia Media Manifest
 * Auto-generated from scripts/fetch-and-verify-media.mjs + scripts/generate-media-manifest.mjs
 * Every URL passed HTTP 200/206 MIME verification before inclusion.
 *
 * Total unique videos: ${videosOut.length}
 * Total unique editorial images: ${imagesOut.length}
 */

export const SHOWCASE_VIDEOS: MediaVideoItem[] = ${JSON.stringify(videosOut, null, 2)};

export const SHOWCASE_IMAGES: MediaImageItem[] = ${JSON.stringify(imagesOut, null, 2)};

// Homepage slices
export const HERO_REEL_VIDEOS = SHOWCASE_VIDEOS.slice(0, 5);
export const CINEMA_BENTO_VIDEOS = SHOWCASE_VIDEOS.slice(5, 17); // 12 distinct
export const PILLAR_VIDEOS = {
  voiceOs: SHOWCASE_VIDEOS.slice(17, 19),
  agents: SHOWCASE_VIDEOS.slice(19, 21),
  api: SHOWCASE_VIDEOS.slice(21, 23),
};
export const VERTICAL_REEL_VIDEOS = SHOWCASE_VIDEOS.slice(23, 31); // 8 distinct 9:16
export const DARK_STAGE_VIDEOS = SHOWCASE_VIDEOS.slice(31, 33); // 2 distinct
export const CLOSING_CTA_VIDEOS = SHOWCASE_VIDEOS.slice(33, 35); // 2 distinct

// Sub-page video slices (distinct from homepage hero/bento)
export const VOICE_OS_PAGE_VIDEOS = SHOWCASE_VIDEOS.slice(35, 41); // 6 distinct
export const AGENTS_PAGE_VIDEOS = SHOWCASE_VIDEOS.slice(41, 45); // 4 distinct
export const RESEARCH_PAGE_VIDEOS = SHOWCASE_VIDEOS.slice(45, 48); // 3 distinct
export const ABOUT_PAGE_VIDEOS = SHOWCASE_VIDEOS.slice(47, 50); // 3 clips
export const DEVELOPERS_PAGE_VIDEOS = SHOWCASE_VIDEOS.slice(31, 33);

// Image slices (all ${imagesOut.length} unique images distributed cleanly across site)
export const HOME_LOOKBOOK_STRIP_A = SHOWCASE_IMAGES.slice(0, 14);
export const HOME_LOOKBOOK_STRIP_B = SHOWCASE_IMAGES.slice(14, 28);
export const HOME_GALLERY_WALL = SHOWCASE_IMAGES.slice(28, 60); // 32 -> 60 total on home
export const VOICE_OS_IMAGES = SHOWCASE_IMAGES.slice(60, 92); // 32
export const AGENTS_IMAGES = SHOWCASE_IMAGES.slice(92, 120); // 28
export const DEVELOPERS_IMAGES = SHOWCASE_IMAGES.slice(120, 140); // 20
export const RESEARCH_IMAGES = SHOWCASE_IMAGES.slice(140, 170); // 30
export const ABOUT_IMAGES = SHOWCASE_IMAGES.slice(170, 196); // 26
export const PRICING_IMAGES = SHOWCASE_IMAGES.slice(196, 210); // 14
export const SUPPORT_PAGES_IMAGES = SHOWCASE_IMAGES.slice(210, 228); // 18 (contact, security, docs, status)
`;

const targetPath = path.join(process.cwd(), "src", "lib", "mediaManifest.ts");
fs.writeFileSync(targetPath, tsContent, "utf8");
console.log(`Generated ${targetPath}`);
console.log(`  Unique videos: ${videosOut.length}`);
console.log(`  Unique images: ${imagesOut.length}`);
