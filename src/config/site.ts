export const SITE_DOMAIN = 'buyr6cheats.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Square mark (JSON-LD, compact UI). Regenerate: npm run brand:icons */
export const SITE_LOGO = '/logo.svg';
/** Wide header/footer wordmark (transparent PNG). Regenerate: npm run brand:icons */
export const SITE_WORDMARK = '/brand/r6-wordmark.png';
/** Navbar + mobile drawer primary logo (full mark + lettering) */
export const SITE_MARK_IMAGE = SITE_WORDMARK;
/** Navbar pill icon (square mark from brand source). Regenerate: npm run brand:icons */
export const SITE_NAV_MARK = '/favicon-192.png';
/** Navbar hover wordmark — cropped R6 lettering from brand source */
export const SITE_NAV_WORDMARK = '/brand/r6-nav-wordmark.png';
/** Forum sidebar square mark */
export const FORUM_LOGO = SITE_NAV_MARK;
export const PRODUCT_BASE = '/products/r6-hacks/';
export const TITLE_PREFIX = "Tom Clancy’s Rainbow Six Siege Hacks";
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';