/**
 * Pre-deploy smoke: robots, sitemap, llms.txt, canonical on home (no live DNS).
 * Run after: npm run build:lean
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const failures = [];

function mustExist(rel) {
  const p = path.join(dist, rel);
  if (!fs.existsSync(p)) failures.push(`missing dist/${rel}`);
  return p;
}

if (!fs.existsSync(dist)) {
  console.error('smoke-dist: run npm run build:lean first');
  process.exit(1);
}

const robotsPath = mustExist('robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes('sitemap-index.xml')) failures.push('robots.txt missing sitemap-index.xml');
  const defaultBlock = robots.match(/User-agent:\s*\*[\s\S]*?(?=User-agent:|$)/i)?.[0] ?? '';
  if (/Disallow:\s*\/\s*$/m.test(defaultBlock)) {
    failures.push('robots.txt Disallow: / for User-agent: *');
  }
}

const sitemapPath = mustExist('sitemap-index.xml');
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  if (!xml.includes('https://buywarframecheats.net/sitemap-')) {
    failures.push('sitemap-index.xml missing HTTPS child sitemaps');
  }
}

const llmsPath = mustExist('llms.txt');
if (fs.existsSync(llmsPath)) {
  const llms = fs.readFileSync(llmsPath, 'utf8');
  if (!llms.includes('/status/') || !llms.includes('ban-risk-official')) {
    failures.push('llms.txt missing status/ban-risk canonical URLs');
  }
}

const home = path.join(dist, 'index.html');
if (fs.existsSync(home)) {
  const html = fs.readFileSync(home, 'utf8');
  if (!html.includes('rel="canonical" href="https://buywarframecheats.net/"')) {
    failures.push('home canonical missing https://buywarframecheats.net/');
  }
  if (!html.includes('name="robots" content="index, follow')) {
    failures.push('home missing index,follow robots');
  }
}

if (failures.length) {
  console.error('smoke-dist: FAILED');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log('smoke-dist: OK (dist/ robots, sitemap, llms.txt, home canonical)');