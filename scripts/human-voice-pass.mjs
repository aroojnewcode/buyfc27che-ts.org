/**
 * Phase-1 terminology + light cleanup for conversational copy.
 * Does not touch pageSeo* or forum.ts (except run separately if needed).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

const files = [
  'src/data/blog/posts.ts',
  'src/data/faq.ts',
  'src/data/products.ts',
  'src/i18n/en.ts',
  'src/data/r6CheatVsLegit.ts',
  'src/data/productHubCompare.ts',
  'src/config/seoContextLinks.ts',
];

/** Order matters: longer phrases first */
const replacements = [
  ['search restactical gear', 'search results'],
  ['Search restactical gear', 'Search results'],
  ['Restactical gear vary', 'Results vary'],
  ['restactical gear', 'results'],
  ['live live matches', 'live matches'],
  ['live live', 'live'],
  ['ability timer ESP', 'loot and quest ESP'],
  ['Ability timer ESP', 'Loot and quest ESP'],
  ['enemy agents', 'other players'],
  ['Enemy agents', 'Other players'],
  ['killcam', 'death screen'],
  ['Killcam', 'Death screen'],
  ['killcams', 'death screens'],
  ['custom lobbies', 'offline practice'],
  ['custom lobby', 'offline match'],
  ['Private match admin tools', 'Offline or local debug tools'],
  ['private match admin tools', 'offline or local debug tools'],
  ['private match host', 'offline match host'],
  ['online match lobbies', 'live match queues'],
  ['online match lobby', 'live match lobby'],
  ['online matches', 'live matches'],
  ['online match', 'live match'],
  ['online match', 'live match'],
  ['matchmaking or live match', 'live matchmaking'],
  ['Spawn timer ESP', 'Loot and extract ESP'],
  ['spawn timer ESP', 'loot and extract ESP'],
  ['VP. ', 'roubles. '],
  [' spend VP', ' spend roubles'],
  ['Vandal', 'R4-C'],
  ['Phantom', '556XI'],
  ['Spectre', 'MP5K'],
  ['Odin', 'ARX200'],
  ['ability timers', 'loot timers'],
  ['spike timers', 'extract timers'],
  ['spike after', 'jump after'],
  ['Op picks', 'tap shots'],
  ['clutch rounds', 'late-match fights'],
  ['Practice lobbies', 'Offline practice'],
  ['private-server practice', 'offline matches with bots'],
  ['The Lite is', 'Lite is'],
  ['The Pro is', 'Pro is'],
  ['The Pro adds', 'Pro adds'],
  [' movement assist', ' soft aim'],
  ['Movement assist', 'Soft aim'],
  ['Script locks', 'Aimbot locks'],
  [' Script,', ' Aimbot,'],
  [' Script ', ' Aimbot '],
  [' script ', ' aimbot '],
  [' script,', ' aimbot,'],
  [' script.', ' aimbot.'],
  [' script"', ' aimbot"'],
  [' script/', ' aimbot/'],
  [' script)', ' aimbot)'],
];

function apply(content) {
  let out = content;
  for (const [from, to] of replacements) {
    out = out.split(from).join(to);
  }
  return out;
}

for (const rel of files) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  const after = apply(before);
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8');
    console.log('updated', rel);
  } else {
    console.log('unchanged', rel);
  }
}