# P1 keyword gaps — validation tracker (global English)

Use this after `buyr6cheats.net` is live in Google Search Console and Bing Webmaster.

## P1 terms (on-site targets)

| Keyword / phrase | Target URL | SEO updated | GSC impressions (week 4) | Notes |
|------------------|------------|-------------|--------------------------|-------|
| r6 radar hack | `/products/r6-hacks/lite/` | yes | | 2D radar on Lite |
| minimap esp r6 | `/blog/r6-esp-explained/` | yes | | Same overlay family as radar |
| gadget esp r6 | `/blog/r6-loot-esp/` | yes | | Nexus/Forge SERP cluster |
| operator ability esp r6 | `/products/r6-hacks/lite/` | yes | | Lite + gadget guide |
| r6 triggerbot settings | `/blog/script/` | yes | | Pro module only |
| r6 dma cheats | `/products/r6-hacks/cloud-dma/` | yes | | Separate from Lite/Pro |
| cloud dma r6 | `/go/cloud-dma/` | yes | | Checkout intent |

## Directional demand (not volume data)

Industry traffic studies group Tom Clancy’s Rainbow Six Siege with other live-service shooters; cheat-intent searches exist but volume varies by season. Treat Semrush/Ahrefs exports as the source of truth—this repo does not store paid volume numbers.

## How to validate volume (manual)

1. Semrush or Ahrefs: location **Worldwide** or **United States + UK + Canada**, language English.
2. Export volume + KD for the table above plus P2 list below.
3. In GSC: **Performance → Search results → Queries** — filter pages containing `/products/`, `/blog/script/`, `/blog/r6-esp-explained/`.
4. Map queries with impressions but low CTR → tweak title/description in `pageSeo.ts` / `pageSeoBlog.ts` (≤60 / ≤150 chars).
5. Re-export inventory: `npm run seo:inventory` → `docs/seo-inventory.csv`.

## P2 (next pass)

- r6 no recoil vs recoil control
- r6 weapon esp / utility esp filters
- best r6 cheats 2026
- difference aimbot esp wallhack (FAQ + `/faq/`)

## P3 (avoid as primary)

- undetected r6 hack
- eac bypass r6
- kd boost / guaranteed rank

Use only in honest ban-risk or “what sellers claim” context.

## Machine-readable list

See [`scripts/keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json) for import into spreadsheets or Ahrefs lists.