/**
 * Product & hero screenshots — Tom Clancy’s Rainbow Six Siege gallery (Supabase seo-media-library / r6).
 */

import { R6_SUPABASE_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Unique Tom Clancy’s Rainbow Six Siege shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: R6_SUPABASE_IMAGES[4]!,
    alt: 'Rainbow Six Siege player ESP and visuals overlay on PC',
    caption: 'Player ESP',
    captionDesc: 'Boxes, bones, and gadget tags before you commit to a fight.',
  },
  {
    id: 'combat',
    src: R6_SUPABASE_IMAGES[6]!,
    alt: 'Rainbow Six Siege Pro combat overlay during a ranked match',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, target priority, and recoil macros for trades.',
  },
  {
    id: 'world',
    src: R6_SUPABASE_IMAGES[3]!,
    alt: 'Rainbow Six Siege map control with ESP callouts on PC',
    caption: 'Map reads',
    captionDesc: 'Hold lanes and rotates with radar plus on-screen tags.',
  },
  {
    id: 'utility-hwid',
    src: R6_SUPABASE_IMAGES[5]!,
    alt: 'Rainbow Six Siege external loader and overlay during live play',
    caption: 'Loader UI',
    captionDesc: 'Portal download and module toggles—check status before you queue.',
  },
  {
    id: 'marketing-a',
    src: R6_SUPABASE_IMAGES[0]!,
    alt: 'Rainbow Six Siege ranked gameplay with cheat overlay on PC',
    caption: 'Live queues',
    captionDesc: 'Built for ranked and unranked runs on Windows 10/11.',
  },
  {
    id: 'marketing-b',
    src: R6_SUPABASE_IMAGES[1]!,
    alt: 'Rainbow Six Siege ESP during a site execute on PC',
    caption: 'Awareness presets',
    captionDesc: 'Conservative defaults you can tune in the buyer portal.',
  },
  {
    id: 'marketing-c',
    src: R6_SUPABASE_IMAGES[2]!,
    alt: 'Rainbow Six Siege overlay during close-range combat',
    caption: 'Close-range stack',
    captionDesc: 'Lite ESP plus optional Pro aim help when fights collapse.',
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
  src: R6_SUPABASE_IMAGES[4]!,
  alt: 'Rainbow Six Siege Pro loader visuals with readable HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};