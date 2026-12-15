/** “In-raid look” flip cards on the products hub — images from Supabase warframe library. */

export interface InRaidGalleryCard {
  id: string;
  badge: string;
  src: string;
  alt: string;
  frontTitle: string;
  backTitle: string;
  backBullets: string[];
}

export const IN_RAID_GALLERY_CARDS: InRaidGalleryCard[] = [
  {
    id: 'wallhack-tile',
    badge: 'WALLHACK',
    src: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068433986-n5jp7d-warframe4.webp',
    alt: 'Warframe mission tile with enemy ESP boxes through walls on PC',
    frontTitle: 'Corridor tile wallhack',
    backTitle: 'Enemy ESP through walls',
    backBullets: [
      'Boxes on grineer and corpus before they round the corner.',
      'Distance tags so you know when to slide or bullet jump.',
      'Team filters — ignore allies in public squads.',
      'Tune range in the portal so the HUD stays clean.',
    ],
  },
  {
    id: 'loot-esp',
    badge: 'ESP',
    src: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068417175-6bw8et-warframe-2.webp',
    alt: 'Warframe farming run with loot and resource ESP overlay',
    frontTitle: 'Open-world pickup ESP',
    backTitle: 'Loot & resource radar',
    backBullets: [
      'Highlights mods, credits, and resources on the floor.',
      'See lockers and caches without hugging every wall.',
      'Filter to what you are farming — endo, arcanes, rares.',
      'Great for Plains, Deimos, and long survival tiles.',
    ],
  },
  {
    id: 'aimbot-combat',
    badge: 'AIMBOT',
    src: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/warframe/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797068413062-k0uije-warframe1.webp',
    alt: 'Warframe Pro soft aim overlay during a heavy mission fight',
    frontTitle: 'Close-quarters soft aim',
    backTitle: 'Pro combat assist',
    backBullets: [
      'Soft aim pulls the crosshair — not instant snaps.',
      'FOV circle and smoothing you set per weapon.',
      'Head or torso priority for crit-focused builds.',
      'Pair with recoil macros for beam weapons and rifles.',
    ],
  },
];