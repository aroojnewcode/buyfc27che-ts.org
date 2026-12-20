/** “In-match look” flip cards on the products hub — FC 27 Supabase shots. */

import { FC27_SUPABASE_IMAGES } from '../config/fc27MediaUrls';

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
    id: 'pitch-read',
    badge: 'OVERLAY',
    src: FC27_SUPABASE_IMAGES[1]!,
    alt: 'FC 27 match with purple ESP overlay on PC',
    frontTitle: 'Pitch read overlay',
    backTitle: 'See shape before you press',
    backBullets: [
      'Purple markers on attackers and mids before the lane closes.',
      'Stamina and distance cues so you know when to sprint.',
      'Team filters — hide your own side in Clubs.',
      'Trim range in the portal so the HUD stays readable.',
    ],
  },
  {
    id: 'neon-showcase',
    badge: 'MODULES',
    src: FC27_SUPABASE_IMAGES[2]!,
    alt: 'FC 27 neon cheats showcase screenshot',
    frontTitle: 'Neon module stack',
    backTitle: 'What Lite and Pro look like',
    backBullets: [
      'Preview ESP, radar, and Pro finishing tools in one frame.',
      'Toggle modules per mode — Rivals vs friendlies.',
      'Stream-safe hide when you record or clip.',
      'Portal presets back up to the cloud after title updates.',
    ],
  },
  {
    id: 'finishing-assist',
    badge: 'PRO',
    src: FC27_SUPABASE_IMAGES[3]!,
    alt: 'FC 27 purple match overlay during online play',
    frontTitle: 'Purple match overlay',
    backTitle: 'Pro finishing reads',
    backBullets: [
      'Soft aim nudges toward the frame — not hard locks.',
      'FOV circle and smoothing per camera setup.',
      'Near-post or far-post priority for your playstyle.',
      'Test in Squad Battles before you queue Rivals.',
    ],
  },
];