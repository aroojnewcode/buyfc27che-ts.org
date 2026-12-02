# Tom Clancy’s Rainbow Six Siege–only cleanup audit (2026-12-01)

## Scope

Single deployable site: **buyr6cheats.net** (`buyr6che-ts.net-main`).  
Do **not** copy files from `h-cksvalorant.net-main`, `buyche-tscs2.net-main`, etc. into this tree.

## Removed

| Item | Reason |
|------|--------|
| `valorant-src/` | Legacy Valorant template (deleted earlier) |
| `scripts/convert-to-tarkov.ps1` | One-time Valorant→R6 migration |
| `scripts/r6-gameplay-cleanup.ps1` | One-time Riot→BattlEye string pass |
| `scripts/r6-map-names.mjs` | One-time CS2/Apex→R6 pass |
| `scripts/r6-terminology-pass2.*` | One-time terminology pass |
| `source-site/` (~15 MB) | Duplicate Tarkov-era tree; not part of deploy |
| `buyr6che-ts.net-main/` (nested) | Redundant pointer folder only |
| `scripts/convert-to-r6.mjs`, `scripts/fix-r6-syntax.mjs` | One-time migration; no npm script references |

## Copy fixed (src)

- Forum: Vandal/Phantom → R4-C/556XI; “starter Vandals” → R6 economy wording
- `pageSeoForum`: “spike timers” → quest/extract markers
- `pageSeoBlog`: “killcam” → death screen review

## Dependencies

All `package.json` dependencies are in use (Astro, sitemap, Tailwind, Lucide, Tabler/starwind, Embla hero, Sharp, Wrangler). **No packages removed.**

## Upload limit (100 MB per file)

```bash
npm run submission:size
```

- Source zip (no `node_modules/`): **~14.5 MB**
- Largest source asset: **&lt; 1 MB**
- **Exclude `node_modules/`** — contains `workerd.exe` (~106 MB)

## Verify after changes

```bash
npm run build:lean
npm run check
npm run seo:audit
npm run submission:size
```