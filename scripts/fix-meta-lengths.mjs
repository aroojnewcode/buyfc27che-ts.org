/**
 * Shorten SEO titles (≤60) and descriptions (≤150); humanize Tom Clancy repetition → R6.
 * Run: node scripts/fix-meta-lengths.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = [
  'src/config/pageSeo.ts',
  'src/config/pageSeoBlog.ts',
  'src/config/pageSeoForum.ts',
];
const TITLE_MAX = 60;
const DESC_MAX = 150;

const DESC_OVERRIDES = {
  '/products/warframe-hacks/':
    'Compare Warframe cheat tiers: Lite ESP, Pro aim, HWID spoofer, skins, and Cloud DMA. Check live status and ban risk before you pick a checkout card.',
  '/products/warframe-hacks/lite/':
    'Warframe Lite: player ESP, wallhack boxes, gadget tags, and 2D radar for ranked play. Verify live status on buywarframecheats.net before checkout.',
  '/products/warframe-hacks/pro/':
    'Warframe Pro adds soft aim, triggerbot, and recoil help on top of Lite ESP. Built for live ranked queues. Check status after every patch.',
  '/products/warframe-hacks/hwid-spoofer/':
    'Easy Anti-Cheat (EAC) flagged your PC? Warframe HWID spoofer with portal steps for Windows 10/11. Hardware bans only, not account-only locks.',
  '/products/warframe-hacks/unlock-all/':
    'Preview Warframe weapon skins and charms on your client only. Teammates still see real loadouts. Cosmetic utility checkout from the hub.',
  '/products/warframe-hacks/cloud-dma/':
    'Warframe Cloud DMA onboarding sits outside Lite and Pro. Run the compatibility scan, then follow portal setup on your Windows PC.',
  '/products/warframe-hacks/utilities/':
    'HWID spoofer, ban appeals, skin preview, and Cloud DMA on one page. Pick the Warframe utility that matches your problem, not combat tiers.',
  '/blog/':
    'Warframe loader setup, Lite vs Pro picks, Easy Anti-Cheat (EAC) patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
  '/reviews/':
    'Ratings for Warframe Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
  '/about/':
    'Who runs buywarframecheats.net, how we publish patch status for Warframe loaders, and where buyers get ESP and aim setup help on Windows.',
  '/support/':
    'Open a ticket with order ID, Windows build, and Easy Anti-Cheat (EAC) errors. Loader delivery, HWID help, and checkout questions for Warframe buyers.',
  '/status/':
    'Live status for Warframe ESP, aimbot, and utilities after game or Easy Anti-Cheat (EAC) patches. Wait for green before you queue ranked on PC.',
  '/go/warframe/':
    'Secure checkout for Warframe Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows.',
  '/go/ugc/':
    'Ban appeal workspace for Warframe cases. Templates unlock after payment. Outcomes still depend on Easy Anti-Cheat (EAC) and Ubisoft review.',
  '/blog/cheat-codes/':
    'Custom game codes are not ranked wallhacks. What Warframe ESP loaders actually run in matchmaking and when Lite is enough on PC.',
  '/blog/client-tips/':
    'Move from Simulacrum to live Warframe with ESP and aim help. What changes on real servers and which tier fits how you play.',
  '/blog/lite-vs-pro/':
    'Lite is ESP and radar only. Pro adds soft aim and triggerbot. Side-by-side Warframe modules and honest queue fit before checkout.',
  '/blog/script/':
    'Tune smoothing, FOV, and triggerbot on Warframe Pro. Skip rage presets and set aim that still looks natural in ranked play.',
  '/blog/fov/':
    'Widen FOV on Warframe Lite or Pro without breaking aim feel. Pair with ESP in open fights. Extreme values look obvious on replay.',
  '/blog/security-patch/':
    'After Warframe or Easy Anti-Cheat (EAC) updates: check status, pull a fresh loader, and skip undetected ads until the build note is green.',
  '/blog/bones/':
    'Head vs body priority and gun profiles on Warframe Pro. Example settings for ranked play without looking robotic on kill replay.',
  '/blog/external/':
    'Why we use an external Warframe loader, how overlays attach, and how portal updates differ from injected internal DLLs.',
  '/blog/warframe-esp-explained/':
    'Warframe ESP plus 2D radar: player boxes, health, distance caps, and gadget tags. Lite tuning tips before your first ranked match.',
  '/blog/script-limits/':
    'FOV circles, smoothing caps, and hotkeys on Warframe Pro. Why rage aim burns accounts and how to test safely in Simulacrum.',
};

const TITLE_OVERRIDES = {
  '/products/warframe-hacks/lite/': 'Warframe ESP & Wallhack | Lite Radar Hack 2026',
  '/products/warframe-hacks/pro/': 'Warframe Aimbot & ESP | Pro Soft Aim Hack',
  '/products/warframe-hacks/hwid-spoofer/': 'Warframe HWID Spoofer | Fix Easy Anti-Cheat (EAC) HWID Ban',
  '/products/warframe-hacks/ugc/': 'Warframe Ban Appeal Tool | UGC Case Templates',
  '/products/warframe-hacks/unlock-all/': 'Warframe Skin Changer | Local Gun Preview',
  '/products/warframe-hacks/cloud-dma/': 'Warframe Cloud DMA Cheats | Hardware Path',
  '/blog/': 'Warframe Cheat Guides | Loader & ESP Setup',
  '/blog/client-tips/': 'Warframe Simulacrum to Ranked | Practice Guide',
  '/blog/features/': 'Warframe Cheat Features | Lite & Pro Module List',
  '/blog/console-cmds/': 'Warframe Debug vs Live Wallhack | PC Guide',
  '/blog/lite-vs-pro/': 'Warframe Lite vs Pro | Which Cheat to Buy',
  '/blog/script/': 'Warframe Soft Aim Settings | Pro Triggerbot Guide',
  '/blog/skins/': 'Warframe Skin Changer Guide | Local Preview',
  '/blog/security-patch/': 'Warframe Patch Day | Easy Anti-Cheat (EAC) Loader Status',
  '/blog/hwid/': 'Warframe HWID Spoofer | After Easy Anti-Cheat (EAC) Ban',
  '/blog/bones/': 'Warframe Aimbot Bones | Head vs Body Picks',
  '/blog/security-error/': 'Easy Anti-Cheat (EAC) Failed to Init | Warframe Fix Guide',
  '/blog/stream-proof/': 'Stream-Proof Warframe ESP | OBS Capture Test',
  '/blog/warframe-loot-esp/': 'Warframe Gadget ESP | Utility & Defender Tags',
  '/blog/warframe-modes-guide/': 'Warframe Modes Guide | Ranked & Quick Match',
  '/blog/script-limits/': 'Warframe Aimbot Limits | FOV & Smoothing',
  '/about/': 'About buywarframecheats.net | Warframe PC Cheat Store',
  '/support/': 'Warframe Loader Support | Fix Setup Errors',
};

function humanize(text) {
  return text
    .replace(/Tom Clancy\u2019s Warframe/gi, 'Warframe')
    .replace(/Warframe/gi, 'Warframe')
    .replace(/Warframe/gi, 'Warframe')
    .replace(/Battlestate/gi, 'Ubisoft')
    .replace(/online match/gi, 'ranked match')
    .replace(/quick match run/gi, 'quick match')
    .replace(/shooting range/gi, 'Simulacrum')
    .replace(/loot tags/gi, 'gadget tags')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function trimTitle(title, route) {
  if (TITLE_OVERRIDES[route]) return TITLE_OVERRIDES[route];
  let t = humanize(title);
  if (t.length <= TITLE_MAX) return t;
  t = t.replace(/\s*\|\s*/g, ' | ');
  while (t.length > TITLE_MAX) {
    const pipe = t.lastIndexOf(' | ');
    if (pipe > 20) t = t.slice(0, pipe);
    else t = t.slice(0, TITLE_MAX);
    t = t.replace(/\s+\S*$/, '').trim();
  }
  return t;
}

function trimDesc(desc, route) {
  if (DESC_OVERRIDES[route]) return DESC_OVERRIDES[route];
  let s = humanize(desc);
  if (s.length <= DESC_MAX) return s;
  while (s.length > DESC_MAX && s.includes(', ')) {
    s = s.replace(/,[^,]+$/, '.');
  }
  if (s.length > DESC_MAX) {
    s = s.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, '') + '.';
  }
  return s;
}

function patchFile(rel) {
  const file = path.join(ROOT, rel);
  let text = fs.readFileSync(file, 'utf8');
  const routeRe = /'(\/(?:[^']*\/)?)':\s*\{/g;
  let m;
  let patches = 0;
  while ((m = routeRe.exec(text)) !== null) {
    const route = m[1];
    const start = m.index;
    const slice = text.slice(start, start + 1200);
    const titleMatch = slice.match(/title:\s*'((?:\\'|[^'])*)'/);
    const descMatch =
      slice.match(/description:\s*\n\s*'((?:\\'|[^'])*)'/) ??
      slice.match(/description:\s*'((?:\\'|[^'])*)'/);
    if (!titleMatch || !descMatch) continue;
    const oldTitle = titleMatch[1].replace(/\\'/g, "'");
    const oldDesc = descMatch[1].replace(/\\'/g, "'");
    const newTitle = trimTitle(oldTitle, route);
    const newDesc = trimDesc(oldDesc, route);
    if (newTitle !== oldTitle) {
      text = text.replace(`title: '${oldTitle.replace(/'/g, "\\'")}'`, `title: '${newTitle.replace(/'/g, "\\'")}'`);
      if (text.indexOf(`title: '${newTitle}'`) === -1) {
        text = text.replace(`title: '${oldTitle}'`, `title: '${newTitle}'`);
      }
      patches++;
    }
    if (newDesc !== oldDesc) {
      const descPattern = new RegExp(
        `description:\\s*\\n\\s*'${oldDesc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "\\'")}'`,
      );
      if (descPattern.test(text)) {
        text = text.replace(
          descPattern,
          `description:\n      '${newDesc.replace(/'/g, "\\'")}'`,
        );
      } else {
        text = text.replace(
          `description:\n      '${oldDesc}'`,
          `description:\n      '${newDesc}'`,
        );
      }
      patches++;
    }
  }
  fs.writeFileSync(file, text);
  console.log(rel, 'patches', patches);
}

for (const f of FILES) patchFile(f);
console.log('Done. Run: node scripts/validate-page-seo.mjs');