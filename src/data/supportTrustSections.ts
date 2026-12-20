import type { IconName } from '../components/icons/types';

export const SUPPORT_PLATFORM = {
  eyebrow: 'Platform support',
  title: 'Runs on your rig.',
  desc: 'EA Sports FC 27 on PC through Steam, Epic, or the official launcher — with EA anti-cheat in mind. Check the live status banner before you launch after a EA Sports or EAC update.',
  items: [
    { icon: 'compatWindows' as IconName, label: 'Windows 10 & 11' },
    { icon: 'compatPackage' as IconName, label: 'Steam' },
    { icon: 'compatMonitor' as IconName, label: 'Epic Games' },
    { icon: 'compatFc27' as IconName, label: 'Official launcher' },
    { icon: 'compatRefresh' as IconName, label: 'Auto updater' },
    { icon: 'compatWifi' as IconName, label: 'Config cloud sync' },
    { icon: 'compatDiscord' as IconName, label: 'Discord support' },
    { icon: 'compatShield' as IconName, label: 'HWID reset help' },
  ],
};

export const SUPPORT_BUYERS_STAY = {
  title: 'Why our buyers stay',
  cards: [
    {
      icon: 'acqPackage' as IconName,
      eyebrow: 'Instant portal',
      title: 'Worldwide delivery',
      desc: 'Digital checkout unlocks the buyer portal in every region. No physical shipment — grab the loader when payment clears.',
    },
    {
      icon: 'compatShield' as IconName,
      eyebrow: 'Status-checked builds',
      title: 'Secure & reliable',
      desc: 'We post loader status after EA Sports FC 27 and EAC updates. Run modules only when the banner shows Online for your tier.',
    },
    {
      icon: 'heroStatClock' as IconName,
      eyebrow: '< 24h on patch days',
      title: '24/7 ticket help',
      desc: 'Real staff for loader, HWID, and checkout tickets. Include order ID, Windows build, and screenshots when you write in.',
    },
  ],
  footnote:
    'Player ESP, soft aim, map overlay, and radar are available through the same checkout. HWID Spoofer, UGC, skin preview, and Cloud DMA are separate products — each needs its own purchase.',
};