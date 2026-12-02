# Audit issues — fixes applied (2026-12-02)

## Fixed in repo (no UI change)

| Issue | Fix |
|-------|-----|
| Hero Supabase 404/LCP risk | `npm run seo:media-check` — all 7 URLs HTTP 200 (automated) |
| Forum 43 URLs — no GSC workflow | `npm run seo:forum-gsc` → `docs/forum-indexable-gsc-tracker.csv` |
| Sitemap discovery (partial) | Google + Bing sitemap ping in `seo:ping-sitemap` |
| Backlinks / Organization | `sameAs` now includes `/brand/` + Discord (`src/config/seo.ts`) |
| Off-niche forum copy | Gadget ESP wording in `forum.ts` |
| Deploy checklist | `npm run seo:deploy-prep`; CF Build env documented in `wrangler.toml` |
| Live smoke from CI runner | Apex unreachable here — run `npm run seo:smoke` on your network after deploy |

## Your action (Cloudflare Build — you said vars are set there)

1. **Redeploy** so latest build runs `verify-build-integrations` (in `cf-build.mjs`) — confirms GSC/Bing meta + GA4 in `dist/`.
2. **GSC** → Verify property (if not green) → **Sitemaps** → add `https://buyr6cheats.net/sitemap-index.xml`.
3. **Bing WT** → Verify → submit same sitemap.
4. After deploy: `npm run seo:postdeploy` (smoke + ping + IndexNow).
5. **Forum**: In 90 days, fill impressions in `forum-indexable-gsc-tracker.csv`; noindex dead threads via `sourcePath` pattern or `noindex` on slug.

## Optional local verify (mirror CF vars)

```bash
npm run seo:init-env
# Paste same PUBLIC_* values into config/seo.local.env
npm run build:lean
npm run verify:integrations
```