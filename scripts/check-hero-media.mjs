/**
 * HEAD-check Supabase hero carousel URLs (404 / LCP risk).
 * Run: npm run seo:media-check
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const mediaTs = path.join(root, 'src', 'config', 'media.ts');
const src = fs.readFileSync(mediaTs, 'utf8');
const urls = [...src.matchAll(/https:\/\/[^'"]+\.webp/g)].map((m) => m[0]);

let failed = 0;
for (const url of urls) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal });
    clearTimeout(t);
  console.log(res.ok ? `OK  ${res.status} ${url}` : `FAIL ${res.status} ${url}`);
    if (!res.ok) failed += 1;
  } catch (err) {
    clearTimeout(t);
    failed += 1;
    console.log(`FAIL ${url} — ${err instanceof Error ? err.message : err}`);
  }
}

if (failed) {
  console.error(`seo:media-check: ${failed}/${urls.length} URL(s) failed`);
  process.exit(1);
}
console.log(`seo:media-check: all ${urls.length} hero/media URL(s) OK`);