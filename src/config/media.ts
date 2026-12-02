/** Canonical Tom Clancy’s Rainbow Six Siege hero & blog imagery (Supabase seo-media-library / r6). */
export const R6_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796202781676-qg5cpl-img1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796202853902-5sni3y-img2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796202791162-it7cw6-img3.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796202801809-t5pb37-img4.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/c7f7b806-cb3e-4eea-8fa1-eca85c479073/1793619884081-hhf4k2-levo-rainbowsixsiege-1-visuals.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/f8fb1df6-697d-4d9b-b239-91326d061bf8/1793466989730-wh94c1-1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/r6/f8fb1df6-697d-4d9b-b239-91326d061bf8/1793466995758-0n86gr-2.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const R6_HERO_LOCAL_GAMEPLAY = '/images/hero/r6-gameplay-shot.png';

/** @deprecated Use R6_SUPABASE_IMAGES — kept for productGallery import name. */
export const R6_HERO_IMAGES = R6_SUPABASE_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const R6_MEDIA_URLS: readonly string[] = [...R6_SUPABASE_IMAGES];

/** Blog cards & article heroes — stable Tom Clancy’s Rainbow Six Siege screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return r6BlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Supabase Rainbow Six Siege screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: R6_SUPABASE_IMAGES[0]!,
    alt: 'Rainbow Six Siege ranked match with ESP overlay on PC',
    caption: 'Ranked reads',
    captionDesc: 'See defenders and gadgets before you swing on site.',
  },
  {
    src: R6_SUPABASE_IMAGES[1]!,
    alt: 'Rainbow Six Siege gameplay screenshot with cheat awareness overlay',
    caption: 'Site awareness',
    captionDesc: 'Track attackers and utility while you hold an angle.',
  },
  {
    src: R6_SUPABASE_IMAGES[2]!,
    alt: 'Close-quarters Rainbow Six Siege engagement with on-screen ESP',
    caption: 'Close fights',
    captionDesc: 'Pair Lite callouts with Pro aim help when trades collapse.',
  },
  {
    src: R6_SUPABASE_IMAGES[3]!,
    alt: 'Rainbow Six Siege map control with ESP and distance tags',
    caption: 'Map control',
    captionDesc: 'Hold rotates and flanks with radar plus on-screen tags.',
  },
  {
    src: R6_SUPABASE_IMAGES[4]!,
    alt: 'Rainbow Six Siege player ESP and visuals from the Lite loader',
    caption: 'Lite visuals',
    captionDesc: 'Player boxes, distance, and HUD tags tuned for long sessions.',
  },
  {
    src: R6_SUPABASE_IMAGES[5]!,
    alt: 'Rainbow Six Siege live match with external overlay on Windows',
    caption: 'Live match overlay',
    captionDesc: 'ESP and radar stack for matchmaking queues on Windows.',
  },
  {
    src: R6_SUPABASE_IMAGES[6]!,
    alt: 'Rainbow Six Siege Pro combat overlay during a firefight on PC',
    caption: 'Pro combat stack',
    captionDesc: 'Soft aim, bone priority, and recoil profiles from the portal loader.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = HERO_CAROUSEL_SLIDES[0]!.src;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = R6_SUPABASE_IMAGES[4]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function r6BlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % R6_MEDIA_URLS.length;
  return R6_MEDIA_URLS[index]!;
}

/** @deprecated Use r6BlogImageForSlug */
export function r6CoverForSlug(slug: string): string {
  return r6BlogImageForSlug(slug);
}