# Complete technical SEO audit — buyr6cheats.net

**Date:** 2026-11-30  
**Scope:** 110 built HTML routes · 104 indexable URLs in XML sitemaps  
**Method:** `build:lean` + automated scripts + codebase review · Live origin not reachable from audit runner

---

## Executive summary

| Area | Score |
|------|--------|
| Technical SEO (crawl, HTTPS, canonicals, sitemap, robots) | Strong ✅ |
| Schema / structured data | Strong ✅ |
| On-page meta (title, description, H1) | Strong ✅ |
| Internal linking & redirects | Strong ✅ |
| Duplicate content (meta + body) | Strong ✅ |
| Search Console / analytics wiring | Not configured in build ❌ |
| Live production verification | Not verified this session ❌ |
| Off-site (backlinks, CWV field data) | Not measured — |

---

## Checklist (✅ = pass · ❌ = fail or action required)

### Crawlability & indexability

| Check | |
|-------|---|
| Unique HTTPS canonical on all 110 pages (`https://buyr6cheats.net/…/`) | ✅ |
| No `http://` canonicals | ✅ |
| No wrong-host canonicals | ✅ |
| `index, follow` on 104 commercial/content URLs | ✅ |
| `noindex` on `/404.html` and 5 `/go/*` checkout stubs | ✅ |
| `/go/*` excluded from XML sitemap + `Disallow` in robots.txt | ✅ |
| No mixed-content `http://` internal links in HTML | ✅ |
| Broken internal links (`seo:audit` + `seo-audit-dist`) | ✅ |
| HTML page count (110) vs sitemap URLs (104) — gap = intentional noindex | ✅ |
| RSS at `/rss.xml` (not in sitemap; discoverable via `<link rel="alternate">`) | ✅ |

### HTTPS, redirects, edge

| Check | |
|-------|---|
| HTTP → HTTPS 301 (worker) | ✅ |
| `www` → apex `buyr6cheats.net` 301 | ✅ |
| HSTS in `_headers` + worker | ✅ |
| Cloudflare `run_worker_first` (redirects before assets) | ✅ |
| 116 legacy path 301s (`PATH_REDIRECTS` / `_redirects`) | ✅ |
| Trailing slash policy (`always`) consistent with canonicals | ✅ |

### robots.txt & XML sitemaps

| Check | |
|-------|---|
| `robots.txt`: Allow `/`, Disallow `/go/`, `/404/` | ✅ |
| Sitemap directive points to HTTPS `sitemap-index.xml` | ✅ |
| Sitemap index: pages + blog + forum child sitemaps | ✅ |
| All sitemap `<loc>` use HTTPS apex only | ✅ |
| No `/go/*` in sitemap | ✅ |
| Sitemap ↔ built HTML parity (no orphans) | ✅ |

### Meta tags & on-page SEO

| Check | |
|-------|---|
| Unique `<title>` per route (≤60 chars) | ✅ |
| Unique `<meta name="description">` (≤150 chars) | ✅ |
| H1 present on all 110 configured routes | ✅ |
| Open Graph + Twitter cards (`BaseLayout`) | ✅ |
| `hreflang` en-US + x-default (single-locale site) | ✅ |
| Meta keywords aligned with product (misleading terms pruned 2026-11-30) | ✅ |
| Competitor terms on-page only where product-accurate (see keyword-gap-report) | ✅ (with notes below) |

### Schema (JSON-LD)

| Check | |
|-------|---|
| JSON-LD on 109/109 indexable pages (404 excluded) | ✅ |
| Organization + WebSite on home | ✅ |
| WebPage on core landings | ✅ |
| Article on blog posts | ✅ |
| DiscussionForumPosting on forum threads | ✅ |
| Product + price validation (`seo-schema-prices`) for 6 product slugs | ✅ |
| FAQPage where FAQ blocks exist | ✅ |
| BreadcrumbList on key templates | ✅ |

### Content quality & duplicates

| Check | |
|-------|---|
| Duplicate title/description guard (`seo:meta`) | ✅ |
| Body near-duplicates blog/forum (Jaccard ≥0.55) | ✅ none flagged |
| Forum↔blog title token overlap (8 pairs) — monitor in GSC | ⚠️ watch |
| Checkout partner + Discord URLs return HTTP 200 | ✅ |

### Competitor / keyword coverage (vs procheat, buyr6cheat, cheatsforr6, etc.)

| Check | |
|-------|---|
| Buy / trust cluster (buy, private, undetected, compare, best 2026) | ✅ meta + pillars |
| ESP cluster (player, agent, spike, radar, fog-of-war education) | ✅ |
| Pro combat cluster (aimbot, soft aim, triggerbot, recoil) | ✅ |
| HWID / VAN 152 / ban risk | ✅ support + FAQ + blogs |
| Status / patch-day cluster | ✅ `/status/` + blogs |
| Features competitors push but product does not offer (footstep/money ESP, colorbot, bhop, HVCI in **meta**) | ✅ removed from route focus |
| Lifetime/monthly pricing keywords without clear checkout copy | ✅ removed from hub/compare meta |
| Rankings / backlinks / SERP position | ❌ off-site — not a code fix |

### Analytics & webmaster tools

| Check | |
|-------|---|
| `PUBLIC_GOOGLE_SITE_VERIFICATION` in production HTML | ❌ set CF Build var |
| `PUBLIC_BING_SITE_VERIFICATION` in production HTML | ❌ set CF Build var |
| GA4 (`PUBLIC_GA_MEASUREMENT_ID`) loads | ❌ set CF Build var |
| GSC sitemap submitted | ❌ after verification |
| Bing sitemap submitted | ❌ after verification |
| IndexNow key file in repo | ✅ |
| IndexNow / postdeploy ping live | ❌ verify after deploy |

### Production smoke (live URL)

| Check | |
|-------|---|
| Homepage HTTP 200 + canonical | ❌ runner DNS/fetch failed |
| IndexNow key HTTPS 200 | ❌ same |
| Live `robots.txt` / `sitemap-index.xml` | ❌ not fetched live |

### Performance & UX (no design changes)

| Check | |
|-------|---|
| Core Web Vitals (CrUX / PageSpeed) measured in CI | ❌ not instrumented |
| Image pruning on build | ✅ |
| HTML compress | ✅ |

---

## Fixes applied (technical only — no UI/design changes)

1. Misleading `<meta name="keywords">` route focus: removed colorbot, lifetime/monthly, bhop, footstep/money ESP, HVCI from routes where the product/copy does not support them (`seoKeywords.ts`).
2. Prior session: `/setup/` internal link → `/blog/use-codes/`; dist link audit excludes static assets and 301 sources.

---

## Recommended actions (your side)

1. `npm run build:lean && npm run deploy`
2. Set Cloudflare Build: `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`, `PUBLIC_GA_MEASUREMENT_ID`
3. `npm run seo:smoke` + `npm run seo:postdeploy` from your network
4. Submit `https://buyr6cheats.net/sitemap-index.xml` in GSC and Bing
5. Use GSC Performance to decide whether to rewrite the 8 forum↔blog overlap pairs

---

## Audit commands (repeat anytime)

```bash
npm run build:lean
npm run seo:meta
npm run seo:audit
node scripts/seo-audit-dist.mjs
npm run seo:edge
npm run seo:links
npm run seo:cannibalization
npm run seo:body-similarity
npm run seo:smoke
```

Detailed engineering log: `docs/seo-engineering-audit-2026-11-30.md`  
Keyword vs competitors: `docs/keyword-gap-report.md`