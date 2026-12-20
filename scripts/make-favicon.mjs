/**
 * Generate favicon + logo assets from public/brand/fc27-favicon-source.png
 * Run: npm run brand:icons
 */
import sharp from 'sharp';
import { writeFileSync, readFileSync, mkdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const candidates = [
  path.join(root, 'public/brand/fc27-favicon-source.png'),
  path.join(root, 'public/brand/fc27-favicon-source.jpg'),
];
const fromEnv = process.env.BRAND_ICON_SOURCE?.trim();
const fc27Preferred = path.join(root, 'public/brand/fc27-favicon-source.png');
const existing = candidates.filter((p) => existsSync(p));
existing.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
const src =
  fromEnv ||
  (existsSync(fc27Preferred) ? fc27Preferred : existing[0]);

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

/** Black line-art on white/transparent (soccer ball mark) — keep strokes, drop light backdrop only. */
async function loadLineArtRaster(inputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = data;
  const w = info.width;
  const h = info.height;

  const isLightBg = (r, g, b) => {
    const avg = (r + g + b) / 3;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    return avg > 232 && sat < 0.14;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (isLightBg(px[i], px[i + 1], px[i + 2])) px[i + 3] = 0;
    }
  }

  return sharp(px, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .png();
}

async function loadBrandRasterFromFile(inputPath) {
  const base = path.basename(inputPath).toLowerCase();
  if (base.includes('fc27-favicon')) {
    // Black backdrop flood-fill, then knock out light gray checkerboard if any
    const withoutBlack = await loadBrandRaster(inputPath);
    const tmp = path.join(root, 'public/brand/.fc27-favicon-nobg.png');
    await withoutBlack.toFile(tmp);
    return loadLotusRaster(tmp);
  }
  return loadBrandRaster(inputPath);
}

function resizeLogo(pipeline, size, { sharpen = false } = {}) {
  /** Fill the square — slight overscale then center-crop so the ball reads in browser tabs. */
  const overscale = size <= 48 ? 1.22 : 1.08;
  const canvas = Math.max(8, Math.round(size * overscale));
  let out = pipeline
    .clone()
    .resize(canvas, canvas, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    });

  if (canvas > size) {
    const offset = Math.floor((canvas - size) / 2);
    out = out.extract({ left: offset, top: offset, width: size, height: size });
  } else if (canvas < size) {
    const pad = Math.floor((size - canvas) / 2);
    out = out.extend({
      top: pad,
      bottom: size - canvas - pad,
      left: pad,
      right: size - canvas - pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
  }

  if (sharpen && size <= 48) {
    out = out.sharpen({ sigma: 0.85, m1: 0.65, m2: 0.3 });
  }
  return out.png();
}

if (!src || !existsSync(src)) {
  console.error('Missing brand source. Add public/brand/fc27-favicon-source.png (or .jpg).');
  process.exit(1);
}

const publicDir = path.join(root, 'public');
mkdirSync(path.join(publicDir, 'brand'), { recursive: true });

const normalizedPng = path.join(publicDir, 'brand/fc27-favicon-source.png');
if (path.resolve(src) !== path.resolve(normalizedPng)) {
  await sharp(src).png({ compressionLevel: 9 }).toFile(normalizedPng);
}

const sourceMeta = await sharp(normalizedPng).metadata();
const isCompactLineMark =
  sourceMeta.width &&
  sourceMeta.height &&
  Math.max(sourceMeta.width, sourceMeta.height) <= 720 &&
  sourceMeta.height <= sourceMeta.width * 1.2;

let brand;
if (isCompactLineMark) {
  brand = await loadLineArtRaster(normalizedPng);
} else {
  let rasterInput = normalizedPng;
  const { width, height } = sourceMeta;
  if (width && height && height > 500 && width / height > 1.05) {
    const cropTop = Math.round(height * 0.36);
    const cropH = height - cropTop;
    const cropped = path.join(root, 'public/brand/.fc27-favicon-crop.png');
    await sharp(normalizedPng).extract({ left: 0, top: cropTop, width, height: cropH }).png().toFile(cropped);
    rasterInput = cropped;
  }
  brand = await loadBrandRasterFromFile(rasterInput);
}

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
  ['brand/fc27-wordmark.png', wordmarkW, wordmarkH],
  ['brand/fc27-wordmark-sm.png', Math.round(wordmarkW * 0.5), Math.round(wordmarkH * 0.5)],
  ['brand/fc27-nav-wordmark.png', Math.round(wordmarkW * 0.675), Math.round(wordmarkH * 0.675)],
];

for (const [rel, ww, hh] of wordmarks) {
  await writeWordmark(rel, ww, hh);
}

const png256 = (await resizeLogo(brand, 256).toBuffer()).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="buyfc27che-ts.org logo">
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