/**
 * Second pass: shooter leftovers → FC 27 football wording.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', 'dist', '.astro']);

const REPLACEMENTS = [
  ['online matches matches', 'online matches'],
  ['Steel Path / Sorties and void fissures', 'Ultimate Team and Division Rivals'],
  ['Steel Path / Sorties', 'Ultimate Team and Rivals'],
  ['Steel Path runs', 'Division Rivals'],
  ['void fissures', 'Squad Battles and friendlies'],
  ['Steel Path, Sorties, and fissures', 'Ultimate Team, Rivals, and friendlies'],
  ['Steel Path, fissures', 'Ultimate Team and Rivals'],
  ['Steel Path farms', 'Ultimate Team grinding'],
  ['star chart', 'career menu'],
  ['mission type', 'game mode'],
  ['mission economy', 'match economy'],
  ['live match runs', 'live seasons'],
  ['Grineer, Corpus, and Infested', 'opponents on the pitch'],
  ['Grineer, Corpus, and Infested ESP', 'player marker ESP'],
  ['warframe wallhack', 'pitch read overlay'],
  ['warframe loot hack', 'rewards overlay'],
  ['loot ESP', 'rewards ESP'],
  ['relic farm', 'SBC grinding'],
  ['mod drops', 'pack drops'],
  ['Sentient ESP', 'keeper reads'],
  ['Hydron survival, Mot fissures', 'Division Rivals, Ultimate Team'],
  ['Hydron survival, Mot fissure routes', 'Rivals and Ultimate Team routes'],
  ['warframe’s', "EA Sports FC 27's"],
  ['warframe', 'EA Sports FC 27'],
  ['Warframe', 'EA Sports FC 27'],
  ['warframeSystemRequirements', 'fc27SystemRequirements'],
  ["id: 'warframe'", "id: 'fc27'"],
  ['fissure-farm.cfg', 'rivals-farm.cfg'],
  ['simulacrum.cfg', 'squad-battles.cfg'],
  ['Lotus wordmark', 'FC wordmark'],
  ['/seo-media-library/warframe/', '/seo-media-library/fc27/'],
  ['warframe4.webp', 'hero-4.webp'],
  ['warframe-3.webp', 'hero-3.webp'],
  ['warframe-2.webp', 'hero-2.webp'],
  ['warframe1.webp', 'hero-1.webp'],
  ['warframe6.webp', 'hero-6.webp'],
  ['warframe3.webp', 'hero-3b.webp'],
  ['warframe2.webp', 'hero-2b.webp'],
];

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

let changed = 0;
for (const file of walk(ROOT)) {
  if (file.includes('fc27-terminology-pass.mjs')) continue;
  const ext = path.extname(file);
  if (!['.ts', '.mjs', '.astro', '.md', '.css', '.txt', '.example', '.js', '.xml', '.csv'].includes(ext) && ext) continue;
  if (file.includes(`${path.sep}docs${path.sep}seo-inventory.csv`)) continue;
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  let next = text;
  for (const [a, b] of REPLACEMENTS) next = next.split(a).join(b);
  if (next !== text) {
    fs.writeFileSync(file, next);
    changed++;
  }
}

// seoKeywords: swap warframe keywords to fc27
const kw = path.join(ROOT, 'src/config/seoKeywords.ts');
if (fs.existsSync(kw)) {
  let text = fs.readFileSync(kw, 'utf8');
  text = text
    .replace(/\bwarframe\b/gi, (m) => (m[0] === 'W' ? 'EA FC 27' : 'fc 27'))
    .replace(/ea fc 27 cheats/gi, 'fc 27 cheats');
  fs.writeFileSync(kw, text);
  changed++;
}

console.log('fc27-terminology-pass done.', changed, 'files.');