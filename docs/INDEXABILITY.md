# Indexability — buyr6cheats.net

Your build is configured so **104 URLs are indexable**. Google cannot index pages it cannot reach — the domain must resolve and deploy must be live.

## What is indexable (✅)

| Signal | Value |
|--------|--------|
| HTML pages with `index, follow` | **104** (home, products, blog, forum, legal, status, etc.) |
| `<meta name="googlebot">` | Same as robots on every indexable page |
| Canonical | `https://buyr6cheats.net/.../` on all 110 pages |
| XML sitemap | **104** URLs in `sitemap-index.xml` (pages + blog + forum) |
| `robots.txt` | `Allow: /` for `*`, Googlebot, Bingbot; `Disallow` only `/go/`, `/404` |
| JSON-LD | On 109/109 indexable HTML (404 excluded) |
| Internal links | No broken `/` hrefs to content (see `npm run seo:audit`) |

## Intentionally **not** indexed (✅ correct)

| URL pattern | Why |
|-------------|-----|
| `/go/*` | Checkout handoff — `noindex, nofollow` + `X-Robots-Tag` + excluded from sitemap |
| `/404.html` | Error page — `noindex` |
| `/rss.xml` | Feed — `noindex, follow` (pages are the canonical targets) |

## Verify locally

```bash
npm run build:lean
npm run seo:audit          # includes verify-indexability.mjs
node scripts/verify-indexability.mjs
```

## Make Google actually index (live)

1. **DNS** — `buyr6cheats.net` must resolve (A/CNAME to Cloudflare). NXDOMAIN = zero indexing.
2. **Deploy** — `npm run build:lean && npm run deploy`; custom domain on Worker `buyr6cheats-net`.
3. **Search Console** — verify property, submit `https://buyr6cheats.net/sitemap-index.xml`.
4. **Optional** — `npm run seo:postdeploy` (smoke, sitemap ping, IndexNow) after DNS works.

Nothing in the repo sets `noindex` on product, blog, or forum routes. If Search Console shows “Crawled – currently not indexed”, that is usually **new site / low signals**, not a robots block — fix with sitemap, internal links, and time.