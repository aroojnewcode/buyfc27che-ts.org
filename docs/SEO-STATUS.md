# SEO status — buywarframecheats.net

Last automated check: run locally after deploy.

## Commands (all should pass before launch)

```bash
npm run build:lean
npm run seo:meta
npm run seo:audit
npm run seo:cannibalization
npm run seo:body-similarity
npm run seo:inventory
```

## Live checklist (P0)

1. Cloudflare Build: `SITE_ORIGIN` and `SITEMAP_ORIGIN` = `https://buywarframecheats.net`
2. Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION`, redeploy
3. Submit `https://buywarframecheats.net/sitemap-index.xml` in GSC and Bing
4. Optional: `PUBLIC_GA_MEASUREMENT_ID` for GA4
5. `npm run seo:smoke:apex` and `npm run seo:postdeploy` against production

## Copy hygiene

Run after bulk edits:

```bash
node scripts/warframe-seo-copy-pass.mjs
```

See also [search-console.md](./search-console.md) and [keyword-p1-tracker.md](./keyword-p1-tracker.md).