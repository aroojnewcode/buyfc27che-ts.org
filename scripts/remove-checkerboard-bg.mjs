/**
 * Edge flood-fill removes checkerboard / flat JPG backdrops (keeps saturated rifle art).
 * Usage: node scripts/remove-checkerboard-bg.mjs [input] [output.png]
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const input = path.resolve(root, process.argv[2] || 'public/brand/r6-favicon-source.jpg');
const output = path.resolve(root, process.argv[3] || 'public/brand/r6-favicon-source.png');

if (!existsSync(input)) {
  if (existsSync(output)) {
    console.log('No JPG source; keeping', path.relative(root, output));
    process.exit(0);
  }
  console.error('Missing:', input);
  process.exit(1);
}

mkdirSync(path.dirname(output), { recursive: true });

function isBackdrop(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const spread = max - min;
  const avg = (r + g + b) / 3;
  const sat = max === 0 ? 0 : spread / max;

  if (sat < 0.14 && avg > 88) return true;
  if (spread < 28 && avg > 165) return true;
  if (spread < 18 && avg > 72 && avg < 145) return true;
  return false;
}

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const px = data;

const idx = (x, y) => (y * width + x) * 4;
const queue = [];
for (let x = 0; x < width; x++) {
  queue.push([x, 0], [x, height - 1]);
}
for (let y = 0; y < height; y++) {
  queue.push([0, y], [width - 1, y]);
}

while (queue.length) {
  const [x, y] = queue.pop();
  if (x < 0 || y < 0 || x >= width || y >= height) continue;
  const i = idx(x, y);
  if (px[i + 3] === 0) continue;
  if (!isBackdrop(px[i], px[i + 1], px[i + 2])) continue;
  px[i + 3] = 0;
  queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

await sharp(px, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 1 })
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log('Wrote', path.relative(root, output));