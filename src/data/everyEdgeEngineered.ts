/** Products hub — “Every edge, engineered” feature showcase (reference-style cards). */

export const EVERY_EDGE_HEADER = {
  eyebrow: 'Features',
  titleBefore: 'Every edge,',
  titleHighlight: 'engineered.',
  subtitle:
    'Grineer, Corpus, and Infested ESP, aimbot, web radar, and protection in one loader — each module toggles on its own for Steel Path farms or quieter public squads.',
};

export interface EdgeModuleCard {
  num: string;
  label: string;
  title: string;
  desc: string;
  pills: string[];
}

export const EVERY_EDGE_MODULES: EdgeModuleCard[] = [
  {
    num: '03',
    label: 'Radar',
    title: '2D radar & second-screen web radar',
    desc: 'Enemy dots on a simple 2D map, plus custom map markers for routes you farm. Open web radar on a phone or second monitor so your HUD stays clean.',
    pills: ['In-game 2D', 'Web radar', 'Map markers'],
  },
  {
    num: '04',
    label: 'Stealth',
    title: 'Stream-proof by design',
    desc: 'The overlay stays on your screen only — not in OBS, Discord share, or screenshots. Clip missions like you normally would.',
    pills: ['OBS', 'Discord', 'Screenshots'],
  },
  {
    num: '05',
    label: 'HWID',
    title: 'HWID Guard',
    desc: 'Built-in spoofer refreshes disk, NIC, and board serials in one click, then clears leftover traces before you relaunch Warframe.',
    pills: ['Spoofer included', 'Trace cleaner'],
  },
];

export const EVERY_EDGE_CLOUD = {
  title: 'Cloud configs & a self-updating loader',
  desc: 'Steel Path, fissure farm, and open-world presets stay synced in the cloud. One loader grabs fresh builds after Digital Extremes patches — no reinstall circus.',
  pills: ['One loader', 'Cloud sync', 'Patched in hours'],
};

export const EVERY_EDGE_LOADER = {
  title: 'Warframe cheat loader',
  statusLabel: 'Online',
  progress: 100,
  timeline: [
    { label: 'DE hotfix', value: 'T+2h' },
    { label: 'Build ready', value: 'T+4h' },
    { label: 'Auto-pushed', value: 'T+6h' },
  ],
  configs: [
    { name: 'steel-path.cfg', state: 'Synced' },
    { name: 'fissure-farm.cfg', state: 'Synced' },
    { name: 'open-world.cfg', state: 'Synced' },
    { name: 'simulacrum.cfg', state: 'Synced' },
  ],
};