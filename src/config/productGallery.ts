/**
 * Product & hero screenshots — Warframe gallery (Supabase seo-media-library / warframe).
 */

import { WARFRAME_SUPABASE_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Unique Warframe shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: WARFRAME_SUPABASE_IMAGES[4]!,
    alt: 'Warframe player ESP and visuals overlay on PC',
    caption: 'Player ESP',
    captionDesc: 'Boxes, bones, and pickup tags before you commit to a fight.',
  },
  {
    id: 'combat',
    src: WARFRAME_SUPABASE_IMAGES[6]!,
    alt: 'Warframe Pro combat overlay during a Steel Path mission',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, target priority, and recoil macros for trades.',
  },
  {
    id: 'world',
    src: WARFRAME_SUPABASE_IMAGES[3]!,
    alt: 'Warframe map control with ESP callouts on PC',
    caption: 'Map reads',
    captionDesc: 'Hold corridors and intersections with radar plus on-screen tags.',
  },
  {
    id: 'utility-hwid',
    src: WARFRAME_SUPABASE_IMAGES[5]!,
    alt: 'Warframe external loader and overlay during live play',
    caption: 'Loader UI',
    captionDesc: 'Portal download and module toggles—check status before you queue.',
  },
  {
    id: 'marketing-a',
    src: WARFRAME_SUPABASE_IMAGES[0]!,
    alt: 'Warframe ranked gameplay with cheat overlay on PC',
    caption: 'Live queues',
    captionDesc: 'Built for fissures, Sorties, and Steel Path on Windows 10/11.',
  },
  {
    id: 'marketing-b',
    src: WARFRAME_SUPABASE_IMAGES[1]!,
    alt: 'Warframe ESP during an excavation mission on PC',
    caption: 'Awareness presets',
    captionDesc: 'Conservative defaults you can tune in the buyer portal.',
  },
  {
    id: 'marketing-c',
    src: WARFRAME_SUPABASE_IMAGES[2]!,
    alt: 'Warframe overlay during close-range combat',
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
  src: WARFRAME_SUPABASE_IMAGES[4]!,
  alt: 'Warframe Pro loader visuals with readable HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};