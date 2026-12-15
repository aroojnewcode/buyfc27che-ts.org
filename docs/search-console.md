# Search Console workflow (buywarframecheats.net)

## Prerequisites

Set in `config/seo.local.env` or Cloudflare Build variables:

- `PUBLIC_GOOGLE_SITE_VERIFICATION` — GSC HTML tag content value
- `PUBLIC_BING_SITE_VERIFICATION` — Bing `msvalidate.01` content value
- `PUBLIC_GA_MEASUREMENT_ID` — optional GA4 `G-XXXXXXXXXX`

Redeploy after setting verification tags so they appear in `<head>`.

## Google Search Console

1. Add the **domain** property `buywarframecheats.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://buywarframecheats.net/sitemap-index.xml`
3. Inspect key URLs: home, `/products/warframe-hacks/`, `/products/warframe-hacks/lite/`, `/status/`.

## Bing Webmaster Tools

1. Add site, verify via meta tag (same env var as above).
2. Submit the same sitemap URL.

## Priority URLs for monitoring

| Intent | URL |
|--------|-----|
| Brand + head terms | `https://buywarframecheats.net/` |
| Product hub | `https://buywarframecheats.net/products/warframe-hacks/` |
| Lite ESP | `https://buywarframecheats.net/products/warframe-hacks/lite/` |
| Pro aimbot | `https://buywarframecheats.net/products/warframe-hacks/pro/` |
| Live status | `https://buywarframecheats.net/status/` |
| Buying guide | `https://buywarframecheats.net/blog/buy-guide/` |

## Post-deploy

```bash
npm run seo:smoke:apex
npm run seo:postdeploy
```