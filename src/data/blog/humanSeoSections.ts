import type { BlogBlock } from './types';

/**
 * Reader-first blurbs after each post’s opening paragraph.
 */
export const humanSeoSectionsBySlug: Record<string, BlogBlock[]> = {
  'cheat-codes': [
    { type: 'h2', text: 'What people actually mean by “cheat codes”' },
    {
      type: 'p',
      text: 'Search mixes up Simulacrum tricks, expired promos, and paid PC loaders. Nothing from a local debug session carries into live matchmaking. For real matches you need the portal loader and a tier with ESP. Check [products](/products/warframe-hacks/) and [status](/status/) first.',
    },
  ],
  'client-tips': [
    { type: 'h2', text: 'Practice vs live servers' },
    {
      type: 'p',
      text: 'The Simulacrum only checks whether your crosshair moves. It does not teach sound cues or extract timing. If you die to players you never saw, Lite is the usual fix. If you lose fair fights, look at Pro. Test one quiet live match before you grind dailies.',
    },
  ],
  'use-codes': [
    { type: 'h2', text: 'After checkout, do this once' },
    {
      type: 'p',
      text: 'Log into the portal, grab the newest loader, load a conservative preset, test offline or in the range, then check the green [status banner](/status/). Turn off RGB apps and extra capture tools on the first launch. Add one module back at a time if Easy Anti-Cheat (EAC) acts up.',
    },
  ],
  features: [
    { type: 'h2', text: 'What each module is for in a real match' },
    {
      type: 'p',
      text: 'Lite is mostly seeing: players, extracts, radar. Pro adds fight help: aimbot, soft aim, recoil help, triggerbot if you enable it. HWID, appeals, and skins are separate checkouts. A spoofer does not undo a normal account ban.',
    },
    { type: 'h2', text: 'Aimbot vs ESP vs wallhack' },
    {
      type: 'p',
      text: 'Those terms get mashed together in search results. Our [FAQ on aimbot, ESP, and wallhack](/faq/) spells out what Lite shows on screen versus what Pro can move or click for you.',
    },
  ],
  'console-cmds': [
    { type: 'h2', text: 'Debug notes are not live wallhacks' },
    {
      type: 'p',
      text: 'Offline and local tools only work when you control the session. They will not show other players on live servers. For live PC play, plan on Lite or Pro and updates from your portal after each patch.',
    },
  ],
  'lite-vs-pro': [
    { type: 'h2', text: 'A quick tier pick' },
    {
      type: 'p',
      text: 'Get Lite if you die to teams you never heard. Get Pro if your aim is fine but you lose trades you should win. Plenty of duos stay on Lite to keep things simple. You can upgrade later without buying ESP twice.',
    },
  ],
  script: [
    { type: 'h2', text: 'Aim settings that do not scream bot' },
    {
      type: 'p',
      text: 'Small FOV, high smoothing, body aim first. Maxed sliders show up fast on full-auto bursts. Save one match preset and only tighten after a few range sessions.',
    },
    {
      type: 'p',
      text: 'Triggerbot is optional. It shoots when your crosshair touches a hitbox. Most folks leave it off at first. If you use it, add delay and test offline before late-match fights.',
    },
  ],
  fov: [
    { type: 'h2', text: 'A little extra FOV goes a long way' },
    {
      type: 'p',
      text: 'A small bump helps on wide sightlines. Go too wide and your stream VOD looks wrong. Set it once in the range and stop fiddling.',
    },
  ],
  skins: [
    { type: 'h2', text: 'Skins without buying combat tiers' },
    {
      type: 'p',
      text: 'Skin preview is on your screen only. Teammates still see your real loadout. Good for browsing before you spend. Separate checkout from Lite and Pro.',
    },
  ],
  'security-patch': [
    { type: 'h2', text: 'Easy Anti-Cheat (EAC) updates and “undetected” ads' },
    {
      type: 'p',
      text: 'Patch week sends everyone hunting anticheat news and “undetected” claims. We only post status. If a build is yellow, wait. Undetected is marketing, not a warranty.',
    },
    { type: 'h2', text: 'Patch day routine' },
    {
      type: 'p',
      text: 'Warframe or Easy Anti-Cheat (EAC) update? Assume yesterday’s build is dead. Hit [status](/status/), wait for green, download fresh, test offline, then enter a match. Skipping that is how support tickets start.',
    },
  ],
  hwid: [
    { type: 'h2', text: 'Hardware ban vs account ban' },
    {
      type: 'p',
      text: 'New account works on laptop but not desktop? That smells like a hardware flag. Follow the spoofer checklist step by step. Pair with [ban appeals](/products/warframe-hacks/ugc/) if you are filing evidence too.',
    },
  ],
  'buy-guide': [
    { type: 'h2', text: 'Buy without sketchy links' },
    {
      type: 'p',
      text: 'One site, [reviews](/reviews/) if you want, Lite vs Pro on the [hub](/products/warframe-hacks/), pay through checkout, download only from the portal. Real shops post status when patches drop.',
    },
  ],
  bones: [
    { type: 'h2', text: 'Head vs body on your mains' },
    {
      type: 'p',
      text: 'Head for single shots; body for full-auto sprays. Pro lets you save per gun. Do that instead of one global rage preset.',
    },
  ],
  'security-error': [
    { type: 'h2', text: 'Easy Anti-Cheat (EAC) errors are not always bans' },
    {
      type: 'p',
      text: '“Failed to initialize” is often a busted install or antivirus blocking stuff. Fix Easy Anti-Cheat (EAC) and Warframe first. Save HWID tools for when every login fails on the same PC.',
    },
  ],
  external: [
    { type: 'h2', text: 'Why we use an external loader' },
    {
      type: 'p',
      text: 'External means overlays without injecting into the game exe. Updates hit your portal. Internal DLL stuff tends to break faster on patch day. Know which model you are buying.',
    },
  ],
  'stream-proof': [
    { type: 'h2', text: 'Test before you stream' },
    {
      type: 'p',
      text: 'Record 30 seconds in OBS, watch it back, fix capture if boxes show. Stream-proof helps but you still check. Dual PC setups behave different from single PC.',
    },
  ],
  'warframe-esp-explained': [
    { type: 'h2', text: 'Map hack, box ESP, and health bars' },
    {
      type: 'p',
      text: 'Map hack here means Lite player ESP plus 2D radar. Boxes and skeletons cover angles; health bars tell you when to swing. Loot tags tie to the [gadget ESP guide](/blog/warframe-loot-esp/).',
    },
    { type: 'h2', text: 'Player ESP in plain words' },
    {
      type: 'p',
      text: 'Boxes show angles. Distance stops you chasing ghosts. Health tells you when to swing. Start dim in live missions; neon skeletons are for clips, not long sessions.',
    },
    { type: 'h2', text: 'ESP that does not drown your screen' },
    {
      type: 'p',
      text: 'Run distance, health, and one loot filter you care about. Skip painting every dropped gun. Match your overlay to what you actually call out to your duo.',
    },
    {
      type: 'p',
      text: 'Lots of people google “radar hack” and mean the 2D top-down map on Lite. Cap range so crowded mid-mission halls do not look like a light show, then tweak from there.',
    },
  ],
  'warframe-loot-esp': [
    { type: 'h2', text: 'Gadget ESP on cameras and traps' },
    {
      type: 'p',
      text: 'Gadget ESP tags drones, resource caches and pickups, and similar utility—the stuff that speeds up farms in Warframe. Lite uses the same filter list as the product page.',
    },
    { type: 'h2', text: 'Filters that actually help' },
    {
      type: 'p',
      text: 'Keep the Warframes you run and the gadgets you roam against. Mute the rest. Plant and defuser timing matters more than marking every icon on screen.',
    },
  ],
  'warframe-modes-guide': [
    { type: 'h2', text: 'Different modes, different presets' },
    {
      type: 'p',
      text: 'Steel Path / Sorties want tighter boxes; void fissures can run a lighter overlay. Copy your main preset and trim junk before you swap modes.',
    },
  ],
  'ban-risk-official': [
    { type: 'h2', text: 'Straight talk on bans' },
    {
      type: 'p',
      text: 'Easy Anti-Cheat (EAC), reports, and manual review all happen. Nobody can promise safety. Low settings, fresh builds, and staying off when status is red is the boring stuff that actually helps.',
    },
  ],
  'compare-warframe-hacks': [
    { type: 'h2', text: 'Prices you can verify' },
    {
      type: 'p',
      text: '“Best Warframe cheats 2026” should mean modules you can verify on our hub, not a random YouTube tier list. Prices show on product cards before checkout.',
    },
    { type: 'h2', text: 'How to compare shops' },
    {
      type: 'p',
      text: 'Look at module lists, how they handle patches, and whether support answers tickets. A random “full unlock” Discord link is not the same as Lite with a real portal.',
    },
    {
      type: 'p',
      text: 'Cloud DMA is a different path from Lite/Pro. Most players start with combat tiers and check status like a habit.',
    },
    { type: 'h2', text: 'Feature names that overlap in search' },
    {
      type: 'p',
      text: 'Before you pay for Pro when you only wanted boxes on screen, read the [aimbot vs ESP vs wallhack FAQ](/faq/). It maps search jargon to Lite and Pro modules.',
    },
  ],
  'script-limits': [
    { type: 'h2', text: 'Do not crank everything' },
    {
      type: 'p',
      text: 'Huge FOV and zero smoothing look wrong on death screens and clips. Write down your hotkeys so you do not toggle the wrong thing mid-fight. The range beats guessing.',
    },
  ],
  'warframe-hacks-features': [
    { type: 'h2', text: 'Cheat list at a glance' },
    {
      type: 'p',
      text: 'Lite for seeing, Pro for fighting, utilities for bans or skins, DMA if you already know you need hardware help. Read setup and ban posts before you pay.',
    },
  ],
};

export function injectHumanSeoSections(slug: string, body: BlogBlock[]): BlogBlock[] {
  const extra = humanSeoSectionsBySlug[slug];
  if (!extra?.length) return body;
  const firstP = body.findIndex((b) => b.type === 'p');
  const at = firstP >= 0 ? firstP + 1 : 0;
  return [...body.slice(0, at), ...extra, ...body.slice(at)];
}