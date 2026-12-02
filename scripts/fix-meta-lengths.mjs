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
  '/products/r6-hacks/':
    'Compare R6 cheat tiers: Lite ESP, Pro aim, HWID spoofer, skins, and Cloud DMA. Check live status and ban risk before you pick a checkout card.',
  '/products/r6-hacks/lite/':
    'R6 Lite: player ESP, wallhack boxes, gadget tags, and 2D radar for ranked play. Verify live status on buyr6cheats.net before checkout.',
  '/products/r6-hacks/pro/':
    'R6 Pro adds soft aim, triggerbot, and recoil help on top of Lite ESP. Built for live ranked queues. Check status after every patch.',
  '/products/r6-hacks/hwid-spoofer/':
    'BattlEye flagged your PC? R6 HWID spoofer with portal steps for Windows 10/11. Hardware bans only, not account-only locks.',
  '/products/r6-hacks/unlock-all/':
    'Preview R6 weapon skins and charms on your client only. Teammates still see real loadouts. Cosmetic utility checkout from the hub.',
  '/products/r6-hacks/cloud-dma/':
    'R6 Cloud DMA onboarding sits outside Lite and Pro. Run the compatibility scan, then follow portal setup on your Windows PC.',
  '/products/r6-hacks/utilities/':
    'HWID spoofer, ban appeals, skin preview, and Cloud DMA on one page. Pick the R6 utility that matches your problem, not combat tiers.',
  '/blog/':
    'R6 loader setup, Lite vs Pro picks, BattlEye patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
  '/reviews/':
    'Ratings for R6 Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
  '/about/':
    'Who runs buyr6cheats.net, how we publish patch status for R6 loaders, and where buyers get ESP and aim setup help on Windows.',
  '/support/':
    'Open a ticket with order ID, Windows build, and BattlEye errors. Loader delivery, HWID help, and checkout questions for R6 buyers.',
  '/status/':
    'Live status for R6 ESP, aimbot, and utilities after game or BattlEye patches. Wait for green before you queue ranked on PC.',
  '/go/r6/':
    'Secure checkout for R6 Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows.',
  '/go/ugc/':
    'Ban appeal workspace for R6 cases. Templates unlock after payment. Outcomes still depend on BattlEye and Ubisoft review.',
  '/blog/cheat-codes/':
    'Custom game codes are not ranked wallhacks. What R6 ESP loaders actually run in matchmaking and when Lite is enough on PC.',
  '/blog/client-tips/':
    'Move from Training Grounds to live R6 with ESP and aim help. What changes on real servers and which tier fits how you play.',
  '/blog/lite-vs-pro/':
    'Lite is ESP and radar only. Pro adds soft aim and triggerbot. Side-by-side R6 modules and honest queue fit before checkout.',
  '/blog/script/':
    'Tune smoothing, FOV, and triggerbot on R6 Pro. Skip rage presets and set aim that still looks natural in ranked play.',
  '/blog/fov/':
    'Widen FOV on R6 Lite or Pro without breaking aim feel. Pair with ESP in open fights. Extreme values look obvious on replay.',
  '/blog/security-patch/':
    'After R6 or BattlEye updates: check status, pull a fresh loader, and skip undetected ads until the build note is green.',
  '/blog/bones/':
    'Head vs body priority and gun profiles on R6 Pro. Example settings for ranked play without looking robotic on kill replay.',
  '/blog/external/':
    'Why we use an external R6 loader, how overlays attach, and how portal updates differ from injected internal DLLs.',
  '/blog/r6-esp-explained/':
    'R6 ESP plus 2D radar: player boxes, health, distance caps, and gadget tags. Lite tuning tips before your first ranked match.',
  '/blog/script-limits/':
    'FOV circles, smoothing caps, and hotkeys on R6 Pro. Why rage aim burns accounts and how to test safely in Training Grounds.',
};

const TITLE_OVERRIDES = {
  '/products/r6-hacks/lite/': 'R6 ESP & Wallhack | Lite Radar Hack 2026',
  '/products/r6-hacks/pro/': 'R6 Aimbot & ESP | Pro Soft Aim Hack',
  '/products/r6-hacks/hwid-spoofer/': 'R6 HWID Spoofer | Fix BattlEye HWID Ban',
  '/products/r6-hacks/ugc/': 'R6 Ban Appeal Tool | UGC Case Templates',
  '/products/r6-hacks/unlock-all/': 'R6 Skin Changer | Local Gun Preview',
  '/products/r6-hacks/cloud-dma/': 'R6 Cloud DMA Cheats | Hardware Path',
  '/blog/': 'R6 Cheat Guides | Loader & ESP Setup',
  '/blog/client-tips/': 'R6 Training Grounds to Ranked | Practice Guide',
  '/blog/features/': 'R6 Cheat Features | Lite & Pro Module List',
  '/blog/console-cmds/': 'R6 Debug vs Live Wallhack | PC Guide',
  '/blog/lite-vs-pro/': 'R6 Lite vs Pro | Which Cheat to Buy',
  '/blog/script/': 'R6 Soft Aim Settings | Pro Triggerbot Guide',
  '/blog/skins/': 'R6 Skin Changer Guide | Local Preview',
  '/blog/security-patch/': 'R6 Patch Day | BattlEye Loader Status',
  '/blog/hwid/': 'R6 HWID Spoofer | After BattlEye Ban',
  '/blog/bones/': 'R6 Aimbot Bones | Head vs Body Picks',
  '/blog/security-error/': 'BattlEye Failed to Init | R6 Fix Guide',
  '/blog/stream-proof/': 'Stream-Proof R6 ESP | OBS Capture Test',
  '/blog/r6-loot-esp/': 'R6 Gadget ESP | Utility & Defender Tags',
  '/blog/r6-modes-guide/': 'R6 Modes Guide | Ranked & Quick Match',
  '/blog/script-limits/': 'R6 Aimbot Limits | FOV & Smoothing',
  '/about/': 'About buyr6cheats.net | R6 PC Cheat Store',
  '/support/': 'R6 Loader Support | Fix Setup Errors',
};

function humanize(text) {
  return text
    .replace(/Tom Clancy\u2019s Rainbow Six Siege/gi, 'R6')
    .replace(/Tom Clancy's Rainbow Six Siege/gi, 'R6')
    .replace(/Rainbow Six Siege/gi, 'R6')
    .replace(/Battlestate/gi, 'Ubisoft')
    .replace(/online match/gi, 'ranked match')
    .replace(/quick match run/gi, 'quick match')
    .replace(/shooting range/gi, 'Training Grounds')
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