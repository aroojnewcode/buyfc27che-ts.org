export interface PageSeoEntry {
  title: string;
  description: string;
  h1?: string;
}

import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';

/** Strip standalone Hack/Cheat labels after "EA Sports FC 27" in on-page H1s (titles/meta unchanged). */
export function sanitizePageH1(h1: string): string {
  const trimmed = h1.trim();
  if (
    trimmed === HOME_HERO_H1 ||
    trimmed === PRODUCT_HUB_H1 ||
    trimmed.startsWith('FC 27 Cheats PC') ||
    trimmed.startsWith('EA Sports FC 27 Hacks —') ||
    trimmed.startsWith('FC 27 Cheats —') ||
    trimmed.startsWith('EA Sports FC 27 — Cheats,') ||
    trimmed.startsWith('Buy EA Sports FC 27 — Compare') ||
    trimmed.startsWith('FC 27 Cheats —')
  ) {
    return trimmed.replace(/\s{2,}/g, ' ').trim();
  }

  return h1
    .replace(/^EA Sports FC 27\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=—)/i, 'EA Sports FC 27 ')
    .replace(/\bBuy EA Sports FC 27\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Buy EA Sports FC 27 ')
    .replace(/\bBack to EA Sports FC 27\s+(?:Hack|Hacks|Cheat|Cheats)\b/gi, 'Back to EA Sports FC 27')
    .replace(/\bEA Sports FC 27\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'EA Sports FC 27 ')
    .replace(/—\s*EA Sports FC 27\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=&|$)/gi, '— EA Sports FC 27 ')
    .replace(/\s+(?:Hack|Hacks|Cheat|Cheats)(?=\s+—)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** On-page H1 display — shorten game name everywhere except the homepage hero. */
export function abbreviateGameNameInH1(h1: string): string {
  return h1
    .replace(/Tom Clancy\u2019s EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/EA Sports FC 27/gi, 'EA Sports FC 27')
    .replace(/\bR6\s+EA Sports FC 27\b/gi, 'EA Sports FC 27')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Standalone Hack/Hacks → Cheat/Cheats (does not alter “wallhack”). */
export function useCheatsInsteadOfHacksInH1(h1: string): string {
  return h1.replace(/\bHacks\b/g, 'Cheats').replace(/\bHack\b/g, 'Cheat').replace(/\bhacks\b/g, 'cheats').replace(/\bhack\b/g, 'cheat');
}

export function displayPageH1(
  h1: string,
  { home = false, support = false }: { home?: boolean; support?: boolean } = {},
): string {
  let out = sanitizePageH1(h1);
  if (!home) out = abbreviateGameNameInH1(out);
  if (!support) out = useCheatsInsteadOfHacksInH1(out);
  return out;
}
