# SEO executive summary — 2026-12-02

## Competitor keyword pass

- Refreshed [`keyword-gap-report.md`](keyword-gap-report.md) (Camelot, Nexus, ForgeCheats, Kylo + legacy shops).
- Site list updated in [`src/config/seoKeywords.ts`](../src/config/seoKeywords.ts): added gadget/operator/stream/HWID terms; removed quest/extract/container off-niche phrases.
- Tracker: [`keyword-p1-tracker.md`](keyword-p1-tracker.md), [`scripts/keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json).

## Copy / meta

- Human R6-native rewrites in FAQ, home feature cards, gadget ESP guide, features blog.
- Meta tweaks: `/status/`, `/blog/stream-proof/`, `/blog/r6-loot-esp/`, two forum threads (de-cannibalize vs ESP pillar).

## robots.txt / llms.txt

- Unchanged policy: allow search + most AI bots; block CCBot; disallow `/go/`.
- `llms.txt` date + stream-proof pillar link.

## Pre-deploy QA (local)

| Check | Result |
|-------|--------|
| `validate-page-seo` (109 routes) | PASS |
| `seo:audit` (canonical, robots, broken internal) | PASS — 0 broken links |
| `seo-body-similarity` | PASS — 0 severe pairs |
| `seo:cannibalization` (indexable forum/blog titles) | PASS — 0 high-overlap pairs in report |
| `seo:links` (checkout + Discord) | PASS — 6/6 HTTP 200 |
| `seo:smoke:local` | PASS |
| `seo:inventory` | 109 routes exported |

## Post-deploy (run on your machine)

```bash
npm run seo:smoke          # live apex — robots, sitemap, key 301s
npm run seo:postdeploy
npm run seo:ping-sitemap   # optional IndexNow
```

## GSC next steps

1. Submit `https://buyr6cheats.net/sitemap-index.xml`
2. After 14 days, map impressions to P1 rows in `keyword-p1-tracker.md`
3. Use Ahrefs/Semrush for volume on P1 list in `keyword-p1-gaps.json`