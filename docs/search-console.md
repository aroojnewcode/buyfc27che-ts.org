# Search Console workflow (buyfc27che-ts.org)

## Prerequisites

Set in `config/seo.local.env` or Cloudflare Build variables:

- `PUBLIC_GOOGLE_SITE_VERIFICATION` — GSC HTML tag content value
- `PUBLIC_BING_SITE_VERIFICATION` — Bing `msvalidate.01` content value
- `PUBLIC_GA_MEASUREMENT_ID` — optional GA4 `G-XXXXXXXXXX`

Redeploy after setting verification tags so they appear in `<head>`.

## Google Search Console

1. Add the **domain** property `buyfc27che-ts.org` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://buyfc27che-ts.org/sitemap-index.xml`
3. Inspect key URLs: home, `/products/fc27-cheats/`, `/products/fc27-cheats/lite/`, `/status/`.

## Bing Webmaster Tools

1. Add site, verify via meta tag (same env var as above).
2. Submit the same sitemap URL.

## Priority URLs for monitoring

| Intent | URL |
|--------|-----|
| Brand + head terms | `https://buyfc27che-ts.org/` |
| Product hub | `https://buyfc27che-ts.org/products/fc27-cheats/` |
| Lite ESP | `https://buyfc27che-ts.org/products/fc27-cheats/lite/` |
| Pro aimbot | `https://buyfc27che-ts.org/products/fc27-cheats/pro/` |
| Live status | `https://buyfc27che-ts.org/status/` |
| Buying guide | `https://buyfc27che-ts.org/blog/buy-guide/` |

## Post-deploy

```bash
npm run seo:smoke:apex
npm run seo:postdeploy
```