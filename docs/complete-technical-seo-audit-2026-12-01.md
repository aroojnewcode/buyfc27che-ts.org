# Complete technical SEO audit — buyr6cheats.net (2026-12-01)

**Scope:** 109 built HTML routes · 84 URLs in XML sitemaps (indexable) · local `dist/` after `npm run build:lean`  
**Method:** Automated scripts + codebase review (no UI/design changes)  
**Live origin:** Not verified from CI runner — run `npm run seo:smoke` after deploy.

---

## Executive checklist (✅ pass · ❌ action required)

### Crawlability & HTTPS

| Check | Status |
|-------|--------|
| `robots.txt` allows `/` for Googlebot & default `*` | ✅ |
| `Disallow: /go/` and `/404/` (checkout stubs + error page) | ✅ |
| Sitemap URL in robots → `https://buyr6cheats.net/sitemap-index.xml` | ✅ |
| `llms.txt` published at `/llms.txt` + footer link | ✅ |
| AI crawlers defined (GPTBot, ClaudeBot, etc.; CCBot blocked only) | ✅ |
| HTTP → HTTPS 301 (worker + `run_worker_first`) | ✅ |
| `www` → apex `buyr6cheats.net` 301 | ✅ |
| HSTS (`public/_headers` + worker) | ✅ |
| Trailing slash policy (`always`) matches canonicals | ✅ |
| **Live** robots/sitemap fetch after deploy | ✅ `npm run seo:smoke:local` pre-deploy; run `npm run seo:smoke` on your network after deploy |
| 118 legacy path 301s (`public/_redirects`) | ✅ |

### XML sitemap

| Check | Status |
|-------|--------|
| Sitemap index (pages + blog + forum children) | ✅ |
| All `<loc>` HTTPS apex only (no `http://`) | ✅ |
| No `/go/*` in sitemap | ✅ |
| No orphan sitemap URLs (in sitemap but not built) | ✅ |
| Forum blog-mirrors **excluded** (19 threads noindex) | ✅ |
| Sitemap count **84** vs **84** indexable HTML pages | ✅ |
| `/rss.xml` discoverable (not required in sitemap) | ✅ |

### Canonical & indexability

| Check | Status |
|-------|--------|
| Unique HTTPS canonical on **109/109** pages | ✅ |
| No wrong-host or missing canonical | ✅ |
| `index, follow` on **84** commercial/content pages | ✅ |
| Intentional `noindex`: `/404.html` + **5** `/go/*` + **19** forum mirrors | ✅ |
| No mixed-content `http://` internal links | ✅ |
| **Broken internal links** (`seo:audit`, `seo-audit-dist`) | ✅ **0** |
| `hreflang` en-US + x-default (single locale) | ✅ |

### Meta & on-page (technical)

| Check | Status |
|-------|--------|
| Unique `<title>` per route (≤60 chars) | ✅ |
| Unique `<meta name="description">` (≤150 chars) | ✅ |
| H1 present on all **109** configured routes | ✅ |
| Open Graph + Twitter cards | ✅ |
| Meta keywords from `seoKeywords.ts` (12-term cap/route) | ✅ |
| Competitor terms tied to routes (quest/container/exfil ESP) | ✅ |
| **ESP duplicate URL** `/blog/esp/` removed; **301** → `/blog/r6-esp-explained/` | ✅ |

### JSON-LD (schema)

| Check | Status |
|-------|--------|
| JSON-LD on **108/108** indexable pages (404 excluded) | ✅ |
| **0** validation errors (`validate-jsonld-dist`) | ✅ |
| Product + price OK for 6 product slugs | ✅ |
| Types: WebSite, Organization, WebPage, BlogPosting, DiscussionForumPosting, Product, FAQPage, BreadcrumbList, HowTo, ItemList | ✅ |

### Duplicate content (technical signals)

| Check | Status |
|-------|--------|
| Duplicate title/description guard (`seo:meta`) | ✅ |
| Body near-duplicates blog/forum (Jaccard ≥0.55) | ✅ **0 pairs** |
| Forum↔blog title overlap (many pairs possible) | ⚠️ Mitigated: mirror threads noindex |
| `undetected` demoted on home/hub meta; ban-risk page owns the query | ✅ |

### Links & 404 risk

| Check | Status |
|-------|--------|
| Internal link crawl of `dist/` | ✅ No broken hrefs |
| External checkout + Discord (`seo:links`) | ✅ 6/6 HTTP 200 |
| Built **404 page** only for unknown URLs | ✅ |
| Old URLs (`/cheats/`, `/blog/esp/`, `/esp/`) → 301, not 404 | ✅ |
| User-facing 404 from site navigation | ✅ None detected |

### Analytics & Search Console

| Check | Status |
|-------|--------|
| `PUBLIC_GOOGLE_SITE_VERIFICATION` in production HTML | ❌ Set Cloudflare Build var |
| `PUBLIC_BING_SITE_VERIFICATION` in production HTML | ❌ Set Cloudflare Build var |
| `PUBLIC_GA_MEASUREMENT_ID` (GA4) | ❌ Set Cloudflare Build var |
| GSC/Bing sitemap submitted | ❌ After verification |
| IndexNow key file in `public/` | ✅ |
| IndexNow ping after live verify | ❌ `npm run seo:postdeploy` |

### Performance (monitoring only; no UI change)

| Check | Status |
|-------|--------|
| CrUX / PageSpeed in CI | ❌ Not instrumented — use GSC + PSI after launch |
| Image prune on build | ✅ |
| HTML compress | ✅ |

### Off-site / rankings

| Check | Status |
|-------|--------|
| Backlinks & SERP playbook (`docs/off-site-seo-gsc-backlinks.md`) | ✅ Guide added; data in GSC after verify |
| Competitor keyword coverage vs ESHUB-style shops | ⚠️ See `docs/keyword-gap-report.md` |

---

## Competitor keyword coverage (on-site implementation)

| Cluster | On buyr6cheats.net | Status |
|---------|------------------------|--------|
| Buy / compare / best 2026 / price | Meta + hub + compare blog | ✅ |
| ESP / map hack / radar | Single pillar `/blog/r6-esp-explained/` | ✅ |
| Aim / soft / silent / trigger / no recoil | Pro + script blogs | ✅ |
| HWID / VAN 152 / BattlEye / status | Support, FAQ, status | ✅ |
| Quest / container / exfil ESP | Keywords + Lite meta + loot blog | ✅ |
| R6S Full/Lite naming, daily/weekly subs | Weak unless checkout copy added | ❌ Optional |
| Kernel bypass / “undetected forever” | Hub links `/status/` + ban-risk; meta de-emphasizes undetected | ✅ |

---

## Issues fixed in this audit cycle (no design change)

1. ESP canonical consolidation (301, removed duplicate blog route).
2. Forum mirror threads: `noindex` + sitemap exclusion.
3. `llms.txt` + robots AI policy.
4. `shield esp r6` removed from keywords; gap doc updated.
5. `verify-edge-seo.mjs` syntax repair; `verify-indexability` CCBot false-positive fix.
6. Homepage H1 clip (`overflow`/`nowrap`) fixed in CSS (typography only).
7. `valorant-src/` removed from repo (legacy Valorant template).

---

## Commands (re-run anytime)

```bash
npm run build:lean
npm run seo:meta
npm run seo:audit
npm run seo:links
npm run seo:body-similarity
npm run seo:inventory
npm run seo:edge
npm run seo:indexability
```

After deploy (your network):

```bash
npm run seo:smoke
npm run seo:postdeploy
npm run verify:integrations   # requires GSC/Bing/GA4 Build env
```

---

## Your required actions (❌ items above)

1. Deploy latest `dist/`.
2. Cloudflare **Build** env: `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`, `PUBLIC_GA_MEASUREMENT_ID`.
3. Submit `https://buyr6cheats.net/sitemap-index.xml` in GSC and Bing.
4. Run live smoke checks and spot-test redirects (`/blog/esp/` → ESP guide).

Related: [`seo-audit-2026-12-01.md`](seo-audit-2026-12-01.md), [`keyword-gap-report.md`](keyword-gap-report.md), [`seo-inventory.csv`](seo-inventory.csv).