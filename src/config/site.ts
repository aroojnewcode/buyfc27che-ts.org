export const SITE_DOMAIN = 'buyfc27che-ts.org';
/** Bust browser favicon cache when regenerating brand icons (npm run brand:icons). */
export const SITE_ICON_VERSION = '20261220e';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Square mark (favicon, JSON-LD, forum sidebar). Regenerate: npm run brand:icons */
/** Square mark — favicons, JSON-LD, footer spots (not navbar; see SITE_NAVBAR_LOGO). */
export const SITE_LOGO = '/favicon-192.png';
/** FC wordmark for footer and non-nav brand placements */
export const SITE_WORDMARK = '/brand/fc27-wordmark.png';
/** Horizontal FC mark — navbar and mobile drawer only */
export const SITE_NAVBAR_LOGO = '/brand/nav-fc-logo.png';
/** @deprecated Use SITE_NAVBAR_LOGO in header nav */
export const SITE_MARK_IMAGE = SITE_NAVBAR_LOGO;
/** Square favicon (favicon-192). Regenerate: npm run brand:icons */
export const SITE_NAV_MARK = '/favicon-192.png';
/** @deprecated Nav wordmark; navbar uses SITE_NAVBAR_LOGO */
export const SITE_NAV_WORDMARK = '/brand/fc27-wordmark.png';
/** Forum sidebar — favicon */
export const FORUM_LOGO = SITE_NAV_MARK;
export const PRODUCT_BASE = '/products/fc27-cheats/';
export const TITLE_PREFIX = 'FC 27 Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';