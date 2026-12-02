# SEO engineering audit — 2026-11-30

Pre-deploy pipeline re-run after copy and link fixes. Production smoke could not reach `buyr6cheats.net` from this runner (DNS/fetch failures); live checklist is pending deploy + network.

## Script pass/fail

| Script | Result | Notes |
|--------|--------|-------|
| `npm run build:lean` | **PASS** | 110 HTML pages; sitemap finalize **104** URLs (17 pages, 25 blog, 62 forum) |
| `npm run seo:meta` | **PASS** | 110 routes; unique title/description; lengths within limits |
| `npm run seo:audit` | **PASS** | 110 canonical HTTPS `buyr6cheats.net`; `brokenInternal: []`; sitemap parity OK |
| `node scripts/seo-audit-dist.mjs` | **PASS** | `brokenInternalHrefs: []` (after static/redirect exclusions) |
| `npm run seo:edge` | **PASS** | HTTP→HTTPS, www→apex, HSTS, `run_worker_first` |
| `npm run seo:links` | **PASS** | 6/6 checkout + Discord URLs HTTP 200 |
| `npm run seo:cannibalization` | **PASS** | 8 forum↔blog title-overlap pairs (informational; no auto noindex) |
| `npm run seo:body-similarity` | **PASS** | 85 blog/forum bodies; **0** high-Jaccard pairs; see `docs/duplicate-content-report.md` |
| `npm run seo:smoke` | **FAIL** | Home/IndexNow/redirect checks: `fetch failed` (origin unreachable from runner) |
| `npm run seo:postdeploy` | **FAIL** | Same network block as smoke |
| `npm run deploy` | **SKIPPED** | Not authorized in this session; run locally: `npm run build:lean && npm run deploy` |

Raw combined audit log: `docs/audit-seo-audit-json.txt` (includes pre-fix dist summary; re-run `seo:audit` after deploy for fresh JSON).

## Technical findings fixed

1. **Internal link** — Replaced dead `/setup/` context link with `/blog/use-codes/` in `src/config/seoContextLinks.ts` (edge still 301s `/setup/` → use-codes).
2. **Dist audit false positives** — `scripts/seo-audit-dist.mjs` now skips `PATH_REDIRECTS`, `/_astro/*`, favicons, manifest, and sitemap XML hrefs.

## Sitemap / robots (local `dist/`)

- `sitemap-index.xml`: HTTPS host only; **104** locs; no `/go/*`.
- `robots.txt`: Allow `/`, Disallow `/go/`, `/404/`; Sitemap `https://buyr6cheats.net/sitemap-index.xml`.
- **Indexable HTML:** 104; **noindex:** 404 + 5 `/go/*` stubs.

## Duplicate content

- **Meta:** guarded by `seo:meta`.
- **Body:** new `scripts/seo-body-similarity.mjs` + `npm run seo:body-similarity` → no severe near-duplicates at Jaccard ≥ 0.55.
- **Cannibalization:** 8 title-token overlaps (e.g. `/forum/security-init/` ↔ `/blog/security-error/`). Differentiate copy or consolidate internal links to pillars as impressions warrant.

## On-page / keyword pass (product-accurate only)

| File | Change |
|------|--------|
| `src/i18n/en.ts` | Home hero: external loader, live status, Unrated/Competitive framing |
| `src/pages/products/r6-hacks/index.astro` | Compare tiers, external vs internal link to `/blog/external/` |
| `src/data/products.ts` | Lite overview: readable ESP, ranked/Unrated queues |
| `src/data/r6CheatVsLegit.ts` | External loader footnote; status/updates log |
| `src/pages/status.astro` | Live updates log wording; BattlEye patch note |

**Intentionally not added:** footstep/money ESP, HVCI, colorbot, lifetime/monthly pricing claims (not verified in product data).

## Production checklist (after deploy)

1. `npm run build:lean && npm run deploy`
2. `npm run seo:smoke` and `npm run seo:postdeploy` from a network that resolves `buyr6cheats.net`
3. Manual GET: `https://buyr6cheats.net/robots.txt`, `https://buyr6cheats.net/sitemap-index.xml`
4. Sample 5–10 sitemap URLs: HTTP 200, canonical matches URL, `robots` index,follow
5. Cloudflare Build env (see `docs/SEO-DEPLOY.md`):
   - `PUBLIC_GOOGLE_SITE_VERIFICATION` → GSC HTML tag
   - `PUBLIC_BING_SITE_VERIFICATION` → Bing `msvalidate.01`
   - `PUBLIC_GA_MEASUREMENT_ID` → GA4
6. Submit sitemap in GSC/Bing: `https://buyr6cheats.net/sitemap-index.xml`
7. Optional: `npm run seo:p0` when verification env is set

## Integrations (local build)

- GSC / Bing / GA4 verification tags **not** in HTML until Build vars or `config/seo.local.env` is set.
- IndexNow key file present in `public/`; HTTP 200 on live origin required post-deploy.