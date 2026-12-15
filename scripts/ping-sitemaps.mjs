/**
 * Ping search engines that the sitemap changed (Bing + legacy IndexNow batch).
 * GSC sitemap submit still requires browser or API OAuth — run guide in docs/SITEMAP-AND-VERIFICATION.md
 */
import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

const origin = (process.env.SITE_ORIGIN || 'https://buywarframecheats.net').replace(/\/$/, '');
const sitemap = `${origin}/sitemap-index.xml`;
const encoded = encodeURIComponent(sitemap);

const targets = [
  ['Google ping (legacy)', `https://www.google.com/ping?sitemap=${encoded}`],
  ['Bing ping', `https://www.bing.com/webmaster/ping.aspx?siteMap=${encoded}`],
];

let failed = 0;
for (const [label, url] of targets) {
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow' });
    console.log(`${label}: HTTP ${res.status} → ${sitemap}`);
    if (!res.ok) failed += 1;
  } catch (err) {
    failed += 1;
    console.warn(`${label}: ${err instanceof Error ? err.message : err}`);
  }
}

if (failed) {
  console.warn('ping-sitemaps: some pings failed (origin must be live).');
  process.exit(process.env.PING_SITEMAP_STRICT === '1' ? 1 : 0);
}
console.log('ping-sitemaps: done');