# Editorial voice

Mirrors `.cursor/rules/content-voice.mdc` for humans editing copy outside Cursor.

## Tone

- Conversational, direct, like explaining to someone in Discord—not a press release.
- Short paragraphs; one idea per blog `p` block.
- Contractions are fine (you're, don't, won't) when they sound natural.
- Limit em-dashes; use commas, periods, or colons.

## Tom Clancy’s Rainbow Six Siege accuracy

- Game: **Tom Clancy’s Rainbow Six Siege** (R6 after first mention in a section).
- Anti-cheat: **BattlEye** on PC (not ban-proof, not "undetected forever").
- Modes: **ranked**, **unranked**, **Training Grounds**, **custom games**—not PMC/Scav, raids, or exfil.
- Operators, gadgets, reinforcement walls, and objective sites—not agents, spikes, or killcams from other titles.

## Terminology map (site copy)

| Avoid | Prefer |
|-------|--------|
| Other FPS titles | Rainbow Six Siege only in product copy |
| PMC, Scav, raid, exfil, flea market | ranked, quick match, round, objective site |
| Vandal, Phantom (Valorant) | R4-C, 556XI, MP5K, or "your main weapon" |
| ability timer ESP | gadget ESP, defender utility tags, camera intel |
| enemy agents | attackers, defenders, operators |
| custom lobby (other games) | custom game, local test |
| killcam | death cam, kill replay, spectator view |
| loot ESP | gadget / utility ESP (match module) |

## Meta titles and descriptions

- Edit `src/config/pageSeo.ts`, `pageSeoBlog.ts`, and `pageSeoForum.ts` only (not `regenerate-all-seo-meta.mjs`, deprecated).
- Title ≤60 characters; description ≤150 characters. Run `node scripts/validate-page-seo.mjs` after edits.
- **Cheats** on hub, brand, FAQ, reviews; **hacks** when the keyword is the query (wallhack, ESP hack, map hack).

## Product module names (match `products.ts` / UI)

- **Lite:** Player ESP, gadget callouts, radar, FOV, stream-proof overlay.
- **Pro:** adds **Aimbot**, **soft aim**, **target priority**, **triggerbot**, **recoil control** (macros/profiles).