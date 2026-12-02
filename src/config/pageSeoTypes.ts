export interface PageSeoEntry {
  title: string;
  description: string;
  h1?: string;
}

import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';

/** Strip standalone Hack/Cheat labels after "Tom Clancy’s Rainbow Six Siege" in on-page H1s (titles/meta unchanged). */
export function sanitizePageH1(h1: string): string {
  const trimmed = h1.trim();
  if (
    trimmed === HOME_HERO_H1 ||
    trimmed === PRODUCT_HUB_H1 ||
    trimmed.startsWith('Rainbow Six Siege Cheats PC') ||
    trimmed.startsWith('Rainbow Six Siege Hacks —') ||
    trimmed.startsWith('Rainbow Six Siege Cheats —') ||
    trimmed.startsWith('Tom Clancy’s Rainbow Six Siege — Cheats,') ||
    trimmed.startsWith('Buy R6 — Compare') ||
    trimmed.startsWith('Rainbow Six Siege Cheats —')
  ) {
    return trimmed.replace(/\s{2,}/g, ' ').trim();
  }

  return h1
    .replace(/^Tom Clancy’s Rainbow Six Siege\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=—)/i, 'Tom Clancy’s Rainbow Six Siege ')
    .replace(/\bBuy Tom Clancy’s Rainbow Six Siege\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Buy Tom Clancy’s Rainbow Six Siege ')
    .replace(/\bBack to Tom Clancy’s Rainbow Six Siege\s+(?:Hack|Hacks|Cheat|Cheats)\b/gi, 'Back to Tom Clancy’s Rainbow Six Siege')
    .replace(/\bTom Clancy’s Rainbow Six Siege\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Tom Clancy’s Rainbow Six Siege ')
    .replace(/—\s*Tom Clancy’s Rainbow Six Siege\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=&|$)/gi, '— Tom Clancy’s Rainbow Six Siege ')
    .replace(/\s+(?:Hack|Hacks|Cheat|Cheats)(?=\s+—)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** On-page H1 display — shorten game name everywhere except the homepage hero. */
export function abbreviateGameNameInH1(h1: string): string {
  return h1
    .replace(/Tom Clancy\u2019s Rainbow Six Siege/gi, 'R6')
    .replace(/Tom Clancy's Rainbow Six Siege/gi, 'R6')
    .replace(/Rainbow Six Siege/gi, 'R6')
    .replace(/\bR6\s+R6\b/gi, 'R6')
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
