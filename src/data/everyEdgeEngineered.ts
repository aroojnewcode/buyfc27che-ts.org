/** Products hub — “Every edge, engineered” feature showcase (reference-style cards). */

import type { IconName } from '../components/icons/types';

export const EVERY_EDGE_HEADER = {
  eyebrow: 'Features',
  titleBefore: 'Every edge,',
  titleHighlight: 'engineered.',
  subtitle:
    'Finishing assist, pitch reads, stream-safe overlays, and protection in one loader — toggle modules for Ultimate Team, Division Rivals, or quieter squad nights.',
};

export interface EdgeFeatureBullet {
  title: string;
  desc: string;
}

export type EdgeCardViz = 'combat' | 'vision' | 'intel' | 'stealth' | 'hwid' | 'qol';

export interface EdgeFeatureCard {
  num: string;
  label: string;
  icon: IconName;
  viz: EdgeCardViz;
  bullets: EdgeFeatureBullet[];
}

/** Six uniform cards — no standalone radar module. */
export const EVERY_EDGE_CARDS: EdgeFeatureCard[] = [
  {
    num: '01',
    label: 'Combat & aim',
    icon: 'featureScript',
    viz: 'combat',
    bullets: [
      {
        title: 'Soft aim pull',
        desc: 'Smoothing and FOV caps so timed finishes look like your own inputs in Rivals and FUT Champions.',
      },
      {
        title: 'Trigger discipline',
        desc: 'Hold-to-engage and shot-timing gates — dial aggression back when WL gets sweaty.',
      },
      {
        title: 'Recoil control',
        desc: 'Per-weapon timing presets in the portal so driven shots stay on frame without snapping.',
      },
    ],
  },
  {
    num: '02',
    label: 'Vision & clarity',
    icon: 'featureEsp',
    viz: 'vision',
    bullets: [
      {
        title: 'See the full half',
        desc: 'Player markers with spacing boxes and stamina hints before the pass lane closes.',
      },
      {
        title: 'Objective hints',
        desc: 'Weekly goals, rival rewards, and duplicate pings without tabbing out mid-match.',
      },
      {
        title: 'Distance caps',
        desc: 'Team filters and draw distance so crowded halves stay readable on Lite.',
      },
    ],
  },
  {
    num: '03',
    label: 'Match intel & ESP',
    icon: 'layers',
    viz: 'intel',
    bullets: [
      {
        title: 'Pitch outlines',
        desc: 'Line-of-sight checks, run paths, and facing cues for press traps and counter routes.',
      },
      {
        title: 'Set-piece reads',
        desc: 'Corner and free-kick markers when Pro advanced reads are enabled.',
      },
      {
        title: 'Custom markers',
        desc: 'Save routes you farm and replay them on overlays across sessions.',
      },
    ],
  },
  {
    num: '04',
    label: 'Stealth & loader',
    icon: 'shieldCheck',
    viz: 'stealth',
    bullets: [
      {
        title: 'Stream-proof view',
        desc: 'Overlays stay on your monitor — clean feed in OBS, Discord, and Game Bar.',
      },
      {
        title: 'Skin previews',
        desc: 'Local kit preview utility renders on your client; opponents still see real squads.',
      },
      {
        title: 'Fast updates',
        desc: 'Portal pushes fresh builds after EA FC title patches — check status before you queue.',
      },
    ],
  },
  {
    num: '05',
    label: 'HWID spoofer',
    icon: 'shield',
    viz: 'hwid',
    bullets: [
      {
        title: 'ID refresh',
        desc: 'Rotate disk, NIC, and board serials when EA anti-cheat flagged the machine.',
      },
      {
        title: 'Trace cleanup',
        desc: 'Clear leftover traces before relaunch — hardware bans, not account-only flags.',
      },
      {
        title: 'Clean reset',
        desc: 'Step-by-step portal guide on Windows 10 and 11 after checkout.',
      },
    ],
  },
  {
    num: '06',
    label: 'Quality of life',
    icon: 'navFeatures',
    viz: 'qol',
    bullets: [
      {
        title: 'Cloud presets',
        desc: 'Ultimate Team, Rivals, and Clubs configs synced — same sliders on every PC.',
      },
      {
        title: 'Warmup drills',
        desc: 'Squad Battles test layouts before you copy profiles to live servers.',
      },
      {
        title: 'Smooth alt-tab',
        desc: 'Loader options that play nicer with dual monitors and long sessions.',
      },
    ],
  },
];