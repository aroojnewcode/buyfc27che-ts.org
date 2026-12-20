/** Marketing status table for /status/ — update after patch days; not live telemetry. */
export type StatusLevel = 'online' | 'updating' | 'maintenance';

export interface StatusModule {
  id: string;
  name: string;
  tiers: string;
  status: StatusLevel;
  note: string;
}

export const STATUS_LAST_REVIEWED = '2026-11-21';

/** Worst module state drives the homepage hero pill (marketing table, not live telemetry). */
export function aggregateStatusLevel(modules: StatusModule[] = STATUS_MODULES): StatusLevel {
  if (modules.some((m) => m.status === 'maintenance')) return 'maintenance';
  if (modules.some((m) => m.status === 'updating')) return 'updating';
  return 'online';
}

export const HERO_STATUS_PILL: Record<StatusLevel, { label: string; detail: string }> = {
  online: { label: 'Live status', detail: 'Build notes on /status' },
  updating: { label: 'Patch day', detail: 'Some modules updating — see /status' },
  maintenance: { label: 'Maintenance', detail: 'Loader paused — see /status' },
};

export const STATUS_MODULES: StatusModule[] = [
  {
    id: 'lite-esp',
    name: 'Lite pitch reads & ESP',
    tiers: 'combat and utility listings',
    status: 'online',
    note: 'Player markers, objective hints, pitch overlays',
  },
  {
    id: 'pro-script',
    name: 'Aimbot & soft aim',
    tiers: 'Pro',
    status: 'online',
    note: 'Skillshot aim, target priority, recoil profiles',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer utility',
    tiers: 'Standalone',
    status: 'online',
    note: 'Hardware ID reset workflow after EA anti-cheat hardware flags',
  },
  {
    id: 'loader',
    name: 'External loader & portal',
    tiers: 'All access levels',
    status: 'online',
    note: 'Portal download and config sync',
  },
];