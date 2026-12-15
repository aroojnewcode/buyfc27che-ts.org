/**
 * Replace leftover Siege/R6 queue vocabulary in live copy (src only).
 * Run: node scripts/warframe-seo-copy-pass.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const GLOBS = [
  'src/data/blog/posts.ts',
  'src/data/blog/humanSeoSections.ts',
  'src/data/forum.ts',
  'src/data/reviews.ts',
  'src/data/products.ts',
  'src/i18n/en.ts',
  'src/config/pageSeoBlog.ts',
  'src/config/pageSeoForum.ts',
  'src/utils/schema.ts',
];

const REPLACEMENTS = [
  [/Clubhouse, Hereford site executes/gi, 'Hydron survival, Mot fissure routes'],
  [/Clubhouse, Border/gi, 'Hydron survival, Mot fissures'],
  [/Clubhouse rotations/gi, 'multi-floor junction tiles'],
  [/on Hereford/gi, 'on Hydron'],
  [/on Border/gi, 'on open-world maps'],
  [/attackers and defenders/gi, 'co-op missions'],
  [/attackers or defenders/gi, 'co-op or solo missions'],
  [/attack and defense/gi, 'crowded mission tiles'],
  [/defender picks/gi, 'heavy units'],
  [/Operator ability/gi, 'Ability cooldown'],
  [/operator ability/gi, 'ability cooldown'],
  [/ranked match/gi, 'Steel Path runs'],
  [/Ranked & Quick Match/gi, 'Steel Path & Public Squads'],
  [/ranked play/gi, 'live missions'],
  [/first ranked match/gi, 'first Steel Path run'],
  [/first wipe week/gi, 'first week in the star chart'],
  [/third-partied/gi, 'flanked blind'],
  [/extract and loot/gi, 'loot and extraction'],
  [/match timer/gi, 'mission timer'],
  [/Round timer/gi, 'Wave timer'],
  [/match ranked match \/ live match/gi, 'Steel Path / public squads'],
  [/ranked match \/ live match/gi, 'Steel Path / public squads'],
  [/Raid modes — attackers and defenders, offline/gi, 'Mission modes — co-op, offline'],
  [/match, ranked match, training/gi, 'missions, Steel Path, Simulacrum practice'],
  [/map do you guys prefer/gi, 'mission type do you prefer'],
  [/favorite map/gi, 'favorite mission type'],
  [/match for macro/gi, 'Survival for macro'],
  [/ranked match for brawls/gi, 'Steel Path for brawls'],
  [/ranked match all day/gi, 'Steel Path most nights'],
  [/match or ranked match/gi, 'fissures or Steel Path'],
  [/ranked match playlists/gi, 'Sortie and fissure playlists'],
  [/ranked match vs online match/gi, 'Steel Path vs public squads'],
  [/ranked match Tips/gi, 'Steel Path tips'],
  [/in ranked match/gi, 'in Steel Path runs'],
  [/Cap distance\. You do not need tags 400m away on Border\./g, 'Cap distance. You do not need tags 400m away on open tiles.'],
  [/Presets for attackers and defenders matches ship/gi, 'Presets for Steel Path and fissure farms ship'],
  [/ranked match \/ match preset config/gi, 'Steel Path / fissure preset config'],
  [/before attackers or defenders matches rounds/gi, 'before mission waves start'],
  [/rejoin attackers or defenders matches/gi, 'rejoin public squads'],
  [/for attackers or defenders matches/gi, 'for co-op missions'],
  [/online match\?/gi, 'public squads?'],
];

let filesChanged = 0;
for (const rel of GLOBS) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [re, repl] of REPLACEMENTS) {
    text = text.replace(re, repl);
  }
  if (text !== before) {
    fs.writeFileSync(file, text, 'utf8');
    filesChanged++;
    console.log('updated', rel);
  }
}
console.log('warframe-seo-copy-pass:', filesChanged, 'file(s)');