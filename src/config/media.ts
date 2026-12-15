/** Canonical Warframe hero & blog imagery (Supabase seo-media-library / warframe). */
export const WARFRAME_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797074916827-0g1l13-warframe6.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068433986-n5jp7d-warframe4.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068426853-s3yueg-warframe-3.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068417175-6bw8et-warframe-2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068413062-k0uije-warframe1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/05c202fe-8171-4881-bc3a-b25833919850/1793544449736-malvtl-warframe3.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/05c202fe-8171-4881-bc3a-b25833919850/1793544408140-y7sav8-warframe2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/05c202fe-8171-4881-bc3a-b25833919850/1793544399544-l01143-warframe1.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const WARFRAME_HERO_LOCAL_GAMEPLAY = WARFRAME_SUPABASE_IMAGES[0];

/** @deprecated Use WARFRAME_SUPABASE_IMAGES — kept for productGallery import name. */
export const WARFRAME_HERO_IMAGES = WARFRAME_SUPABASE_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const WARFRAME_MEDIA_URLS: readonly string[] = [...WARFRAME_SUPABASE_IMAGES];

/** Blog cards & article heroes — stable Warframe screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return warframeBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Supabase Warframe screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: WARFRAME_SUPABASE_IMAGES[0]!,
    alt: 'Warframe mission gameplay with ESP overlay on PC',
    caption: 'Mission reads',
    captionDesc: 'See enemies and loot markers before you commit to the tile.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[1]!,
    alt: 'Warframe open-world combat with awareness overlay',
    caption: 'Open world',
    captionDesc: 'Track grineer and corpus spawns while you farm resources.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[2]!,
    alt: 'Close-quarters Warframe fight with on-screen ESP',
    caption: 'Close fights',
    captionDesc: 'Lite callouts plus optional Pro aim help when the room gets messy.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[3]!,
    alt: 'Warframe tile navigation with ESP and distance tags',
    caption: 'Tile control',
    captionDesc: 'Radar and on-screen tags for long corridors and multi-floor maps.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[4]!,
    alt: 'Warframe player ESP from the Lite loader on Windows',
    caption: 'Lite visuals',
    captionDesc: 'Boxes, distance, and HUD tags tuned for long farming sessions.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[5]!,
    alt: 'Warframe live session with external overlay on PC',
    caption: 'Live missions',
    captionDesc: 'ESP and radar stack for fissures, Sorties, and Steel Path.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[6]!,
    alt: 'Warframe Pro combat overlay during a firefight',
    caption: 'Pro stack',
    captionDesc: 'Soft aim, bone priority, and recoil profiles from the portal loader.',
  },
  {
    src: WARFRAME_SUPABASE_IMAGES[7]!,
    alt: 'Warframe endgame node with cheat awareness overlay',
    caption: 'Endgame nodes',
    captionDesc: 'Stay oriented in dense spawns without staring at the minimap.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = HERO_CAROUSEL_SLIDES[0]!.src;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = WARFRAME_SUPABASE_IMAGES[4]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function warframeBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % WARFRAME_MEDIA_URLS.length;
  return WARFRAME_MEDIA_URLS[index]!;
}

/** @deprecated Use warframeBlogImageForSlug */
export function warframeCoverForSlug(slug: string): string {
  return warframeBlogImageForSlug(slug);
}