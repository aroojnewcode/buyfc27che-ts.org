/**
 * Light human-voice pass on body data files (keeps facts; drops stiff repetition).
 * Run: node scripts/humanize-site-copy.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const REPLACEMENTS = [
  ['Tom Clancy’s Rainbow Six Siege on PC through the Ubisoft Connect Launcher and our external loader only', 'R6 on PC through Ubisoft Connect and our external loader only'],
  ['Tom Clancy’s Rainbow Six Siege on PC through the Ubisoft Connect', 'R6 on PC through Ubisoft Connect'],
  ['Tom Clancy’s Rainbow Six Siege on PC', 'R6 on PC'],
  ['Tom Clancy’s Rainbow Six Siege', 'R6'],
  ['Rainbow Six Siege', 'R6'],
  ['Battlestate', 'Ubisoft'],
  ['online match online match', 'ranked match'],
  ['online match', 'ranked match'],
  ['quick match run', 'quick match'],
  ['quick match runs', 'quick matches'],
  ['shooting range', 'Training Grounds'],
  ['hideout range', 'Training Grounds'],
  ['loot ESP', 'gadget ESP'],
  ['loot tags', 'gadget tags'],
  ['Loot ESP', 'Gadget ESP'],
  ['extract markers', 'objective markers'],
  ['quest timers', 'round timers'],
  ['It is important to note that', ''],
  ['In conclusion,', ''],
  ['Additionally,', 'Also,'],
  ['Furthermore,', ''],
  ['comprehensive', 'full'],
  ['robust', 'solid'],
  ['leverage', 'use'],
  ['delve into', 'look at'],
  ['undetected forever', 'ban-proof forever'],
  ['not for account-only restrictions', 'not for account-only bans'],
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
  text = text.replace(/\bR6 R6\b/g, 'R6');
  text = text.replace(/R6 on PC via R6\./g, 'R6 on PC via Ubisoft Connect.');
  if (text !== before) {
    fs.writeFileSync(file, text);
    total++;
    console.log('Updated', rel);
  }
}
console.log('Humanize pass done.', total, 'files changed.');