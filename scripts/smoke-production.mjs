/**
 * Post-deploy smoke: fetch live HTML/assets from SMOKE_ORIGIN (Workers or custom domain).
 * Canonical/sitemap/robots content is always validated against CANONICAL_ORIGIN (buywarframecheats.net).
 *
 * Env:
 *   SMOKE_ORIGIN — where to HTTP-fetch (default: Workers preview URL below)
 *   CANONICAL_ORIGIN / SITE_ORIGIN — expected apex in HTML & sitemap (default: buywarframecheats.net)
 *   SMOKE_DOMAIN_CHECKS=1 — run http/www redirect checks against buywarframecheats.net (needs live DNS)
 */
import { loadDotEnv } from './load-dotenv.mjs';
import { resolveIndexNowKey } from './resolve-indexnow-key.mjs';

loadDotEnv();

const apexMode = process.argv.includes('--apex');

const DEFAULT_WORKERS_ORIGIN = 'https://buywarframecheats-net.rijaroziroti.workers.dev';
const canonicalOrigin = (
  process.env.CANONICAL_ORIGIN ||
  process.env.SITE_ORIGIN ||
  'https://buywarframecheats.net'
).replace(/\/$/, '');
const smokeOrigin = (
  apexMode ? canonicalOrigin : process.env.SMOKE_ORIGIN || DEFAULT_WORKERS_ORIGIN
).replace(/\/$/, '');
const key = resolveIndexNowKey();
const sameHostAsCanonical = smokeOrigin === canonicalOrigin;
const runDomainChecks =
  apexMode ||
  process.env.SMOKE_DOMAIN_CHECKS === '1' ||
  (sameHostAsCanonical && process.env.SMOKE_DOMAIN_CHECKS !== '0');

const failures = [];
const skipped = [];

async function headOrGet(url, method = 'GET') {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, { method, redirect: 'manual', signal: controller.signal });
    clearTimeout(timeout);
    return res;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

try {
  const home = await headOrGet(`${smokeOrigin}/`);
  if (home.status !== 200) {
    failures.push(`Home ${smokeOrigin}/ returned HTTP ${home.status}`);
  } else {
    const html = await home.text();
    const expectedCanon = `${canonicalOrigin}/`;
    if (!html.includes(`rel="canonical" href="${expectedCanon}"`)) {
      failures.push(`Home canonical missing or wrong (expected ${expectedCanon}, fetched ${smokeOrigin}/)`);
    }
  }
} catch (err) {
  failures.push(`Home unreachable at ${smokeOrigin}/: ${err instanceof Error ? err.message : err}`);
}

if (key) {
  try {
    const keyRes = await headOrGet(`${smokeOrigin}/${key}.txt`);
    if (keyRes.status !== 200) {
      failures.push(`IndexNow key file HTTP ${keyRes.status}`);
    } else {
      const body = (await keyRes.text()).trim();
      if (body !== key) failures.push('IndexNow key file body mismatch');
    }
  } catch (err) {
    failures.push(`IndexNow key URL unreachable: ${err instanceof Error ? err.message : err}`);
  }
}

for (const [label, path, expect200] of [
  ['robots.txt', '/robots.txt', true],
  ['sitemap-index.xml', '/sitemap-index.xml', true],
  ['llms.txt', '/llms.txt', true],
]) {
  try {
    const res = await headOrGet(`${smokeOrigin}${path}`);
    if (expect200 && res.status !== 200) {
      failures.push(`${label}: HTTP ${res.status}`);
    } else if (label === 'robots.txt') {
      const body = await res.text();
      if (!body.includes('sitemap-index.xml')) {
        failures.push('robots.txt missing sitemap-index.xml reference');
      }
      const defaultAgent = body.match(/User-agent:\s*\*[\s\S]*?(?=User-agent:|$)/i)?.[0] ?? '';
      if (/Disallow:\s*\/\s*$/m.test(defaultAgent) || /Disallow:\s*\/\s*\n/m.test(defaultAgent)) {
        failures.push('robots.txt Disallow: / on User-agent: *');
      }
      const sitemapLine = body.match(/^\s*Sitemap:\s*(.+)$/im)?.[1]?.trim();
      if (sitemapLine && !sitemapLine.startsWith(`${canonicalOrigin}/`)) {
        failures.push(`robots.txt Sitemap URL should use canonical host (got ${sitemapLine})`);
      }
    } else if (label === 'sitemap-index.xml') {
      const body = await res.text();
      if (!body.includes(`${canonicalOrigin}/sitemap-`)) {
        failures.push(`sitemap-index.xml missing child sitemap HTTPS locs for ${canonicalOrigin}`);
      }
    }
  } catch (err) {
    failures.push(`${label}: ${err instanceof Error ? err.message : err}`);
  }
}

if (runDomainChecks) {
  for (const [label, url] of [
    ['HTTP apex redirect', `http://buywarframecheats.net/`],
    ['HTTPS www redirect', `https://www.buywarframecheats.net/`],
  ]) {
    try {
      const res = await headOrGet(url, 'HEAD');
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location') || '';
        if (!loc.startsWith(canonicalOrigin)) {
          failures.push(`${label}: redirect ${res.status} → ${loc} (expected ${canonicalOrigin}/)`);
        }
      } else if (label === 'HTTPS www redirect' && res.status === 200) {
        failures.push(`${label}: expected 301 to apex, got 200`);
      } else if (res.status === 200 && label === 'HTTP apex redirect') {
        failures.push(`${label}: expected 301 to HTTPS apex, got 200`);
      }
    } catch (err) {
      failures.push(`${label}: ${err instanceof Error ? err.message : err}`);
    }
  }
} else {
  skipped.push(
    'Custom-domain redirects (http://buywarframecheats.net/, https://www.buywarframecheats.net/) — run after DNS attaches apex; use: npm run seo:smoke:apex',
  );
}

if (failures.length) {
  console.error('smoke-production: FAILED');
  console.error(`  fetch: ${smokeOrigin}`);
  console.error(`  canonical expected: ${canonicalOrigin}`);
  for (const f of failures) console.error('  -', f);
  if (skipped.length) {
    console.error('  skipped (not failures):');
    for (const s of skipped) console.error('    ~', s);
  }
  process.exit(1);
}

console.log(`smoke-production: OK`);
console.log(`  fetch: ${smokeOrigin}`);
console.log(`  canonical: ${canonicalOrigin}`);
if (skipped.length) {
  console.log('  deferred until custom domain:');
  for (const s of skipped) console.log('    -', s);
}