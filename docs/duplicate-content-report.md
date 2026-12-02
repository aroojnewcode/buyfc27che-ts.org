# Duplicate content report (body similarity)

Generated: 2026-12-02

Scanned **84** blog/forum URLs in `dist/`.

## Thresholds

- Jaccard word overlap ≥ **0.55** flagged as near-duplicate.
- Opening paragraph match: first **220** characters identical (normalized).

## Summary

| Metric | Count |
|--------|------:|
| High Jaccard pairs (≥0.55) | 0 |
| Severe pairs (≥0.72) | 0 |
| Duplicate openings | 0 |

## Severe pairs (review first)

_None at ≥0.72._

## All flagged Jaccard pairs (top 40)

_None._

## Duplicate opening paragraphs

_None._

## Maintainer notes

- Prefer rewriting flagged forum threads or tightening meta + first paragraph; use GSC impressions before mass noindex.
- Re-run: `npm run build:lean && node scripts/seo-body-similarity.mjs`.
