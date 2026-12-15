export interface PageSeoEntry {
  title: string;
  description: string;
  h1?: string;
}

import { HOME_HERO_H1, PRODUCT_HUB_H1 } from './homeCopy';

/** Strip standalone Hack/Cheat labels after "Warframe" in on-page H1s (titles/meta unchanged). */
export function sanitizePageH1(h1: string): string {
  const trimmed = h1.trim();
  if (
    trimmed === HOME_HERO_H1 ||
    trimmed === PRODUCT_HUB_H1 ||
    trimmed.startsWith('Warframe Cheats PC') ||
    trimmed.startsWith('Warframe Hacks —') ||
    trimmed.startsWith('Warframe Cheats —') ||
    trimmed.startsWith('Warframe — Cheats,') ||
    trimmed.startsWith('Buy Warframe — Compare') ||
    trimmed.startsWith('Warframe Cheats —')
  ) {
    return trimmed.replace(/\s{2,}/g, ' ').trim();
  }

  return h1
    .replace(/^Warframe\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=—)/i, 'Warframe ')
    .replace(/\bBuy Warframe\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Buy Warframe ')
    .replace(/\bBack to Warframe\s+(?:Hack|Hacks|Cheat|Cheats)\b/gi, 'Back to Warframe')
    .replace(/\bWarframe\s+(?:Hack|Hacks|Cheat|Cheats)\s+/gi, 'Warframe ')
    .replace(/—\s*Warframe\s+(?:Hack|Hacks|Cheat|Cheats)\s*(?=&|$)/gi, '— Warframe ')
    .replace(/\s+(?:Hack|Hacks|Cheat|Cheats)(?=\s+—)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** On-page H1 display — shorten game name everywhere except the homepage hero. */
export function abbreviateGameNameInH1(h1: string): string {
  return h1
    .replace(/Tom Clancy\u2019s Warframe/gi, 'Warframe')
    .replace(/Warframe/gi, 'Warframe')
    .replace(/Warframe/gi, 'Warframe')
    .replace(/\bR6\s+Warframe\b/gi, 'Warframe')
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
