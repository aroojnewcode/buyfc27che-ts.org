/**
 * Export indexable forum URLs for GSC — noindex candidates after 90d with 0 impressions.
 * Run: npm run seo:forum-gsc
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const forumSrc = fs.readFileSync(path.join(root, 'src', 'data', 'forum.ts'), 'utf8');
const outPath = path.join(root, 'docs', 'forum-indexable-gsc-tracker.csv');

const mirrors = new Set();
const allSlugs = [];
for (const block of forumSrc.split(/slug:\s*['"]/g).slice(1)) {
  const slug = block.match(/^([\w-]+)['"]/)?.[1];
  if (!slug) continue;
  allSlugs.push(slug);
  const sourcePath = block.match(/sourcePath:\s*['"](\/blog\/[^'"]+)['"]/)?.[1];
  if (sourcePath) mirrors.add(slug);
}

const indexable = allSlugs.filter((s) => !mirrors.has(s));
const rows = [
  'path,slug,gsc_impressions_90d,gsc_clicks_90d,action_after_review',
  ...indexable.map((slug) => {
    const p = `https://buywarframecheats.net/forum/${slug}/`;
    return `${p},${slug},,,keep_indexable`;
  }),
];

fs.writeFileSync(outPath, rows.join('\n') + '\n', 'utf8');
console.log(
  `Wrote ${indexable.length} indexable forum URLs (+ ${mirrors.size} mirrors excluded) → ${outPath}`,
);