import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");
const SRC_APP_DIR = path.join(ROOT, "src", "app");
const PUBLIC_DIR = path.join(ROOT, "public");

const SOURCE_JPG = path.join(BRAND_DIR, "deducia-logo-source.jpg");
const RAW_PNG = path.join(BRAND_DIR, "deducia-logo-raw.png");
const MARK_PNG = path.join(BRAND_DIR, "deducia-mark.png");
const MARK_WHITE_PNG = path.join(BRAND_DIR, "deducia-mark-white.png");
const MARK_BLACK_PNG = path.join(BRAND_DIR, "deducia-mark-black.png");

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

async function run() {
  if (!fs.existsSync(SOURCE_JPG)) {
    throw new Error(`Missing source logo at ${SOURCE_JPG}`);
  }

  // Save lossless PNG copy of the raw uploaded logo
  await sharp(SOURCE_JPG).png({ compressionLevel: 9 }).toFile(RAW_PNG);

  // Extract raw RGB pixels
  const { data, info } = await sharp(SOURCE_JPG)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const totalPixels = width * height;

  // Sample average background color from the four 16x16 corners
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let count = 0;
  const patch = 16;
  const corners = [
    [0, 0],
    [width - patch, 0],
    [0, height - patch],
    [width - patch, height - patch],
  ];
  for (const [cx, cy] of corners) {
    for (let y = cy; y < cy + patch; y++) {
      for (let x = cx; x < cx + patch; x++) {
        const idx = (y * width + x) * channels;
        sumR += data[idx];
        sumG += data[idx + 1];
        sumB += data[idx + 2];
        count++;
      }
    }
  }
  const bgR = sumR / count;
  const bgG = sumG / count;
  const bgB = sumB / count;
  console.log(
    `Source: ${width}x${height}, measured bg=(${bgR.toFixed(1)}, ${bgG.toFixed(1)}, ${bgB.toFixed(1)})`
  );

  // Distance from white/background for each pixel
  const dist = new Float32Array(totalPixels);
  for (let i = 0; i < totalPixels; i++) {
    const idx = i * channels;
    const dr = bgR - data[idx];
    const dg = bgG - data[idx + 1];
    const db = bgB - data[idx + 2];
    dist[i] = Math.sqrt(dr * dr + dg * dg + db * db);
  }

  // Flood-fill definitely-background region from all border pixels
  // (dist < 22 covers JPEG compression grain on white while never entering blue wings)
  const isBg = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let head = 0;
  let tail = 0;

  const trySeed = (p) => {
    if (!isBg[p] && dist[p] < 22) {
      isBg[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < width; x++) {
    trySeed(x);
    trySeed((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    trySeed(y * width);
    trySeed(y * width + (width - 1));
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % width;
    const y = (p - x) / width;
    if (x > 0) trySeed(p - 1);
    if (x < width - 1) trySeed(p + 1);
    if (y > 0) trySeed(p - width);
    if (y < height - 1) trySeed(p + width);
  }

  // Identify anti-aliased fringe pixels: non-bg pixels close to bg OR weakly tinted near bg
  const nearBg = new Uint8Array(totalPixels);
  const fringeRadius = 4;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (isBg[p]) continue;
      let touchingBg = false;
      for (let dy = -fringeRadius; dy <= fringeRadius && !touchingBg; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        for (let dx = -fringeRadius; dx <= fringeRadius; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          if (isBg[ny * width + nx]) {
            touchingBg = true;
            break;
          }
        }
      }
      if (touchingBg) nearBg[p] = 1;
    }
  }

  // Prepare clean RGBA buffer with exact linear color decontamination on edges
  const out = Buffer.alloc(totalPixels * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const idx = p * channels;
      const oIdx = p * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      if (isBg[p]) {
        out[oIdx] = 0;
        out[oIdx + 1] = 0;
        out[oIdx + 2] = 0;
        out[oIdx + 3] = 0;
        continue;
      }

      if (!nearBg[p] || dist[p] > 175) {
        out[oIdx] = r;
        out[oIdx + 1] = g;
        out[oIdx + 2] = b;
        out[oIdx + 3] = 255;
        continue;
      }

      // Find nearest solid interior pixel color to unmix anti-aliased edge cleanly
      let bestDist = Infinity;
      let fR = r;
      let fG = g;
      let fB = b;
      const searchR = 6;
      for (let dy = -searchR; dy <= searchR; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        for (let dx = -searchR; dx <= searchR; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          const np = ny * width + nx;
          if (!isBg[np] && dist[np] > 155) {
            const spatial = dx * dx + dy * dy;
            if (spatial < bestDist) {
              bestDist = spatial;
              const nIdx = np * channels;
              fR = data[nIdx];
              fG = data[nIdx + 1];
              fB = data[nIdx + 2];
            }
          }
        }
      }

      const vR = bgR - fR;
      const vG = bgG - fG;
      const vB = bgB - fB;
      const denom = vR * vR + vG * vG + vB * vB;
      if (denom < 100) {
        out[oIdx] = r;
        out[oIdx + 1] = g;
        out[oIdx + 2] = b;
        out[oIdx + 3] = 255;
        continue;
      }

      const cR = bgR - r;
      const cG = bgG - g;
      const cB = bgB - b;
      let alpha = (cR * vR + cG * vG + cB * vB) / denom;
      // Subtle contrast curve to drop faint white compression halo completely
      if (alpha < 0.04) alpha = 0;
      if (alpha > 0.98) alpha = 1;
      alpha = clamp(alpha, 0, 1);

      out[oIdx] = clamp(Math.round(fR), 0, 255);
      out[oIdx + 1] = clamp(Math.round(fG), 0, 255);
      out[oIdx + 2] = clamp(Math.round(fB), 0, 255);
      out[oIdx + 3] = Math.round(alpha * 255);
    }
  }

  // Also clear any stray alpha specks completely isolated in whitespace
  const trimmedBuf = await sharp(out, {
    raw: { width, height, channels: 4 },
  })
    .trim({ threshold: 10 })
    .png()
    .toBuffer();

  // Fit cleanly into 512x512 square with subtle visual padding (~7% margin)
  const mark512 = await sharp(trimmedBuf)
    .resize(448, 448, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: 32,
      bottom: 32,
      left: 32,
      right: 32,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer();

  await sharp(mark512).toFile(MARK_PNG);

  // Extract alpha channel to construct monochrome white & ink silhouettes
  const { data: mData, info: mInfo } = await sharp(mark512)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const whiteBuf = Buffer.alloc(mData.length);
  const blackBuf = Buffer.alloc(mData.length);
  for (let i = 0; i < mData.length; i += 4) {
    const a = mData[i + 3];
    whiteBuf[i] = 255;
    whiteBuf[i + 1] = 255;
    whiteBuf[i + 2] = 255;
    whiteBuf[i + 3] = a;

    // #0c0a09 ink
    blackBuf[i] = 12;
    blackBuf[i + 1] = 10;
    blackBuf[i + 2] = 9;
    blackBuf[i + 3] = a;
  }

  await sharp(whiteBuf, {
    raw: { width: mInfo.width, height: mInfo.height, channels: 4 },
  })
    .png({ compressionLevel: 9 })
    .toFile(MARK_WHITE_PNG);

  await sharp(blackBuf, {
    raw: { width: mInfo.width, height: mInfo.height, channels: 4 },
  })
    .png({ compressionLevel: 9 })
    .toFile(MARK_BLACK_PNG);

  // Favicon 64x64 transparent (both src/app/icon.png and public/icon.png)
  const icon64 = await sharp(mark512)
    .resize(64, 64, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await sharp(icon64).toFile(path.join(SRC_APP_DIR, "icon.png"));
  await sharp(icon64).toFile(path.join(PUBLIC_DIR, "icon.png"));

  // Apple touch icon 180x180 crisp white rounded squircle with 22% padding
  const squircleSvg = Buffer.from(
    `<svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="180" height="180" rx="40" ry="40" fill="#ffffff"/>
      <rect x="0.75" y="0.75" width="178.5" height="178.5" rx="39.25" ry="39.25" fill="none" stroke="#e5e5e5" stroke-width="1.5"/>
    </svg>`
  );
  const appleMark = await sharp(trimmedBuf)
    .resize(100, 100, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const appleIcon = await sharp(squircleSvg)
    .composite([{ input: appleMark, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  await sharp(appleIcon).toFile(path.join(SRC_APP_DIR, "apple-icon.png"));
  await sharp(appleIcon).toFile(path.join(PUBLIC_DIR, "apple-icon.png"));

  // OG Image 1200x630 editorial card with hairline grid, crosshairs, pastel orb glow & real Deducia mark
  const ogBgSvg = Buffer.from(
    `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="orbSky" cx="28%" cy="32%" r="48%">
          <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="orbLav" cx="78%" cy="28%" r="46%">
          <stop offset="0%" stop-color="#c8b8e0" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="orbMint" cx="62%" cy="84%" r="44%">
          <stop offset="0%" stop-color="#a7e5d3" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="orbPeach" cx="22%" cy="82%" r="40%">
          <stop offset="0%" stop-color="#f4c5a8" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="630" fill="#ffffff"/>
      <rect width="1200" height="630" fill="url(#orbSky)"/>
      <rect width="1200" height="630" fill="url(#orbLav)"/>
      <rect width="1200" height="630" fill="url(#orbMint)"/>
      <rect width="1200" height="630" fill="url(#orbPeach)"/>

      <!-- Hairline Architectural Grid -->
      <line x1="72" y1="0" x2="72" y2="630" stroke="#e5e5e5" stroke-width="1"/>
      <line x1="1128" y1="0" x2="1128" y2="630" stroke="#e5e5e5" stroke-width="1"/>
      <line x1="0" y1="72" x2="1200" y2="72" stroke="#e5e5e5" stroke-width="1"/>
      <line x1="0" y1="558" x2="1200" y2="558" stroke="#e5e5e5" stroke-width="1"/>

      <!-- Precision Crosshairs -->
      <path d="M66 72 H78 M72 66 V78 M1122 72 H1134 M1128 66 V78 M66 558 H78 M72 552 V564 M1122 558 H1134 M1128 552 V564" stroke="#bdbdbd" stroke-width="1.2"/>

      <!-- Wordmark text -->
      <text x="196" y="160" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="500" letter-spacing="-0.9" fill="#0c0a09">Deducia</text>

      <!-- Eyebrow pill -->
      <rect x="128" y="218" width="388" height="36" rx="18" fill="#f5f3f1" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
      <circle cx="148" cy="236" r="4" fill="#2563eb"/>
      <text x="162" y="241" font-family="Courier New, monospace" font-size="13" letter-spacing="1.2" fill="#292524">VOICE OS 2.0 · SUB-75MS INFRASTRUCTURE</text>

      <!-- Headline -->
      <text x="128" y="340" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="300" letter-spacing="-3" fill="#0c0a09">The AI Voice OS for</text>
      <text x="128" y="424" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="300" letter-spacing="-3" fill="#0c0a09">Autonomous Agents</text>

      <!-- Bottom mono spec bar -->
      <text x="128" y="512" font-family="Courier New, monospace" font-size="14" letter-spacing="1.6" fill="#777169">WEBRTC &amp; SIP NATIVE  ·  30+ LANGUAGES  ·  PAY-AS-YOU-GO APIS</text>
      <text x="1072" y="512" text-anchor="end" font-family="Courier New, monospace" font-size="14" letter-spacing="0.8" fill="#292524">deducia.com</text>
    </svg>`
  );

  const ogMark = await sharp(trimmedBuf)
    .resize(52, 52, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  // Subtle acoustic wave motif on the right side
  const waveSvg = Buffer.from(
    `<svg width="260" height="120" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">
      ${Array.from({ length: 28 }, (_, i) => {
        const x = i * 9 + 4;
        const h = Math.round(14 + Math.abs(Math.sin(i * 0.42)) * 78 * Math.sin((i / 27) * Math.PI));
        const y = Math.round((120 - h) / 2);
        const op = (0.18 + 0.55 * Math.sin((i / 27) * Math.PI)).toFixed(2);
        return `<rect x="${x}" y="${y}" width="4" height="${h}" rx="2" fill="#2563eb" fill-opacity="${op}"/>`;
      }).join("")}
    </svg>`
  );

  await sharp(ogBgSvg)
    .composite([
      { input: ogMark, left: 128, top: 122 },
      { input: waveSvg, left: 820, top: 300 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, "og-image.png"));

  // Report file sizes & dimensions
  const outputs = [
    RAW_PNG,
    MARK_PNG,
    MARK_WHITE_PNG,
    MARK_BLACK_PNG,
    path.join(SRC_APP_DIR, "icon.png"),
    path.join(PUBLIC_DIR, "icon.png"),
    path.join(SRC_APP_DIR, "apple-icon.png"),
    path.join(PUBLIC_DIR, "apple-icon.png"),
    path.join(PUBLIC_DIR, "og-image.png"),
  ];
  for (const fp of outputs) {
    const stat = fs.statSync(fp);
    const meta = await sharp(fp).metadata();
    console.log(
      `OK ${path.relative(ROOT, fp)} -> ${meta.width}x${meta.height}, ${meta.channels}ch, ${Math.round(stat.size / 1024)}KB`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
