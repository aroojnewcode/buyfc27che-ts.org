# Editorial voice

Mirrors `.cursor/rules/content-voice.mdc` for humans editing copy outside Cursor.

## Tone

- Conversational, direct, like explaining to someone in Discord—not a press release.
- Short paragraphs; one idea per blog `p` block.
- Contractions are fine (you're, don't, won't) when they sound natural.
- Limit em-dashes; use commas, periods, or colons.

## EA Sports FC 27 accuracy

- Game: **EA Sports FC 27** / **EA FC** (FC 27 after first mention in a section).
- Anti-cheat: **EA anti-cheat** on PC (not ban-proof; cite `/status/` after patches).
- Modes: **Ultimate Team**, **Division Rivals**, **FUT Champions**, **Pro Clubs**, **Squad Battles**—not shooter modes from other titles.
- Pitch reads, finishing assist, objectives, and division play—not gadgets, operators, or siege objectives.

## Terminology map (site copy)

| Avoid | Prefer |
|-------|--------|
| Other game titles | EA Sports FC 27 only in product copy |
| PMC, Scav, raid, exfil, operators | Ultimate Team, Rivals, WL, pitch, squad |
| Vandal, Phantom (Valorant) | R4-C, 556XI, MP5K, or "your main weapon" |
| ability timer ESP | gadget ESP, defender utility tags, camera intel |
| enemy agents | attackers, defenders, operators |
| custom lobby (other games) | custom game, local test |
| killcam | death cam, kill replay, spectator view |
| rewards ESP | gadget / utility ESP (match module) |

## Meta titles and descriptions

- Edit `src/config/pageSeo.ts`, `pageSeoBlog.ts`, and `pageSeoForum.ts` only (not `regenerate-all-seo-meta.mjs`, deprecated).
- Title ≤60 characters; description ≤150 characters. Run `node scripts/validate-page-seo.mjs` after edits.
- **Cheats** on hub, brand, FAQ, reviews; **hacks** when the keyword is the query (wallhack, ESP hack, map hack).

## Product module names (match `products.ts` / UI)

- **Lite:** Player ESP, gadget callouts, radar, FOV, stream-proof overlay.
- **Pro:** adds **Aimbot**, **soft aim**, **target priority**, **triggerbot**, **recoil control** (macros/profiles).