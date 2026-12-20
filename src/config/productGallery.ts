/**
 * Product & hero screenshots — FC 27 gallery (Supabase seo-media-library / fc-27).
 */

import { FC27_HERO_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Unique FC 27 shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: FC27_HERO_IMAGES[1]!,
    alt: 'FC 27 player ESP and purple overlay on PC',
    caption: 'Player ESP',
    captionDesc: 'Markers, spacing, and stamina hints before you commit.',
  },
  {
    id: 'combat',
    src: FC27_HERO_IMAGES[3]!,
    alt: 'FC 27 Pro purple overlay during a Division Rivals match',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, target priority, and shot-timing presets.',
  },
  {
    id: 'world',
    src: FC27_HERO_IMAGES[4]!,
    alt: 'FC 27 cup match gameplay with overlay on PC',
    caption: 'Match footage',
    captionDesc: 'Read the half-space with radar plus on-screen tags.',
  },
  {
    id: 'utility-hwid',
    src: FC27_HERO_IMAGES[0]!,
    alt: 'FC 27 loader and module preview on desktop',
    caption: 'Loader UI',
    captionDesc: 'Portal download and toggles — check status before you queue.',
  },
  {
    id: 'marketing-a',
    src: FC27_HERO_IMAGES[2]!,
    alt: 'FC 27 neon cheats showcase on pitch',
    caption: 'Module showcase',
    captionDesc: 'Ultimate Team, Rivals, and Clubs on Windows 10/11.',
  },
  {
    id: 'marketing-b',
    src: FC27_HERO_IMAGES[1]!,
    alt: 'FC 27 purple ESP during an online match on PC',
    caption: 'Awareness presets',
    captionDesc: 'Conservative defaults you can tune in the buyer portal.',
  },
  {
    id: 'marketing-c',
    src: FC27_HERO_IMAGES[3]!,
    alt: 'FC 27 overlay during a close online match',
    caption: 'Close-range stack',
    captionDesc: 'Lite reads plus optional Pro finishing help.',
  },
];

export type ProductGalleryId = (typeof PRODUCT_GALLERY_SLIDES)[number]['id'];

const slideById = new Map(PRODUCT_GALLERY_SLIDES.map((s) => [s.id, s]));

/** Pick slides by id; skips unknown ids and dedupes by src (no repeated image on one page). */
export function resolveProductGallery(ids: ProductGalleryId[]): GallerySlideConfig[] {
  const seen = new Set<string>();
  const out: GallerySlideConfig[] = [];
  for (const id of ids) {
    const slide = slideById.get(id);
    if (!slide || seen.has(slide.src)) continue;
    seen.add(slide.src);
    out.push(slide);
  }
  return out;
}

/** Default triple for product pages (unique order per tier). */
export const PRODUCT_GALLERY_BY_TIER: Record<string, ProductGalleryId[]> = {
  lite: ['awareness', 'world', 'marketing-b'],
  pro: ['combat', 'awareness', 'marketing-c'],
  'hwid-spoofer': ['utility-hwid', 'awareness', 'marketing-a'],
  'cloud-dma': ['world', 'combat', 'marketing-a'],
  ugc: ['marketing-b', 'awareness', 'world'],
  'unlock-all': ['marketing-a', 'world', 'combat'],
};

/** Home / marketing carousel ids — heroSlides on homepage product strip. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['marketing-a', 'awareness', 'combat', 'world'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: FC27_HERO_IMAGES[2]!,
  alt: 'FC 27 Pro loader visuals with readable HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};