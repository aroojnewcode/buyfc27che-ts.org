/**
 * Navbar gun mark — black backdrop removed. Run via npm run brand:icons
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'public/brand/nav-gun-source.png');
const out = path.join(root, 'public/brand/nav-gun-logo.png');

function isPureBlack(r, g, b) {
  return Math.max(r, g, b) <= 18;
}

async function knockOutBlack(inputPath) {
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
  return sharp(px, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png();
}

if (!existsSync(src)) {
  console.warn('Skip navbar logo — missing', path.relative(root, src));
  process.exit(0);
}

mkdirSync(path.dirname(out), { recursive: true });
const gun = await knockOutBlack(src);
await gun
  .clone()
  .resize({ height: 40, withoutEnlargement: true })
  .png({ compressionLevel: 9 })
  .toFile(out);

console.log('Navbar gun logo →', path.relative(root, out));