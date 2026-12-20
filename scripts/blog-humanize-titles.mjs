import fs from 'node:fs';
import path from 'node:path';

const postsPath = path.join(process.cwd(), 'src/data/blog/posts.ts');
let s = fs.readFileSync(postsPath, 'utf8');

const reps = [
  [
    'EA Sports FC 27 loader vs fake code lists: what works on live sessions',
    'Fake code lists vs a real loader — what works on live servers',
  ],
  [
    'From practice commands to live EA Sports FC 27 ESP & aimbot',
    'Outgrowing offline practice? When to add ESP or aim help',
  ],
  [
    'How to get FC 27 tools working after checkout',
    'Getting your loader running after checkout',
  ],
  [
    'Cheat features by product: ESP, aimbot, recoil control macros & skins',
    'What ships on Lite, Pro, and utilities',
  ],
  [
    'Private loader vs debug commands on live sessions',
    'Private loader vs debug tricks on live servers',
  ],
  [
    'Buy FC 27 Lite vs Pro: which access level to purchase',
    'Lite vs Pro — which access level to buy',
  ],
  [
    'Buy FC 27 Pro aimbot and recoil control macros',
    'Pro aimbot and recoil macros — what you pay for',
  ],
  [
    'Buy EA Sports FC 27 ESP & radar: Lite setup after purchase',
    'Lite ESP and radar — setup after purchase',
  ],
  ['Buy EA Sports FC 27 FOV hack with ESP awareness (Lite+)', 'FOV tweaks on Lite without trashing your aim'],
  ['Buy EA Sports FC 27 Skin preview / Unlock All utility', 'Skin preview / Unlock All — cosmetic checkout only'],
  ['Buy EA Sports FC 27 HWID Spoofer after a ban', 'HWID spoofer after a hardware ban'],
  ['Checkout buy guide: features, pricing, and access (2026)', 'Checkout guide: tiers, prices, and portal access (2026)'],
  ['Buy Pro aimbot target priority & player profiles', 'Target priority and per-gun profiles on Pro'],
  ['Buy external FC 27 tools: safer loader delivery', 'External loader delivery — what you are buying'],
  ['Buy stream-proof FC 27 tools for creators', 'Stream-proof overlays for creators'],
  ['EA Sports FC 27 ESP explained: players, ring, and loot', 'Player ESP explained: boxes, radar, and loot'],
  ['EA Sports FC 27 gadget ESP and spawn timers for attackers and defenders matches', 'Gadget ESP and timers — ranked vs quick match presets'],
  ['EA Sports FC 27 modes glossary — match, ranked match & Public', 'Raid modes — attackers and defenders, offline, and what modules fit'],
  ['Can you get banned for cheating in EA Sports FC 27?', 'Can you get banned? EA anti-cheat, reports, and realism'],
  ['How to compare FC 27 cheats before you buy', 'How to compare cheat shops before checkout'],
  [
    'EA Sports FC 27 script: features, smoothing and limits after purchase',
    'Aimbot smoothing and limits after you buy Pro',
  ],
  [
    'FC 27 cheats list: Lite vs Pro features, prices and status',
    'Cheats list — Lite vs Pro, prices, and status',
  ],
  ['Security errors vs buying account recovery recovery / HWID help', 'EA anti-cheat errors vs HWID tools and ban appeals'],
  ['title update day checklist before checkout', 'Patch-day checklist before you load the loader'],
];

for (const [from, to] of reps) {
  s = s.split(from).join(to);
}

fs.writeFileSync(postsPath, s, 'utf8');
console.log('Updated blog post titles in posts.ts');