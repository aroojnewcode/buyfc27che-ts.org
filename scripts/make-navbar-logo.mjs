/**
 * Navbar ball mark — white/black backdrop removed. Run via npm run brand:icons
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const candidates = [
  path.join(root, 'public/brand/nav-fc-source.png'),
  path.join(root, 'public/brand/nav-gun-source.png'),
];
const src = candidates.find((p) => existsSync(p));
const out = path.join(root, 'public/brand/nav-fc-logo.png');

function isBackdrop(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const avg = (r + g + b) / 3;
  const sat = max === 0 ? 0 : (max - min) / max;
  if (max <= 22) return true;
  if (avg > 235 && sat < 0.12) return true;
  return false;
}

async function knockOutBackdrop(inputPath) {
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
    if (!isBackdrop(px[i], px[i + 1], px[i + 2])) continue;
    px[i + 3] = 0;
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return sharp(px, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png();
}

if (!src) {
  console.warn('Skip navbar logo — add public/brand/nav-fc-source.png');
  process.exit(0);
}

mkdirSync(path.dirname(out), { recursive: true });
const mark = await knockOutBackdrop(src);
await mark
  .clone()
  .resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: sharp.kernel.lanczos3 })
  .png({ compressionLevel: 9 })
  .toFile(out);

console.log('Navbar logo →', path.relative(root, out));