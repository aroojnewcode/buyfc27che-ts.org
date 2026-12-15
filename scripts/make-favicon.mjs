/**
 * Generate favicon + logo assets from public/brand/warframe-favicon-source.png
 * Run: npm run brand:icons
 */
import sharp from 'sharp';
import { writeFileSync, readFileSync, mkdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const candidates = [
  path.join(root, 'public/brand/warframe-favicon-source.png'),
  path.join(root, 'public/brand/warframe-favicon-source.jpg'),
];
const fromEnv = process.env.BRAND_ICON_SOURCE?.trim();
const warframePreferred = path.join(root, 'public/brand/warframe-favicon-source.png');
const existing = candidates.filter((p) => existsSync(p));
existing.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
const src =
  fromEnv ||
  (existsSync(warframePreferred) ? warframePreferred : existing[0]);

/** True only for near-pure black (JPEG export backdrop), not dark gear or letter shadows. */
function isPureBlack(r, g, b) {
  const max = Math.max(r, g, b);
  return max <= 14;
}

/**
 * Knock out outer black backdrop only (edge flood-fill).
 * Preserves off-white title texture, soldiers, and dark olive clothing.
 */
async function loadBrandRaster(inputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = data;
  const w = info.width;
  const h = info.height;

  const idx = (x, y) => (y * w + x) * 4;
  const queue = [];
  for (let x = 0; x < w; x++) {
    queue.push([x, 0], [x, h - 1]);
  }
  for (let y = 0; y < h; y++) {
    queue.push([0, y], [w - 1, y]);
  }
  while (queue.length) {
    const [x, y] = queue.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = idx(x, y);
    if (px[i + 3] === 0) continue;
    if (!isPureBlack(px[i], px[i + 1], px[i + 2])) continue;
    px[i + 3] = 0;
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  return sharp(px, { raw: { width: w, height: h, channels: 4 } }).png();
}

/** Lotus favicon — remove white/gray and fake checkerboard transparency. */
async function loadLotusRaster(inputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = data;
  const w = info.width;
  const h = info.height;

  const isNeutralBg = (r, g, b) => {
    const avg = (r + g + b) / 3;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    return sat < 0.1 && avg > 135;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (isNeutralBg(px[i], px[i + 1], px[i + 2])) px[i + 3] = 0;
    }
  }

  return sharp(px, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png();
}

async function loadBrandRasterFromFile(inputPath) {
  const base = path.basename(inputPath).toLowerCase();
  if (base.includes('warframe-favicon')) {
    return loadLotusRaster(inputPath);
  }
  return loadBrandRaster(inputPath);
}

function resizeLogo(pipeline, size, { sharpen = false } = {}) {
  let out = pipeline
    .clone()
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: sharp.kernel.lanczos3 });
  if (sharpen && size <= 48) {
    out = out.sharpen({ sigma: 0.6, m1: 0.5, m2: 0.25 });
  }
  return out.png();
}

if (!src || !existsSync(src)) {
  console.error('Missing brand source. Add public/brand/warframe-favicon-source.png (or .jpg).');
  process.exit(1);
}

const publicDir = path.join(root, 'public');
mkdirSync(path.join(publicDir, 'brand'), { recursive: true });

const normalizedPng = path.join(publicDir, 'brand/warframe-favicon-source.png');
if (path.resolve(src) !== path.resolve(normalizedPng)) {
  await sharp(src).png({ compressionLevel: 9 }).toFile(normalizedPng);
}

const brand = await loadBrandRasterFromFile(normalizedPng);

const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['favicon-192.png', 192],
  ['favicon-512.png', 512],
];

for (const [name, size] of sizes) {
  await resizeLogo(brand, size, { sharpen: size <= 48 }).toFile(path.join(publicDir, name));
}

function pngToIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  for (const png of pngBuffers) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    const meta = Buffer.alloc(16);
    meta[0] = w >= 256 ? 0 : w;
    meta[1] = h >= 256 ? 0 : h;
    meta.writeUInt16LE(1, 4);
    meta.writeUInt16LE(32, 6);
    meta.writeUInt32LE(png.length, 8);
    meta.writeUInt32LE(offset, 12);
    entries.push(meta);
    offset += png.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const p16 = await resizeLogo(brand, 16, { sharpen: true }).toBuffer();
const p32 = await resizeLogo(brand, 32, { sharpen: true }).toBuffer();
const p48 = await resizeLogo(brand, 48, { sharpen: true }).toBuffer();
writeFileSync(path.join(publicDir, 'favicon.ico'), pngToIco([p16, p32, p48]));

const meta = await brand.metadata();
const aspect = meta.width / meta.height;
const wordmarkW = 960;
const wordmarkH = Math.round(wordmarkW / aspect);

async function writeWordmark(relPath, ww, hh) {
  await brand
    .clone()
    .resize(ww, hh, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: sharp.kernel.lanczos3 })
    .png()
    .toFile(path.join(publicDir, relPath));
}

const wordmarks = [
  ['brand/warframe-wordmark.png', wordmarkW, wordmarkH],
  ['brand/warframe-wordmark-sm.png', Math.round(wordmarkW * 0.5), Math.round(wordmarkH * 0.5)],
  ['brand/warframe-nav-wordmark.png', Math.round(wordmarkW * 0.675), Math.round(wordmarkH * 0.675)],
];

for (const [rel, ww, hh] of wordmarks) {
  await writeWordmark(rel, ww, hh);
}

const png256 = (await resizeLogo(brand, 256).toBuffer()).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="buywarframecheats.net logo">
  <image href="data:image/png;base64,${png256}" width="256" height="256" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;
writeFileSync(path.join(publicDir, 'favicon.svg'), svg);
writeFileSync(path.join(publicDir, 'logo.svg'), svg);

writeFileSync(path.join(publicDir, 'favicon.png'), readFileSync(path.join(publicDir, 'favicon-32.png')));

const legacyPublicIcons = [
  'android-chrome-192.png',
  'android-chrome-512.png',
  'favicon.ico.png',
  'logo.png',
];

for (const name of legacyPublicIcons) {
  const file = path.join(publicDir, name);
  if (existsSync(file)) {
    unlinkSync(file);
    console.log('Removed legacy icon', name);
  }
}

console.log('Brand icons generated from', path.relative(root, src));