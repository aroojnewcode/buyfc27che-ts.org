/**
 * @deprecated Source of truth: src/config/pageSeo.ts, pageSeoBlog.ts, pageSeoForum.ts
 *
 * To refresh meta after edits:
 *   node scripts/fix-meta-lengths.mjs
 *   node scripts/validate-page-seo.mjs
 *   node scripts/export-seo-inventory.mjs
 *
 * This script no longer overwrites SEO config from a stale META table.
 */
console.error(
  'regenerate-all-seo-meta.mjs is deprecated. Edit pageSeo*.ts directly, then run fix-meta-lengths.mjs and validate-page-seo.mjs.',
);
process.exit(1);