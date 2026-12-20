import { FC27_SUPABASE_IMAGES } from './fc27MediaUrls';

export const FC27_HERO_IMAGES = FC27_SUPABASE_IMAGES;

export const FC27_HERO_LOCAL_GAMEPLAY = FC27_HERO_IMAGES[1]!;

export const FC27_MEDIA_URLS: readonly string[] = [...FC27_HERO_IMAGES];

export function resolveBlogPostImage(slug: string): string {
  return fc27BlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Supabase FC 27 screenshots */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: FC27_HERO_IMAGES[1]!,
    alt: 'FC 27 match with purple ESP overlay on PC',
    caption: 'Pitch reads',
    captionDesc: 'Purple player markers and spacing tags in a live match.',
  },
  {
    src: FC27_HERO_IMAGES[2]!,
    alt: 'FC 27 neon cheats showcase on pitch',
    caption: 'Neon stack',
    captionDesc: 'See modules in action before you pick Lite or Pro.',
  },
  {
    src: FC27_HERO_IMAGES[3]!,
    alt: 'FC 27 purple match overlay during online play',
    caption: 'Match overlay',
    captionDesc: 'Stamina and run lines without guessing who is open.',
  },
  {
    src: FC27_HERO_IMAGES[4]!,
    alt: 'FC 27 cup match gameplay on PC',
    caption: 'Live football',
    captionDesc: 'Built for Ultimate Team, Rivals, and long sessions.',
  },
  {
    src: FC27_HERO_IMAGES[0]!,
    alt: 'FC 27 cheats brand and module preview',
    caption: 'Your tier',
    captionDesc: 'Check status, checkout, portal download — same flow every patch.',
  },
];

export const PRIMARY_HERO_IMAGE = HERO_CAROUSEL_SLIDES[0]!.src;
export const OG_ESP_HERO_IMAGE = FC27_HERO_IMAGES[1]!;

export function fc27BlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % FC27_MEDIA_URLS.length;
  return FC27_MEDIA_URLS[index]!;
}

/** @deprecated Use fc27BlogImageForSlug */
export function fc27CoverForSlug(slug: string): string {
  return fc27BlogImageForSlug(slug);
}