/**
 * Fail if any public content page is accidentally noindex or blocked from crawl.
 * Run after: npm run build:lean
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

const root = process.cwd();
const canonicalOrigin = (process.env.SITE_ORIGIN || 'https://buyfc27che-ts.org').replace(/\/$/, '');
const canonicalPrefix = `${canonicalOrigin}/`;
const dist = path.join(root, 'dist');
const robotsPath = path.join(dist, 'robots.txt');
const sitemapIndex = path.join(dist, 'sitemap-index.xml');

const NOINDEX_OK = new Set([
  '404.html',
  'go/fc27/index.html',
  'go/skin-changer/index.html',
  'go/hwid-spoofer/index.html',
  'go/ugc/index.html',
  'go/cloud-dma/index.html',
]);

/** Forum threads that mirror a blog pillar (noindex + canonical to blog). */
const forumMirrorCanonical = new Map();
const forumSrc = fs.readFileSync(path.join(root, 'src', 'data', 'forum.ts'), 'utf8');
for (const block of forumSrc.split(/slug:\s*['"]/g).slice(1)) {
  const slug = block.match(/^([\w-]+)['"]/)?.[1];
  const sourcePath = block.match(/sourcePath:\s*['"](\/blog\/[^'"]+)['"]/)?.[1];
  if (slug && sourcePath) {
    NOINDEX_OK.add(`forum/${slug}/index.html`);
    forumMirrorCanonical.set(`forum/${slug}/index.html`, sourcePath);
  }
}

function walkHtml(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkHtml(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const failures = [];

if (!fs.existsSync(robotsPath)) {
  failures.push('dist/robots.txt missing');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!/^\s*Allow:\s*\//m.test(robots)) failures.push('robots.txt missing Allow: /');
  const defaultAgent = robots.match(/User-agent:\s*\*[\s\S]*?(?=User-agent:|$)/i)?.[0] ?? '';
  if (/Disallow:\s*\/\s*$/m.test(defaultAgent) || /Disallow:\s*\/\s*\n/m.test(defaultAgent)) {
    failures.push('robots.txt disallows entire site for User-agent: * (Disallow: /)');
  }
  if (!robots.includes('sitemap-index.xml')) failures.push('robots.txt missing sitemap-index.xml');
}

const htmlFiles = walkHtml(dist);
let indexable = 0;
for (const file of htmlFiles) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (forumMirrorCanonical.has(rel)) {
    const html = fs.readFileSync(file, 'utf8');
    const want = forumMirrorCanonical.get(rel).replace(/\/$/, '');
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
    if (!canon || !canon.replace(/\/$/, '').endsWith(want)) {
      failures.push(`forum mirror canonical expected blog ${want}: ${rel}`);
    }
    if (!/name="robots" content="noindex/i.test(html)) {
      failures.push(`forum mirror missing noindex: ${rel}`);
    }
    continue;
  }
  if (NOINDEX_OK.has(rel)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (/name="robots" content="noindex/i.test(html)) {
    failures.push(`unexpected noindex: ${rel}`);
    continue;
  }
  if (!/name="robots" content="index,\s*follow/i.test(html)) {
    failures.push(`missing index,follow robots meta: ${rel}`);
    continue;
  }
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  if (!canon?.startsWith(canonicalPrefix)) {
    failures.push(`canonical not https apex: ${rel}`);
  }
  indexable += 1;
}

if (!fs.existsSync(sitemapIndex)) {
  failures.push('dist/sitemap-index.xml missing');
} else {
  const locs = fs.readFileSync(sitemapIndex, 'utf8').match(/<loc>[^<]+<\/loc>/g) ?? [];
  const childMaps = locs.length;
  if (childMaps < 1) failures.push('sitemap-index.xml has no child sitemaps');
}

const report = {
  indexableHtmlPages: indexable,
  noindexAllowed: NOINDEX_OK.size,
  failures,
};

if (failures.length) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}

console.log('verify-indexability: OK');
console.log(JSON.stringify(report));