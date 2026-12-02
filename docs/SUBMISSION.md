# Course / upload submission (≤100 MB per file)

## Verified locally

```bash
npm run submission:size
```

- **Source tree** (excludes `node_modules/`, `dist/`, `.git/`): ~14.5 MB  
- **Largest tracked source file**: under **1 MB** — all files under 100 MB  
- **Do not zip `node_modules/`** — includes `@cloudflare/workerd-windows-64` (~106 MB single binary)  

## What to upload

Zip the project root **`buyr6che-ts.net-main`** with:

| Include | Exclude |
|---------|---------|
| `src/`, `public/`, `scripts/`, `config/` examples, `docs/`, `package.json`, `astro.config.mjs`, `wrangler.toml` | `node_modules/`, `dist/`, `.git/`, `.wrangler/`, `config/seo.local.env` |

Recipient runs: `npm install` → `npm run build:lean` → `npm run check`

## Tom Clancy’s Rainbow Six Siege-only scope

This repo is **only** buyr6cheats.net (Tom Clancy’s Rainbow Six Siege). Do not merge clones of other games from `Downloads/` into this folder.

- Product routes: `/products/r6-hacks/` only  
- No Valorant, Apex, CS2, or other-game product paths  
- Forum slugs like `cave-*` are R6 preset nicknames (URLs kept for SEO)