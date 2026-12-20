/**
 * Download FC 27 Supabase media + prepare favicon source (black-bg removal via make-favicon).
 */
import { mkdirSync, createWriteStream, existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const root = process.cwd();

export const FC27_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fc-27/f2609d45-0e57-4a51-9200-e519edcad54a/1797021200346-lhtmb6-fc-27-image-2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fc-27/89ffd662-f17a-4470-ab15-e8c789401030/1794257879213-8qdo7c-fc27-match-with-purple-esp-overlay.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fc-27/89ffd662-f17a-4470-ab15-e8c789401030/1794257830714-duak85-fc27-neon-cheats-showcase.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fc-27/89ffd662-f17a-4470-ab15-e8c789401030/1794257801701-3vubw9-fc27-purple-match-overlay.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/fc-27/bb902cc3-6729-4ed5-953e-cf39fa2fe40e/1794068577552-tskhlp-harris-meita-fc-27-ps4-liverpool-vs-chelsea-efl-carabao-cup-b2-g6aag8d0-834x469-.webp',
];

const NAMES = [
  'fc27-brand-mark.webp',
  'fc27-purple-esp-match.webp',
  'fc27-neon-showcase.webp',
  'fc27-purple-overlay.webp',
  'fc27-match-footage.webp',
];

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  const body = res.body;
  if (!body) throw new Error(`No body ${url}`);
  await pipeline(Readable.fromWeb(body), createWriteStream(dest));
}

const mediaDir = path.join(root, 'public/media/fc27');
const brandDir = path.join(root, 'public/brand');
mkdirSync(mediaDir, { recursive: true });
mkdirSync(brandDir, { recursive: true });

for (let i = 0; i < FC27_SUPABASE_IMAGES.length; i++) {
  const dest = path.join(mediaDir, NAMES[i]);
  if (!existsSync(dest)) {
    console.log('Downloading', NAMES[i]);
    await download(FC27_SUPABASE_IMAGES[i], dest);
  }
}

// Favicon source: brand mark (logo) as PNG for make-favicon.mjs
const faviconSrc = path.join(brandDir, 'fc27-favicon-source.png');
const markWebp = path.join(mediaDir, NAMES[0]);
await sharp(markWebp).png({ compressionLevel: 9 }).toFile(faviconSrc);
console.log('Wrote', faviconSrc);

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  // run as main
}