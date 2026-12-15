export const SITE_DOMAIN = 'buywarframecheats.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Square Lotus mark (favicon, JSON-LD, forum sidebar). Regenerate: npm run brand:icons */
export const SITE_LOGO = '/logo.svg';
/** Lotus mark for footer and non-nav brand placements */
export const SITE_WORDMARK = '/brand/warframe-wordmark.png';
/** Horizontal gun mark — navbar and mobile drawer only */
export const SITE_NAVBAR_LOGO = '/brand/nav-gun-logo.png';
/** @deprecated Use SITE_NAVBAR_LOGO in header nav */
export const SITE_MARK_IMAGE = SITE_NAVBAR_LOGO;
/** Square Lotus (favicon-192). Regenerate: npm run brand:icons */
export const SITE_NAV_MARK = '/favicon-192.png';
/** @deprecated Lotus wordmark; navbar uses SITE_NAVBAR_LOGO */
export const SITE_NAV_WORDMARK = '/brand/warframe-nav-wordmark.png';
/** Forum sidebar — Lotus favicon */
export const FORUM_LOGO = SITE_NAV_MARK;
export const PRODUCT_BASE = '/products/warframe-hacks/';
export const TITLE_PREFIX = 'Warframe Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';