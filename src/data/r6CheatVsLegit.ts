export interface R6CheatVsLegitRow {
  id: string;
  feature: string;
  withCheat: string;
  vanilla: string;
}

export const r6CheatVsLegit = {
  eyebrow: 'Rainbow Six Siege hacks vs vanilla Tom Clancy’s Rainbow Six Siege',
  titlePrimary: 'Rainbow Six Siege hacks',
  titleAccentLines: ['With more', 'information'] as const,
  colCheat: 'With Rainbow Six Siege hacks (Lite / Pro)',
  colVanilla: 'Standard Tom Clancy’s Rainbow Six Siege',
  footnote:
    'External loader overlays (not memory injectors). Lite for ESP and radar, Pro for aim help and recoil modules. Nothing is ban-proof on live matches—check status and the updates log before you queue.',
  rows: [
    {
      id: 'aiming',
      feature: 'Aiming',
      withCheat:
        'Pro includes aimbot and soft aim options with adjustable FOV, smoothing, and target priority for different aiming preferences.',
      vanilla:
        'Players aim manually and rely on their own accuracy and crosshair placement.',
    },
    {
      id: 'awareness',
      feature: 'Player awareness',
      withCheat:
        'ESP displays additional player information, including boxes, names, health, and distance. Lite and Pro also include gadget and utility indicators when enabled in your preset.',
      vanilla:
        'Players identify enemies and locate items using visual cues, sound, and the in-game HUD.',
    },
    {
      id: 'cover',
      feature: 'Through-wall visibility',
      withCheat:
        'ESP overlays can display tracked player information even when opponents are behind walls or other obstacles, depending on the enabled settings.',
      vanilla:
        'Walls and obstacles block normal visibility, so players rely on map knowledge and sound cues.',
    },
    {
      id: 'movement',
      feature: 'Radar & movement',
      withCheat:
        '2D radar provides a top-down view of nearby player positions, while the FOV helper shows the configured viewing area.',
      vanilla:
        'Players use the standard minimap, camera view, and map knowledge to understand enemy positions.',
    },
    {
      id: 'config',
      feature: 'Configuration',
      withCheat:
        'Lite and Pro offer portal profiles, customizable hotkeys, and cloud configuration backups for managing feature settings.',
      vanilla: "Players adjust their settings and keybinds through the game's built-in options.",
    },
  ] satisfies R6CheatVsLegitRow[],
} as const;