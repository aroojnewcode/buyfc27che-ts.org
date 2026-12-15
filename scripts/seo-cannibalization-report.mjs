/**
 * Token overlap between indexable forum threads and blog posts (maintainer report).
 * Guide mirrors (sourcePath + noindex) are excluded from the forum side.
 * Run after: npm run seo:inventory
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csv = path.join(ROOT, 'docs', 'seo-inventory.csv');
const forumSrc = path.join(ROOT, 'src', 'data', 'forum.ts');

const STOP = new Set([
  'r6',
  'forum',
  'guide',
  '2026',
  'escape',
  'from',
  'hack',
  'hacks',
  'cheat',
  'cheats',
  'online',
  'match',
  'matches',
  'game',
  'loader',
  'patch',
  'player',
  'overlay',
  'your',
  'what',
  'when',
  'after',
  'before',
  'with',
  'that',
  'this',
  'they',
  'them',
  'have',
  'does',
  'work',
  'best',
  'tips',
  'help',
  'need',
  'into',
  'only',
  'just',
  'more',
  'than',
  'like',
  'make',
  'should',
  'will',
  'first',
  'time',
  'windows',
  'EAC',
  'buywarframecheats',
  'net',
  'status',
  'live',
  'setup',
  'guide',
  'about',
  'which',
  'where',
  'there',
  'their',
  'been',
  'some',
  'most',
  'other',
  'also',
  'still',
  'shop',
  'community',
  'thread',
  'discussion',
]);

function loadForumMirrors() {
  const src = fs.readFileSync(forumSrc, 'utf8');
  const mirrors = new Set();
  for (const block of src.split(/slug:\s*['"]/g).slice(1)) {
    const slug = block.match(/^([\w-]+)['"]/)?.[1];
    if (slug && /sourcePath:\s*['"]/.test(block)) {
      mirrors.add(`/forum/${slug}/`);
    }
  }
  return mirrors;
}

function tokens(title) {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !STOP.has(w)),
  );
}

function parseCsvLine(line) {
  const cols = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') inQ = false;
      else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') {
      cols.push(cur);
      cur = '';
    } else cur += c;
  }
  cols.push(cur);
  return cols;
}

if (!fs.existsSync(csv)) {
  console.error('Missing docs/seo-inventory.csv — run: npm run seo:inventory');
  process.exit(1);
}

const forumMirrors = loadForumMirrors();

const lines = fs.readFileSync(csv, 'utf8').trim().split('\n').slice(1);
const blog = [];
const forum = [];
for (const line of lines) {
  const [route, source, title] = parseCsvLine(line);
  if (source === 'blog' && route !== '/blog/') blog.push({ route, title, tok: tokens(title) });
  if (source === 'forum' && route !== '/forum/' && !forumMirrors.has(route)) {
    forum.push({ route, title, tok: tokens(title) });
  }
}

const MIN_SHARED = 3;
const hits = [];
for (const f of forum) {
  for (const b of blog) {
    const shared = [...f.tok].filter((t) => b.tok.has(t));
    if (shared.length >= MIN_SHARED) {
      hits.push({ forum: f.route, blog: b.route, shared: shared.slice(0, 6).join(', '), n: shared.length });
    }
  }
}

hits.sort((a, b) => b.n - a.n);
const reportPath = path.join(ROOT, 'docs', 'forum-blog-cannibalization.md');
const body = [
  '# Indexable forum ↔ blog title overlap',
  '',
  `Generated from \`seo-inventory.csv\`. Excludes **${forumMirrors.size}** guide mirrors (noindex + canonical to blog).`,
  '',
  `Pairs with ≥${MIN_SHARED} shared non-stop tokens: **${hits.length}**`,
  '',
  '| Forum | Blog | Shared tokens |',
  '| --- | --- | --- |',
  ...hits.slice(0, 40).map((row) => `| ${row.forum} | ${row.blog} | ${row.shared} |`),
  '',
];
if (hits.length > 40) body.push(`_…and ${hits.length - 40} more pairs._`, '');
fs.writeFileSync(reportPath, body.join('\n'));

console.log(`Indexable forum/blog title overlap (≥${MIN_SHARED} tokens, excl. mirrors): ${hits.length}`);
console.log(`Wrote ${reportPath}`);
for (const row of hits.slice(0, 20)) {
  console.log(`  ${row.forum} ↔ ${row.blog} [${row.shared}]`);
}
if (hits.length > 20) console.log(`  … and ${hits.length - 20} more`);