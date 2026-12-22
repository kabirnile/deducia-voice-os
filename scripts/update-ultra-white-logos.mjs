import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");
const SRC_APP_DIR = path.join(ROOT, "src", "app");
const PUBLIC_DIR = path.join(ROOT, "public");

// Use existing clean silhouette mask (or raw black mark alpha) to guarantee zero blue pixels
const BASE_MASK = path.join(BRAND_DIR, "deducia-mark-black.png");
if (!fs.existsSync(BASE_MASK)) {
  throw new Error(`Missing clean silhouette at ${BASE_MASK}`);
}

const { data, info } = await sharp(BASE_MASK)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Construct PURE #FFFFFF RGB (255,255,255) preserving anti-aliased alpha strictly
const whiteBuf = Buffer.alloc(data.length);
for (let i = 0; i < data.length; i += 4) {
  whiteBuf[i] = 255;
  whiteBuf[i + 1] = 255;
  whiteBuf[i + 2] = 255;
  whiteBuf[i + 3] = data[i + 3];
}

const pureWhite512 = await sharp(whiteBuf, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .resize(512, 512, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png({ compressionLevel: 9 })
  .toBuffer();

// Overwrite BOTH deducia-mark-white.png AND deducia-mark.png with pure ultra-white
await sharp(pureWhite512).toFile(path.join(BRAND_DIR, "deducia-mark-white.png"));
await sharp(pureWhite512).toFile(path.join(BRAND_DIR, "deducia-mark.png"));

// Trimmed mark for icons
const trimmedWhite = await sharp(pureWhite512).trim({ threshold: 10 }).png().toBuffer();

// Favicon 64x64: Pure #FFFFFF wings centered on crisp rounded #000000 dark squircle
const favBg = Buffer.from(
  `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="64" height="64" rx="14" ry="14" fill="#000000"/>
    <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" ry="13.25" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
  </svg>`
);
const favMark = await sharp(trimmedWhite)
  .resize(40, 40, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const icon64 = await sharp(favBg)
  .composite([{ input: favMark, gravity: "center" }])
  .png({ compressionLevel: 9 })
  .toBuffer();
await sharp(icon64).toFile(path.join(SRC_APP_DIR, "icon.png"));
await sharp(icon64).toFile(path.join(PUBLIC_DIR, "icon.png"));

// Apple touch icon 180x180: Pure #FFFFFF wings on solid #000000 rounded background
const appleBg = Buffer.from(
  `<svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="180" height="180" rx="38" ry="38" fill="#000000"/>
    <rect x="1" y="1" width="178" height="178" rx="37" ry="37" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
  </svg>`
);
const appleMark = await sharp(trimmedWhite)
  .resize(108, 108, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const apple180 = await sharp(appleBg)
  .composite([{ input: appleMark, gravity: "center" }])
  .png({ compressionLevel: 9 })
  .toBuffer();
await sharp(apple180).toFile(path.join(SRC_APP_DIR, "apple-icon.png"));
await sharp(apple180).toFile(path.join(PUBLIC_DIR, "apple-icon.png"));

// Pure Black Luxury OG Image 1200x630
const ogSvg = Buffer.from(
  `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="glassGlow" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.11"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#000000"/>
    <rect width="1200" height="630" fill="url(#glassGlow)"/>
    <line x1="72" y1="0" x2="72" y2="630" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <line x1="1128" y1="0" x2="1128" y2="630" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <line x1="0" y1="72" x2="1200" y2="72" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <line x1="0" y1="558" x2="1200" y2="558" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <path d="M66 72 H78 M72 66 V78 M1122 72 H1134 M1128 66 V78 M66 558 H78 M72 552 V564 M1122 558 H1134 M1128 552 V564" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>
    <text x="200" y="318" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="132" font-weight="400" fill="#ffffff" letter-spacing="-2">Deducia</text>
    <text x="204" y="392" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="30" fill="rgba(255,255,255,0.72)">Infrastructure for Software, SaaS, AI Agents &amp; Digital Products.</text>
    <text x="116" y="514" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="22" fill="rgba(255,255,255,0.52)">DED Studio  ·  Deducia AI  ·  Agent DED  ·  Cloud Runtimes</text>
    <text x="1084" y="514" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="22" fill="#ffffff">deducia.com</text>
  </svg>`
);
const ogMark = await sharp(trimmedWhite)
  .resize(74, 74, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
await sharp(ogSvg)
  .composite([{ input: ogMark, left: 112, top: 242 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(PUBLIC_DIR, "og-image.png"));

// Verify zero blue pixels remain in deducia-mark.png & deducia-mark-white.png
for (const fp of [
  path.join(BRAND_DIR, "deducia-mark.png"),
  path.join(BRAND_DIR, "deducia-mark-white.png"),
  path.join(SRC_APP_DIR, "icon.png"),
  path.join(SRC_APP_DIR, "apple-icon.png"),
  path.join(PUBLIC_DIR, "og-image.png"),
]) {
  const { data: chk } = await sharp(fp).raw().toBuffer({ resolveWithObject: true });
  const stat = fs.statSync(fp);
  let nonWhite = 0;
  if (fp.includes("mark")) {
    for (let i = 0; i < chk.length; i += 4) {
      if (chk[i + 3] > 20 && (chk[i] < 250 || chk[i + 1] < 250 || chk[i + 2] < 250)) {
        nonWhite++;
      }
    }
  }
  console.log(
    `OK ${path.relative(ROOT, fp)} -> ${Math.round(stat.size / 1024)}KB${fp.includes("mark") ? ` (non-white opaque px=${nonWhite})` : ""}`
  );
}
