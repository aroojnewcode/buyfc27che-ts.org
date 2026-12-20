/**
 * Unique titles/descriptions per route (EA Sports FC 27–focused, no duplicate SERP copy).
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
    title: 'Buy FC 27 Cheats 2026 | Ultimate Team & Rivals PC',
    description:
      'Lite and Pro FC 27 tools for UT and Rivals on PC. EA anti-cheat changes with patches—check /status before checkout. Ban risk always applies.',
    h1: HOME_HERO_H1,
  },
  '/products/fc27-cheats/': {
    title: 'Buy FC 27 Cheats 2026 | Lite vs Pro Prices',
    description:
      'Compare FC 27 Lite and Pro modules, utilities, and live status. Pick a tier and checkout when the build is green—portal access in minutes.',
    h1: PRODUCT_HUB_H1,
  },
  '/products/fc27-cheats/lite/': {
    title: 'FC 27 Lite Cheats 2026 | Ultimate Team ESP PC',
    description:
      'Buy FC 27 Lite: pitch reads, player markers, UT objective hints, and stream-safe overlay. Confirm status online before you checkout.',
    h1: 'Buy FC 27 Lite — Ultimate Team ESP & Pitch Overlays',
  },
  '/products/fc27-cheats/pro/': {
    title: 'FC 27 Pro Cheats 2026 | Finishing Assist PC',
    description:
      'Buy FC 27 Pro: everything in Lite plus soft finishing, shot timing, and match overlays tuned for Rivals and FUT Champions.',
    h1: 'Buy FC 27 Pro — Finishing Assist & Full Lite Stack',
  },
  '/products/fc27-cheats/hwid-spoofer/': {
    title: 'FC 27 HWID Spoofer | EA Anti-Cheat PC Fix',
    description:
      'Hardware ban on FC 27? Buy the HWID spoofer utility with portal steps for Windows 10/11—machine locks only, not account-only flags.',
    h1: 'Buy FC 27 HWID Spoofer — Fix EA Anti-Cheat Hardware Bans',
  },
  '/products/fc27-cheats/ugc/': {
    title: 'FC 27 Ban Appeal Tool | Case Templates',
    description:
      'Buy the ban appeal workspace for FC 27 cases—templates, exports, and notes. EA still decides outcomes; this speeds your filing.',
    h1: 'Buy FC 27 Ban Appeal Tool — UGC Templates & Tracking',
  },
  '/products/fc27-cheats/unlock-all/': {
    title: 'Buy FC 27 Kit Preview | Unlock All Utility',
    description:
      'Preview kits and stadium cosmetics on your client only. Opponents see real squads—checkout this utility separate from Lite and Pro.',
    h1: 'Buy FC 27 Kit Preview — Local Unlock All Cosmetics',
  },
  '/products/fc27-cheats/cloud-dma/': {
    title: 'EA Sports FC 27 Cloud DMA | Off-PC ESP Path',
    description:
      'Cloud DMA for EA Sports FC 27 sits outside Lite and Pro. Run the compatibility scan, then finish onboarding in the buyer portal on Windows.',
    h1: 'Buy FC 27 Cloud DMA — Remote Hardware Onboarding',
  },
  '/products/fc27-cheats/utilities/': {
    title: 'FC 27 Utilities | HWID, Appeals & Kits',
    description:
      'Shop FC 27 utilities—HWID spoofer, ban appeals, kit preview, Cloud DMA. Combat tiers checkout separately; compare needs here.',
    h1: 'Buy FC 27 Utilities — HWID, Appeals, Kits & DMA',
  },
  '/blog/': {
    title: 'FC 27 Cheat Guides 2026 | Setup & Tier Picks',
    description:
      'FC 27 buyer guides: loader setup, Lite vs Pro, patch-day status, ban risk, and Rivals tuning—short reads before you checkout.',
    h1: 'FC 27 Cheat Guides — Setup, Tiers & Ultimate Team Tips',
  },
  '/forum/': {
    title: 'FC 27 Cheats Forum | Ultimate Team Talk',
    description:
      'Player threads on FC 27 overlays, finishing settings, tier picks, and loader fixes after EA title updates—not official EA support.',
    h1: 'FC 27 Cheats Forum — Ultimate Team & Rivals Discussion',
  },
  '/reviews/': {
    title: 'FC 27 Cheat Reviews | Buyer Ratings 2026',
    description:
      'Real ratings for FC 27 Lite, Pro, and utilities. See how buyers handle WL, Rivals, and patch days before you pay.',
    h1: 'FC 27 Cheat Reviews — Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'FC 27 Cheats FAQ | Buy Safe on PC',
    description:
      'Ban risk, EA anti-cheat, Lite vs Pro, HWID tools, and portal access—answers before you buy FC 27 cheats here.',
    h1: 'FC 27 Cheats FAQ — Buying, Loader & EA Anti-Cheat',
  },
  '/terms/': {
    title: 'EA Sports FC 27 Cheat Terms | License & Refunds',
    description:
      'License, refunds, personal use, and ban-risk rules for EA Sports FC 27 purchases on buyfc27che-ts.org. Read before partner checkout.',
    h1: 'Terms of Sale — EA Sports FC 27 Cheat Licenses',
  },
  '/about/': {
    title: 'About buyfc27che-ts.org | FC 27 Cheat Store',
    description:
      'Who runs buyfc27che-ts.org, how we post FC 27 loader status after EA patches, and where buyers get setup help.',
    h1: 'About buyfc27che-ts.org — FC 27 Store & Live Status',
  },
  '/brand/': {
    title: 'Brand Kit | buyfc27che-ts.org Links & Logos',
    description:
      'Logos, canonical URLs, and anchor-text rules for partners citing buyfc27che-ts.org FC 27 cheats and status pages.',
    h1: 'Brand Kit — Link to buyfc27che-ts.org',
  },
  '/support/': {
    title: 'FC 27 Support | Loader & Checkout Help',
    description:
      'Open a ticket with order ID and Windows build. Loader, HWID, and checkout help for FC 27 buyers after you pay.',
    h1: 'FC 27 Support — Loader, Portal & Checkout Help',
  },
  '/status/': {
    title: 'FC 27 Cheat Status | Online Before You Buy',
    description:
      'Is FC 27 Lite, Pro, or utilities green after a title update? Check here before Ultimate Team, Rivals, or checkout.',
    h1: 'FC 27 Cheat Status — Lite, Pro & Utilities Online',
  },
  '/privacy/': {
    title: 'Privacy Policy | buyfc27che-ts.org',
    description:
      'How buyfc27che-ts.org uses cookies, analytics, support tickets, and checkout partner data—and what we never store here.',
    h1: 'Privacy Policy — Data on buyfc27che-ts.org',
  },
  '/404/': {
    title: 'Page Not Found | buyfc27che-ts.org',
    description:
      'This URL moved or never existed. Return home for FC 27 cheats, live ESP status, setup guides, or open a support ticket.',
    h1: 'Page Not Found — Back to EA Sports FC 27 Hacks',
  },
  '/go/fc27/': {
    title: 'Checkout FC 27 Cheats | Lite or Pro',
    description:
      'Secure checkout for FC 27 Lite and Pro. Payment unlocks the buyer portal, loader download, and setup guide on Windows.',
    h1: 'Checkout — FC 27 Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout EA Sports FC 27 Skin Preview Utility',
    description:
      'Pay for local EA Sports FC 27 skin preview tools. Cosmetics render on your client only—portal access opens after payment clears.',
    h1: 'Checkout — EA Sports FC 27 Skin Changer & Local Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout EA Sports FC 27 HWID Spoofer',
    description:
      'Buy the EA Sports FC 27 HWID spoofer when EAC flagged your machine. Portal steps after checkout—for hardware-level bans only.',
    h1: 'Checkout — EA Sports FC 27 HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout EA Sports FC 27 Ban Appeal Workspace',
    description:
      'Unlock ban appeal templates for EA Sports FC 27 cases. Payment opens the workspace—DE and EAC still decide the final outcome.',
    h1: 'Checkout — EA Sports FC 27 Ban Appeal & Case Templates',
  },
  '/go/cloud-dma/': {
    title: 'Checkout EA Sports FC 27 Cloud DMA Onboarding',
    description:
      'Cloud DMA checkout is separate from combat tiers. Complete partner payment, then start the scan in your buyer portal.',
    h1: 'Checkout — EA Sports FC 27 Cloud DMA',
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