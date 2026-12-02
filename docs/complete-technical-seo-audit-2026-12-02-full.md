# Complete technical SEO audit — buyr6cheats.net

**Date:** 2026-12-02  
**Scope:** 109 built HTML routes · 84 indexable URLs in XML sitemaps · local `dist/` after `npm run build:lean`  
**Method:** Automated repo scripts + configuration review (no UI/design changes)  
**Auditor stance:** Senior technical SEO — crawl budget, index hygiene, schema, E-E-A-T signals for YMYL-adjacent niche content.

---

## Executive scorecard

| Area | Grade | Notes |
|------|-------|------|
| Crawlability & HTTPS edge | **A** | Apex canonicals, HSTS, www→apex, 118 legacy 301s |
| Indexability & robots | **A** | Intentional noindex on `/go/*`, mirrors, 404 |
| XML sitemaps | **A** | 84 URLs, HTTPS only, mirrors excluded |
| Canonical & hreflang | **A** | 109/109 HTTPS self-canonical; en-US + x-default |
| Meta titles/descriptions | **A** | Unique; ≤60 / ≤150; 109 routes validated |
| JSON-LD | **A** | 108/108 indexable pages; 0 validator errors |
| Internal links | **A** | 0 broken hrefs in `dist/` |
| Duplicate content (technical) | **A** | 0 body pairs ≥0.55 Jaccard; 0 forum/blog title collisions (indexable) |
| External links | **A** | 6/6 checkout + Discord HTTP 200 |
| `robots.txt` / `llms.txt` | **A** | Sitemap declared; `/go/` blocked; AI policy documented |
| On-page keyword map | **B+** | Strong route focus; meta keywords low Google weight |
| Analytics & GSC | **C (deploy)** | Verification + GA4 env vars not set locally |
| Live production smoke | **Pending** | Run `npm run seo:smoke` after deploy |
| Competitor SERP gap | **B** | Core terms covered; long-tail gadget phrases expanding |

---

## 1. Crawlability & HTTPS

| Check | Status |
|-------|--------|
| `robots.txt` allows `/` for `*` and Googlebot | PASS |
| `Disallow: /go/`, `/404/` | PASS |
| Sitemap: `https://buyr6cheats.net/sitemap-index.xml` | PASS |
| HTTP→HTTPS 301 (worker + `_headers`) | PASS |
| www→apex 301 | PASS |
| HSTS present | PASS |
| Trailing slash policy (`always`) matches canonicals | PASS |
| Mixed-content internal links | **0** |
| IndexNow key file in `public/` | PASS |

**Issues:** None (code). **Action:** After deploy, fetch live `robots.txt` via `npm run seo:smoke`.

---

## 2. XML sitemap

| Check | Status |
|-------|--------|
| Sitemap index (pages + blog + forum children) | PASS |
| **84** indexable URLs | PASS (matches indexable HTML count) |
| No `/go/*` in sitemap | PASS |
| Forum threads with `sourcePath` (blog mirrors) **excluded** | PASS (19 threads) |
| `lastmod` on home/status/blog/forum | PASS |
| Priorities: home 1.0, products 0.8, status 0.88 daily | PASS |

**Not an issue:** 19 forum URLs **built** but **not in sitemap** — intentional noindex guide mirrors (`builtNotInSitemap` in `seo:audit`).

---

## 3. Canonicals & indexability

| Check | Status |
|-------|--------|
| Unique HTTPS canonical on **109/109** pages | PASS |
| `index, follow` on **84** commercial/content pages | PASS |
| `noindex` on 404, 5× `/go/*`, 19 forum mirrors | PASS |
| Forum mirrors use `canonicalPath` → blog pillar | PASS |
| `verify-indexability.mjs` | PASS (0 failures) |

---

## 4. Meta & on-page SEO

| Check | Status |
|-------|--------|
| Unique title per route | PASS |
| Unique meta description | PASS |
| H1 on all configured routes | PASS |
| Open Graph + Twitter cards (`BaseLayout.astro`) | PASS |
| Route keyword focus (`seoKeywords.ts`) + 12-term meta cap | PASS |
| User trending keyword batch merged | PASS |

**Issues fixed this audit (copy accuracy, not UI):**

- Removed leftover **container / extract / loot** phrasing in FAQ, hub compare, i18n support copy, comparison table, one blog paragraph — aligns with R6 gadget ESP positioning and avoids misleading queries.

**Minor notes (not blockers):**

- Google largely **ignores** `<meta name="keywords">`; value is internal focus + Bing ancillary signals.
- Some forum threads still use colloquial “loot” in **user-generated-style** replies (`forum.ts`) — acceptable for authenticity; watch for E-E-A-T if over-optimized.

---

## 5. JSON-LD (schema)

| Type | Count (indexable dist) |
|------|------------------------|
| BreadcrumbList | 107 |
| DiscussionForumPosting | 61 |
| BlogPosting | 23 |
| WebPage | 15 |
| Organization | 10 |
| Product (+ Offer prices) | 6 |
| FAQPage | 2 |
| WebSite, HowTo, ItemList, CollectionPage | present |

**Validation:** `validate-jsonld-dist.mjs` — **0 errors**  
**Product prices:** 6 slugs OK (`seo-schema-prices.mjs`)

**Issues:** None. 404 correctly has no schema.

---

## 6. Duplicate content & cannibalization

| Signal | Result |
|--------|--------|
| Duplicate titles/descriptions | PASS |
| Body Jaccard ≥0.55 (blog/forum indexable) | **0 pairs** |
| Indexable forum ↔ blog title token overlap ≥3 | **0** (post title rewrites) |
| ESP duplicate URL `/blog/esp/` | **301** → `/blog/r6-esp-explained/` |

**Issues:** None at technical threshold. Continue monitoring GSC for query overlap on “radar” / “lite” clusters.

---

## 7. Redirects

- **118** rules in `public/_redirects` (legacy paths, ESP canonical, old product URLs).
- Smoke spot-check: `/blog/esp/` → ESP guide (post-deploy).

**Issues:** None detected locally.

---

## 8. robots.txt & LLM discovery

- Search bots: Allow `/`
- CCBot: Disallow `/` (training crawler blocked)
- GPTBot, ClaudeBot, Google-Extended: Allow (optional AI citation)
- [`public/llms.txt`](public/llms.txt): canonical pillars + ban-risk honesty policy
- Footer link to `/llms.txt`

**Issues:** None. Policy is deliberate (search-friendly + selective AI blocking).

---

## 9. Internal & external links

| Check | Result |
|-------|--------|
| Internal crawl of `dist/` | **0 broken** |
| Checkout URLs (Zadeyo) + Discord | **6/6 OK** |

**Issues:** None. Re-run `npm run seo:links` if affiliate URLs change.

---

## 10. Competitor analysis (summary)

**High-intent competitors:** Camelot, Nexus, ForgeCheats, Kylo, plus legacy R6 shops.

They out-market on: **live status tables**, **gadget ESP depth**, **instant key**, **compare grids**, **streamproof stack names** (OBS/GeForce/Medal).

**Your technical edge:** Single canonical domain, mirror noindex, unified schema, no duplicate ESP URL, honest ban-risk pillar, status page priority in sitemap.

**Gap (content/SEO ops, not crawl bugs):** Add more **long-tail gadget** copy and GSC-driven title tests — see [`keyword-gap-report.md`](keyword-gap-report.md).

---

## 11. Issues list (prioritized)

### P0 — Before you trust rankings data

| # | Issue | Severity | Fix |
|---|--------|----------|-----|
| 1 | `PUBLIC_GOOGLE_SITE_VERIFICATION` not set | Blocker | GSC HTML tag → `config/seo.local.env` or Cloudflare build var |
| 2 | `PUBLIC_BING_SITE_VERIFICATION` not set | Blocker | Bing Webmaster meta token |
| 3 | `PUBLIC_GA_MEASUREMENT_ID` not set | High | GA4 property for funnel + landing pages |
| 4 | Live `npm run seo:smoke` not run in this session | High | Run after Worker deploy to apex |

Guide: [`docs/SITEMAP-AND-VERIFICATION.md`](SITEMAP-AND-VERIFICATION.md)

### P1 — On-page / trust (fixed or ongoing)

| # | Issue | Severity | Status |
|---|--------|----------|--------|
| 5 | Off-niche “container/extract” body copy | Medium | **Fixed** 2026-12-02 (FAQ, hub, i18n, compare table) |
| 6 | Competitor long-tail gadget terms thin in body | Medium | Ongoing — keywords in `seoKeywords.ts`; deepen `/blog/r6-loot-esp/` |
| 7 | YMYL niche: “undetected” queries | Low | Owned by `/blog/ban-risk-official/` + `/status/` — keep honest |

### P2 — Enhancements (optional)

| # | Issue | Severity | Fix |
|---|--------|----------|-----|
| 8 | 43 indexable forum URLs — crawl budget | Low | Monitor GSC; noindex low-impression threads later |
| 9 | Paid volume/KD unknown | Ops | Ahrefs/Semrush on [`keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json) |
| 10 | Backlinks | Off-page | [`docs/off-site-seo-gsc-backlinks.md`](off-site-seo-gsc-backlinks.md) |
| 11 | Supabase hero images — if URLs 404 | Medium | Spot-check CDN URLs in [`media.ts`](../src/config/media.ts) after deploy |

### Passed — No action required

- Canonical tags (109/109)
- HTTPS / HSTS / www redirect
- Sitemap hygiene (84 URLs)
- JSON-LD validation
- Broken internal links (0)
- Duplicate body content (0 severe)
- External checkout links
- `robots.txt` / local smoke-dist
- Meta length & uniqueness (109 routes)

---

## 12. Commands to re-run this audit

```bash
npm run build:lean
npm run seo:meta
npm run seo:audit
node scripts/seo-audit-dist.mjs
npm run seo:body-similarity
npm run seo:cannibalization
npm run seo:links
npm run seo:smoke:local
npm run seo:inventory
```

Post-deploy:

```bash
npm run seo:smoke
npm run seo:postdeploy
```

---

## 13. Sign-off

**Technical SEO implementation:** Production-ready for crawl and index.  
**Remaining work is operational** (GSC/Bing/GA4, live smoke, content depth for competitor keywords) — not structural bugs.

Related: [`seo-executive-summary-2026-12-02.md`](seo-executive-summary-2026-12-02.md), [`keyword-gap-report.md`](keyword-gap-report.md), [`duplicate-content-report.md`](duplicate-content-report.md).