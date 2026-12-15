/**
 * Light human-voice pass on body data files (keeps facts; drops stiff repetition).
 * Run: node scripts/humanize-site-copy.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const REPLACEMENTS = [
  ['It is important to note that', ''],
  ['In conclusion,', ''],
  ['Additionally,', 'Also,'],
  ['Furthermore,', ''],
  ['comprehensive', 'full'],
  ['robust', 'solid'],
  ['leverage', 'use'],
  ['delve into', 'look at'],
  ['access plan', 'tier'],
  ['feature set', 'tier'],
  ['Third-party software', 'Any loader'],
  ['Pick an access plan at', 'Pick a tier at'],
  ['through buywarframecheats.net instead', 'through us instead'],
];

const FILES = [
  'src/data/blog/posts.ts',
  'src/data/blog/humanSeoSections.ts',
  'src/data/forum.ts',
  'src/data/products.ts',
  'src/data/faq.ts',
  'src/data/reviews.ts',
  'src/i18n/en.ts',
];

let total = 0;
for (const rel of FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [from, to] of REPLACEMENTS) {
    text = text.split(from).join(to);
  }
  if (text !== before) {
    fs.writeFileSync(file, text);
    total++;
    console.log('Updated', rel);
  }
}
console.log('Humanize pass done.', total, 'files changed.');