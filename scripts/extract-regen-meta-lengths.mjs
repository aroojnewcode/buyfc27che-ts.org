/**
 * List SEO title/description length violations from pageSeo*.ts (no side effects).
 */
import { loadAllPageSeoMap } from './parse-page-seo.mjs';

const bad = [];
for (const [route, e] of loadAllPageSeoMap()) {
  if (e.title.length > 60) bad.push({ route, kind: 'title', len: e.title.length, val: e.title });
  if (e.description.length > 150) bad.push({ route, kind: 'desc', len: e.description.length, val: e.description });
}
bad.sort((a, b) => b.len - a.len);
for (const x of bad) console.log(`${x.kind} ${x.len} ${x.route}\n  ${x.val}\n`);
console.log(`Total: ${bad.length}`);