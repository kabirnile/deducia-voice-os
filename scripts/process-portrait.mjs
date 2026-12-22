import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2];
const OUT_DIR = path.join(process.cwd(), "public", "images");
fs.mkdirSync(OUT_DIR, { recursive: true });

if (!SRC || !fs.existsSync(SRC)) {
  throw new Error(`Source portrait missing: ${SRC}`);
}

const jpgOut = path.join(OUT_DIR, "ai-modal-bg.jpg");
const webpOut = path.join(OUT_DIR, "ai-modal-bg.webp");

const meta = await sharp(SRC).metadata();
console.log(`Input portrait: ${meta.width}x${meta.height}, fmt=${meta.format}`);

await sharp(SRC)
  .resize({ width: 1600, withoutEnlargement: true })
  .jpeg({ quality: 88, progressive: true, mozjpeg: true })
  .toFile(jpgOut);

await sharp(SRC)
  .resize({ width: 1600, withoutEnlargement: true })
  .webp({ quality: 86 })
  .toFile(webpOut);

for (const f of [jpgOut, webpOut]) {
  const m = await sharp(f).metadata();
  const s = fs.statSync(f);
  console.log(
    `OK ${path.relative(process.cwd(), f)} -> ${m.width}x${m.height}, ${Math.round(s.size / 1024)}KB`
  );
}
