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
  '/products/fc27-cheats/':
    'Compare FC 27 cheat tiers: Lite ESP, Pro aim, HWID spoofer, skins, and Cloud DMA. Check live status and ban risk before you pick a checkout card.',
  '/products/fc27-cheats/lite/':
    'FC 27 Lite: player ESP, wallhack boxes, gadget tags, and 2D radar for ranked play. Verify live status on buyfc27che-ts.org before checkout.',
  '/products/fc27-cheats/pro/':
    'FC 27 Pro adds soft aim, triggerbot, and recoil help on top of Lite ESP. Built for live ranked queues. Check status after every patch.',
  '/products/fc27-cheats/hwid-spoofer/':
    'EA anti-cheat flagged your PC? EA Sports FC 27 HWID spoofer with portal steps for Windows 10/11. Hardware bans only, not account-only locks.',
  '/products/fc27-cheats/unlock-all/':
    'Preview EA Sports FC 27 weapon skins and charms on your client only. Teammates still see real loadouts. Cosmetic utility checkout from the hub.',
  '/products/fc27-cheats/cloud-dma/':
    'EA Sports FC 27 Cloud DMA onboarding sits outside Lite and Pro. Run the compatibility scan, then follow portal setup on your Windows PC.',
  '/products/fc27-cheats/utilities/':
    'HWID spoofer, ban appeals, skin preview, and Cloud DMA on one page. Pick the EA Sports FC 27 utility that matches your problem, not combat tiers.',
  '/blog/':
    'EA Sports FC 27 loader setup, Lite vs Pro picks, EA anti-cheat patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
  '/reviews/':
    'Ratings for FC 27 Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
  '/about/':
    'Who runs buyfc27che-ts.org, how we publish patch status for EA Sports FC 27 loaders, and where buyers get ESP and aim setup help on Windows.',
  '/support/':
    'Open a ticket with order ID, Windows build, and EA anti-cheat errors. Loader delivery, HWID help, and checkout questions for EA Sports FC 27 buyers.',
  '/status/':
    'Live status for EA Sports FC 27 ESP, aimbot, and utilities after game or EA anti-cheat patches. Wait for green before you queue ranked on PC.',
  '/go/fc27/':
    'Secure checkout for FC 27 Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows.',
  '/go/ugc/':
    'Ban appeal workspace for EA Sports FC 27 cases. Templates unlock after payment. Outcomes still depend on EA anti-cheat and Ubisoft review.',
  '/blog/cheat-codes/':
    'Custom game codes are not ranked wallhacks. What EA Sports FC 27 ESP loaders actually run in matchmaking and when Lite is enough on PC.',
  '/blog/client-tips/':
    'Move from Squad Battles to live EA Sports FC 27 with ESP and aim help. What changes on real servers and which tier fits how you play.',
  '/blog/lite-vs-pro/':
    'Lite is ESP and radar only. Pro adds soft aim and triggerbot. Side-by-side EA Sports FC 27 modules and honest queue fit before checkout.',
  '/blog/script/':
    'Tune smoothing, FOV, and triggerbot on FC 27 Pro. Skip rage presets and set aim that still looks natural in ranked play.',
  '/blog/fov/':
    'Widen FOV on FC 27 Lite or Pro without breaking aim feel. Pair with ESP in open fights. Extreme values look obvious on replay.',
  '/blog/security-patch/':
    'After EA Sports FC 27 or EA anti-cheat updates: check status, pull a fresh loader, and skip undetected ads until the build note is green.',
  '/blog/bones/':
    'Head vs body priority and gun profiles on FC 27 Pro. Example settings for ranked play without looking robotic on kill replay.',
  '/blog/external/':
    'Why we use an external EA Sports FC 27 loader, how overlays attach, and how portal updates differ from injected internal DLLs.',
  '/blog/fc27-match-reads/':
    'EA Sports FC 27 ESP plus 2D radar: player boxes, health, distance caps, and gadget tags. Lite tuning tips before your first ranked match.',
  '/blog/script-limits/':
    'FOV circles, smoothing caps, and hotkeys on FC 27 Pro. Why rage aim burns accounts and how to test safely in Squad Battles.',
};

const TITLE_OVERRIDES = {
  '/products/fc27-cheats/lite/': 'EA Sports FC 27 ESP & Wallhack | Lite Radar Hack 2026',
  '/products/fc27-cheats/pro/': 'EA Sports FC 27 Aimbot & ESP | Pro Soft Aim Hack',
  '/products/fc27-cheats/hwid-spoofer/': 'EA Sports FC 27 HWID Spoofer | Fix EA anti-cheat HWID Ban',
  '/products/fc27-cheats/ugc/': 'EA Sports FC 27 Ban Appeal Tool | UGC Case Templates',
  '/products/fc27-cheats/unlock-all/': 'EA Sports FC 27 Skin Changer | Local Gun Preview',
  '/products/fc27-cheats/cloud-dma/': 'EA Sports FC 27 Cloud DMA Cheats | Hardware Path',
  '/blog/': 'EA Sports FC 27 Cheat Guides | Loader & ESP Setup',
  '/blog/client-tips/': 'EA Sports FC 27 Squad Battles to Ranked | Practice Guide',
  '/blog/features/': 'EA Sports FC 27 Cheat Features | Lite & Pro Module List',
  '/blog/console-cmds/': 'EA Sports FC 27 Debug vs Live Wallhack | PC Guide',
  '/blog/lite-vs-pro/': 'FC 27 Lite vs Pro | Which Cheat to Buy',
  '/blog/script/': 'EA Sports FC 27 Soft Aim Settings | Pro Triggerbot Guide',
  '/blog/skins/': 'EA Sports FC 27 Skin Changer Guide | Local Preview',
  '/blog/security-patch/': 'EA Sports FC 27 Patch Day | EA anti-cheat Loader Status',
  '/blog/hwid/': 'EA Sports FC 27 HWID Spoofer | After EA anti-cheat Ban',
  '/blog/bones/': 'EA Sports FC 27 Aimbot Bones | Head vs Body Picks',
  '/blog/security-error/': 'EA anti-cheat Failed to Init | EA Sports FC 27 Fix Guide',
  '/blog/stream-proof/': 'Stream-Proof EA Sports FC 27 ESP | OBS Capture Test',
  '/blog/fc27-rewards-overlay/': 'EA Sports FC 27 Gadget ESP | Utility & Defender Tags',
  '/blog/fc27-modes-guide/': 'EA Sports FC 27 Modes Guide | Ranked & Quick Match',
  '/blog/script-limits/': 'EA Sports FC 27 Aimbot Limits | FOV & Smoothing',
  '/about/': 'About buyfc27che-ts.org | EA Sports FC 27 PC Cheat Store',
  '/support/': 'EA Sports FC 27 Loader Support | Fix Setup Errors',
};

function humanize(text) {
  return text
    .replace(/Tom Clancy\u2019s EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/Battlestate/gi, 'Ubisoft')
    .replace(/online match/gi, 'ranked match')
    .replace(/quick match run/gi, 'quick match')
    .replace(/shooting range/gi, 'Squad Battles')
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