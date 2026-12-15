/**
 * Unique titles/descriptions per route (Warframe–focused, no duplicate SERP copy).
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
    title: 'Undetected Warframe Cheats 2026 | ESP, Loot Hack & Aimbot',
    description:
      'Undetected Warframe cheats 2026: Steel Path ESP, loot-hack radar, wallhack boxes, soft aim. Check live status before Lite or Pro checkout.',
    h1: HOME_HERO_H1,
  },
  '/products/warframe-hacks/': {
    title: 'Buy Warframe Cheats 2026 | Lite ESP vs Pro Aim',
    description:
      'Shop Warframe cheats: compare Lite wallhack ESP, web radar, and Pro aim. Utilities checkout separate—verify live status before you pay.',
    h1: PRODUCT_HUB_H1,
  },
  '/products/warframe-hacks/lite/': {
    title: 'Warframe ESP & Wallhack 2026 | Lite Loot Hack',
    description:
      'Warframe Lite: Grineer ESP, skeletons, loot hack filters, 2D radar, and stream-proof overlay. Confirm online status before checkout.',
    h1: 'Warframe ESP & Wallhack — Lite Player Boxes & 2D Radar',
  },
  '/products/warframe-hacks/pro/': {
    title: 'Warframe Aimbot 2026 | Pro Soft Aim & Bone ESP',
    description:
      'Warframe Pro: soft aim, no-recoil style profiles, weak-point tuning, and full Lite ESP. Check patch status before ranked-style queues.',
    h1: 'Warframe Aimbot — Pro Soft Aim, ESP & Triggerbot',
  },
  '/products/warframe-hacks/hwid-spoofer/': {
    title: 'Warframe HWID Spoofer | EAC Hardware Ban Fix',
    description:
      'EAC flagged your PC? Warframe HWID spoofer with portal walkthrough for Windows 10/11—hardware bans only, not account-only locks.',
    h1: 'Warframe HWID Spoofer — Fix Easy Anti-Cheat (EAC) Hardware Ban',
  },
  '/products/warframe-hacks/ugc/': {
    title: 'Warframe Ban Appeal Tool | UGC Case Workspace',
    description:
      'Organize Warframe ban appeals with templates, notes, and exports. Faster filing—outcomes still depend on DE and Easy Anti-Cheat review.',
    h1: 'Warframe Ban Appeal Tool — UGC Templates & Case Tracking',
  },
  '/products/warframe-hacks/unlock-all/': {
    title: 'Warframe Skin Changer | Local Weapon Preview',
    description:
      'Preview Warframe skins and charms locally on your client. Squadmates still see real loadouts—cosmetic utility checkout from the hub.',
    h1: 'Warframe Skin Changer — Camouflage & Unlock All Preview',
  },
  '/products/warframe-hacks/cloud-dma/': {
    title: 'Warframe Cloud DMA | Off-PC ESP Path',
    description:
      'Cloud DMA for Warframe sits outside Lite and Pro. Run the compatibility scan, then finish onboarding in the buyer portal on Windows.',
    h1: 'Warframe DMA Cheats — Cloud ESP & Radar Setup',
  },
  '/products/warframe-hacks/utilities/': {
    title: 'Warframe Utilities | HWID, Skins & DMA Hub',
    description:
      'HWID spoofer, ban appeals, skin preview, and Cloud DMA in one view. Pick the Warframe utility you need—not combat tiers.',
    h1: 'Warframe Cheat Utilities — HWID Spoofer, Appeals & Skins',
  },
  '/blog/': {
    title: 'Warframe Cheat Guides | Loader & ESP Help',
    description:
      'Loader setup, Lite vs Pro, EAC patch notes, aim tuning, and ban-risk guides for Warframe buyers—readable steps after checkout.',
    h1: 'Warframe Cheat Guides — ESP, Aimbot & Loader Setup',
  },
  '/forum/': {
    title: 'Warframe Cheats Forum | ESP & Aim Talk',
    description:
      'Community threads on Warframe ESP ranges, aim smoothing, tier picks, and loader errors after patches—not official DE support.',
    h1: 'Warframe Cheats Forum — ESP, Aimbot & Tier Talk',
  },
  '/reviews/': {
    title: 'Warframe Cheat Reviews | Lite & Pro Ratings',
    description:
      'Buyer ratings for Warframe Lite, Pro, spoofer, appeals, and skins. See how others handle setup and patch days before you buy.',
    h1: 'Warframe Hacks Reviews — Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'Warframe Cheats FAQ | EAC, Loader & Lite vs Pro',
    description:
      'Ban risk, EAC, Lite vs Pro, HWID tools, and portal access—straight answers before you buy Warframe cheats on buywarframecheats.net.',
    h1: 'Warframe Cheats FAQ — Easy Anti-Cheat (EAC), Loader & Lite vs Pro',
  },
  '/terms/': {
    title: 'Warframe Cheat Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for Warframe purchases on buywarframecheats.net. Read before partner checkout.',
    h1: 'Terms of Sale — Warframe Cheat Licenses',
  },
  '/about/': {
    title: 'About buywarframecheats.net | Warframe Cheat Store',
    description:
      'Who runs buywarframecheats.net, how we publish loader status after DE patches, and where buyers get ESP and aim setup help.',
    h1: 'About buywarframecheats.net — Warframe Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'Brand Kit | buywarframecheats.net Links & Logos',
    description:
      'Logos, canonical URLs, and anchor-text rules for partners citing buywarframecheats.net Warframe cheats and status pages.',
    h1: 'Brand Kit — Link to buywarframecheats.net',
  },
  '/support/': {
    title: 'Warframe Support | Loader & EAC Setup Help',
    description:
      'Loader delivery, HWID help, and checkout tickets for Warframe buyers—include order ID, Windows build, and EAC error screenshots.',
    h1: 'Warframe Hack Support — Loader & Easy Anti-Cheat (EAC) Help',
  },
  '/status/': {
    title: 'Warframe Cheat Status | Is ESP Online?',
    description:
      'Is Warframe Lite, Pro, or utilities online after EAC or game patches? Check green status before Steel Path, Sorties, or checkout.',
    h1: 'Warframe Cheat Status — Check ESP & Aimbot Online',
  },
  '/privacy/': {
    title: 'Privacy Policy | buywarframecheats.net',
    description:
      'How buywarframecheats.net uses cookies, analytics, support tickets, and checkout partner data—and what we never store here.',
    h1: 'Privacy Policy — Data on buywarframecheats.net',
  },
  '/404/': {
    title: 'Page Not Found | buywarframecheats.net',
    description:
      'This URL moved or never existed. Return home for Warframe cheats, live ESP status, setup guides, or open a support ticket.',
    h1: 'Page Not Found — Back to Warframe Hacks',
  },
  '/go/warframe/': {
    title: 'Checkout Warframe Cheats | Lite or Pro',
    description:
      'Secure checkout for Warframe Lite and Pro. Payment unlocks the buyer portal, loader download, and setup guide on Windows.',
    h1: 'Checkout — Warframe Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Warframe Skin Preview Utility',
    description:
      'Pay for local Warframe skin preview tools. Cosmetics render on your client only—portal access opens after payment clears.',
    h1: 'Checkout — Warframe Skin Changer & Local Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Warframe HWID Spoofer',
    description:
      'Buy the Warframe HWID spoofer when EAC flagged your machine. Portal steps after checkout—for hardware-level bans only.',
    h1: 'Checkout — Warframe HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Warframe Ban Appeal Workspace',
    description:
      'Unlock ban appeal templates for Warframe cases. Payment opens the workspace—DE and EAC still decide the final outcome.',
    h1: 'Checkout — Warframe Ban Appeal & Case Templates',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Warframe Cloud DMA Onboarding',
    description:
      'Cloud DMA checkout is separate from combat tiers. Complete partner payment, then start the scan in your buyer portal.',
    h1: 'Checkout — Warframe Cloud DMA',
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