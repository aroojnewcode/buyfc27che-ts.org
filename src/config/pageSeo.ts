/**
 * Unique titles/descriptions per route (Tom Clancy’s Rainbow Six Siege–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';
import { sanitizePageH1 } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'R6 Hacks 2026 | Gadget ESP, Aimbot PC',
    description:
      'Buy R6 hacks on PC: gadget ESP, wallhack, 2D radar, and Pro soft aim. Compare Lite vs Pro, BattlEye status, then loader setup.',
    h1: HOME_HERO_H1,
  },
  '/products/r6-hacks/': {
    title: 'Buy R6 Hacks | Compare Lite & Pro 2026',
    description:
      'Compare R6 cheat tiers: Lite ESP, Pro aim, HWID spoofer, skins, and Cloud DMA. Check live status and ban risk before you pick a checkout card.',
    h1: PRODUCT_HUB_H1,
  },
  '/products/r6-hacks/lite/': {
    title: 'R6 ESP & Wallhack | Lite Radar Hack 2026',
    description:
      'R6 Lite: player ESP, wallhack boxes, gadget tags, and 2D radar for ranked play. Verify live status on buyr6cheats.net before checkout.',
    h1: 'Rainbow Six Siege ESP & Wallhack — Lite Player Boxes & 2D Radar',
  },
  '/products/r6-hacks/pro/': {
    title: 'R6 Aimbot & ESP | Pro Soft Aim Hack',
    description:
      'R6 Pro adds soft aim, triggerbot, and recoil help on top of Lite ESP. Built for live ranked queues. Check status after every patch.',
    h1: 'Rainbow Six Siege Aimbot PC — Pro Soft Aim, ESP & Triggerbot',
  },
  '/products/r6-hacks/hwid-spoofer/': {
    title: 'R6 HWID Spoofer | Fix BattlEye HWID Ban',
    description:
      'BattlEye flagged your PC? R6 HWID spoofer with portal steps for Windows 10/11. Hardware bans only, not account-only locks.',
    h1: 'Rainbow Six Siege HWID Spoofer — Fix BattlEye Hardware Ban',
  },
  '/products/r6-hacks/ugc/': {
    title: 'R6 Ban Appeal Tool | UGC Case Templates',
    description:
      'Organize R6 ban appeals with templates and case notes. File evidence faster, outcomes still depend on Ubisoft and BattlEye.',
    h1: 'Rainbow Six Siege Ban Appeal Tool — UGC Templates & Case Tracking',
  },
  '/products/r6-hacks/unlock-all/': {
    title: 'R6 Skin Changer | Local Gun Preview',
    description:
      'Preview R6 weapon skins and charms on your client only. Teammates still see real loadouts. Cosmetic utility checkout from the hub.',
    h1: 'Rainbow Six Siege Skin Changer — Camouflage & Unlock All Preview',
  },
  '/products/r6-hacks/cloud-dma/': {
    title: 'R6 Cloud DMA Cheats | Hardware Path',
    description:
      'R6 Cloud DMA onboarding sits outside Lite and Pro. Run the compatibility scan, then follow portal setup on your Windows PC.',
    h1: 'Rainbow Six Siege DMA Cheats — Cloud ESP & Radar Setup',
  },
  '/products/r6-hacks/utilities/': {
    title: 'R6 Cheat Utilities | Spoofer & Skins',
    description:
      'HWID spoofer, ban appeals, skin preview, and Cloud DMA on one page. Pick the R6 utility that matches your problem, not combat tiers.',
    h1: 'Rainbow Six Siege Cheat Utilities — HWID Spoofer, Appeals & Skins',
  },
  '/blog/': {
    title: 'R6 Cheat Guides | Loader & ESP Setup',
    description:
      'R6 loader setup, Lite vs Pro picks, BattlEye patch notes, aim tuning, and ban-risk guides for Windows buyers after checkout.',
    h1: 'Rainbow Six Siege Cheat Guides — ESP, Aimbot & Loader Setup',
  },
  '/forum/': {
    title: 'R6 Cheat Forum | ESP & Aimbot Talk',
    description:
      'Buyer threads on R6 ESP, aim smoothing, tier picks, and loader errors after patches. Community tips, not official Ubisoft support.',
    h1: 'Rainbow Six Siege Cheats Forum — ESP, Aimbot & Tier Talk',
  },
  '/reviews/': {
    title: 'R6 Hacks Reviews | Buyer Ratings',
    description:
      'Ratings for R6 Lite, Pro, HWID spoofer, appeals, and skin preview. See how buyers handle setup and patch days before you pay.',
    h1: 'Rainbow Six Siege Hacks Reviews — Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'R6 Cheats FAQ | BattlEye & Loader',
    description:
      'Answers on R6 ban risk, BattlEye, Lite vs Pro, HWID tools, and loader access after checkout. Read before you buy on buyr6cheats.net.',
    h1: 'Rainbow Six Siege Cheats FAQ — BattlEye, Loader & Lite vs Pro',
  },
  '/terms/': {
    title: 'R6 Hacks Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for R6 cheat purchases on buyr6cheats.net. Read before you complete checkout.',
    h1: 'Terms of Sale — Rainbow Six Siege Cheat Licenses',
  },
  '/about/': {
    title: 'About buyr6cheats.net | R6 PC Cheat Store',
    description:
      'Who runs buyr6cheats.net, how we publish patch status for R6 loaders, and where buyers get ESP and aim setup help on Windows.',
    h1: 'About buyr6cheats.net — Rainbow Six Siege Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'buyr6cheats.net Brand Kit | Logos & Links',
    description:
      'Official R6 Hacks logos, canonical URLs, anchor text rules, and pillar guides for reviewers, affiliates, and partners citing us.',
    h1: 'Brand Kit — Link to buyr6cheats.net',
  },
  '/support/': {
    title: 'R6 Loader Support | Fix Setup Errors',
    description:
      'Open a ticket with order ID, Windows build, and BattlEye errors. Loader delivery, HWID help, and checkout questions for R6 buyers.',
    h1: 'Rainbow Six Siege Hack Support — Loader & BattlEye Help',
  },
  '/status/': {
    title: 'R6 Cheat Status | ESP Online Now?',
    description:
      'Live detection status for R6 ESP, aimbot, and utilities after BattlEye patches. Check green before ranked—keys deliver when tiers are up.',
    h1: 'Rainbow Six Siege Cheat Status — Is ESP & Aimbot Online?',
  },
  '/privacy/': {
    title: 'Privacy Policy | buyr6cheats.net',
    description:
      'How buyr6cheats.net handles cookies, analytics, support tickets, and checkout partner data, and what we never store on this domain.',
    h1: 'Privacy Policy — Data on buyr6cheats.net',
  },
  '/404/': {
    title: 'Page Not Found | buyr6cheats.net',
    description:
      'This buyr6cheats.net URL is gone or moved. Head home for R6 hacks, live ESP status, loader guides, or support.',
    h1: 'Page Not Found — Back to Rainbow Six Siege Hacks',
  },
  '/go/r6/': {
    title: 'Checkout R6 Hacks | Lite or Pro',
    description:
      'Secure checkout for R6 Lite and Pro. Payment unlocks the buyer portal, loader download, and setup walkthrough on Windows.',
    h1: 'Checkout — Tom Clancy’s Rainbow Six Siege Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout R6 Skin Changer',
    description:
      'Pay for R6 skin preview utilities. Cosmetics render on your client only; portal access opens after payment clears.',
    h1: 'Checkout — Tom Clancy’s Rainbow Six Siege Skin Changer & Local Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout R6 HWID Spoofer',
    description:
      'Buy R6 HWID spoofer when BattlEye flagged your PC. Portal guide after checkout, use only for hardware-level restrictions.',
    h1: 'Checkout — Tom Clancy’s Rainbow Six Siege HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout R6 Ban Appeal Tool',
    description:
      'Ban appeal workspace for R6 cases. Templates unlock after payment. Outcomes still depend on BattlEye and Ubisoft review.',
    h1: 'Checkout — Tom Clancy’s Rainbow Six Siege Ban Appeal & Case Templates',
  },
  '/go/cloud-dma/': {
    title: 'Checkout R6 Cloud DMA',
    description:
      'Cloud DMA checkout separate from combat tiers. Start the onboarding scan in the buyer portal once your payment completes.',
    h1: 'Checkout — Tom Clancy’s Rainbow Six Siege Cloud DMA',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  const entry = PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
  if (!entry?.h1) return entry;
  return { ...entry, h1: sanitizePageH1(entry.h1) };
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return sanitizePageH1(getPageSeoEntry(pathname)?.h1 ?? fallback);
}