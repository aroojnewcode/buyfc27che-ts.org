# Off-site SEO — GSC, SERP, and backlinks (buyr6cheats.net)

Repo tools cannot measure live rankings or backlinks. Use this playbook after deploy.

## 1. Live technical smoke (every deploy)

```bash
npm run seo:smoke        # home, robots.txt, sitemap-index.xml, llms.txt, HTTPS redirects
npm run seo:postdeploy   # smoke + sitemap ping + IndexNow (needs live site)
```

## 2. Google Search Console

1. Property: `https://buyr6cheats.net/`
2. Set `PUBLIC_GOOGLE_SITE_VERIFICATION` on Cloudflare Build → rebuild → Verify in GSC.
3. **Sitemaps** → submit `https://buyr6cheats.net/sitemap-index.xml` (also run `npm run seo:ping-sitemap` after deploy)
4. **Forum crawl budget** — track 43 indexable threads: `npm run seo:forum-gsc` → `docs/forum-indexable-gsc-tracker.csv`; after 90 days, noindex slugs with 0 impressions
4. **Pages** → watch “Duplicate without user-selected canonical” (should be low after ESP merge + forum noindex mirrors).
5. **Performance** → queries: `undetected r6 cheats`, `r6 cheat status`, `buy r6 hacks` — prefer sending traffic to `/status/`, `/blog/ban-risk-official/`, hub.

## 3. Bing Webmaster Tools

Same verification + sitemap as GSC. Optional: `BING_WEBMASTER_API_KEY` for `npm run bing:submit`.

## 4. Backlinks (off-site)

- **Organization schema** includes `sameAs` (`/brand/`, Discord; set `PUBLIC_ORG_SAME_AS` for X/YouTube etc.).
- **llms.txt** lists canonical URLs for citations — encourage natural anchors (see `/brand/`).
- Use GSC **Links** report to see which domains cite you after launch.
- Avoid paid spam backlinks; focus forum/help posts linking to `/blog/r6-esp-explained/` and `/status/`.

## 5. “Undetected” SERP strategy (onsite already aligned)

- Money pages: meta keywords emphasize **cheat status**, **patch-ready**, **ban risk** — not undetected guarantees.
- FAQ + ban-risk blog answer “undetected” queries honestly.
- Do not add “undetected forever” to titles or H1s.