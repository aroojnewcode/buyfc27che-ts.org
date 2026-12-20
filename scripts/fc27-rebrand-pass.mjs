/**
 * EA Sports FC 27 structural + copy migration (paths, domain, slugs, terminology).
 * Run: node scripts/fc27-rebrand-pass.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.astro']);

const TEXT_EXT = new Set([
  '.ts', '.mjs', '.js', '.astro', '.md', '.css', '.svg', '.txt', '.toml', '.json', '.csv', '.example', '.env',
]);

/** [from, to] — longest / most specific first */
const REPLACEMENTS = [
  // Domain & checkout
  ['buyEA Sports FC 27cheats.net', 'buyfc27che-ts.org'],
  ['https://zadeyo.com/go/UROOJ?to=%2Fproducts%2FEA Sports FC 27&sf=zadeyo', 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fea-sports-fc-27&sf=zadeyo'],
  ['%2Fproducts%2FEA Sports FC 27', '%2Fproducts%2Fea-sports-fc-27'],
  ['/products/EA Sports FC 27', '/products/ea-sports-fc-27'],
  // Paths
  ['/products/EA Sports FC 27-hacks', '/products/fc27-cheats'],
  ['/go/EA Sports FC 27/', '/go/fc27/'],
  ['/go/EA Sports FC 27', '/go/fc27/'],
  ['EA Sports FC 27-hacks', 'fc27-cheats'],
  // Blog slugs
  ['EA Sports FC 27-esp-explained', 'fc27-match-reads'],
  ['EA Sports FC 27-loot-esp', 'fc27-rewards-overlay'],
  ['EA Sports FC 27-modes-guide', 'fc27-modes-guide'],
  ['compare-EA Sports FC 27-hacks', 'compare-fc27-cheats'],
  ['EA Sports FC 27-hacks-features', 'fc27-features-guide'],
  // Forum slugs
  ['EA Sports FC 27-patch-tool-compatibility', 'fc27-patch-tool-compatibility'],
  ['best-EA Sports FC 27-nodes-beginners', 'best-fc27-modes-beginners'],
  ['EA Sports FC 27-account-security', 'fc27-account-security'],
  ['EA Sports FC 27-tool-features-discussion', 'fc27-tool-features-discussion'],
  ['EA Sports FC 27-radar-tip', 'fc27-pitch-read-tip'],
  ['EA Sports FC 27-minimal-overlay', 'fc27-minimal-overlay'],
  // Brand asset paths
  ['/brand/EA Sports FC 27-wordmark.png', '/brand/fc27-wordmark.png'],
  ['/brand/EA Sports FC 27-wordmark-sm.png', '/brand/fc27-wordmark-sm.png'],
  ['/brand/EA Sports FC 27-nav-wordmark.png', '/brand/fc27-wordmark.png'],
  ['/brand/nav-gun-logo.png', '/brand/nav-fc-logo.png'],
  ['/brand/nav-gun-source.png', '/brand/nav-fc-source.png'],
  ['EA Sports FC 27-favicon-source.png', 'fc27-favicon-source.png'],
  // Package / names
  ['buyEA Sports FC 27cheats', 'buyfc27cheats'],
  ['buyEA Sports FC 27cheats-net', 'buyfc27che-ts-org'],
  ['WARFRAME_CHECKOUT_URL', 'FC27_CHECKOUT_URL'],
  ['WARFRAME_SUPABASE_IMAGES', 'FC27_HERO_IMAGES'],
  ['WARFRAME_HERO_LOCAL_GAMEPLAY', 'FC27_HERO_LOCAL_GAMEPLAY'],
  ['WARFRAME_HERO_IMAGES', 'FC27_HERO_IMAGES'],
  ['WARFRAME_MEDIA_URLS', 'FC27_MEDIA_URLS'],
  ['EA Sports FC 27BlogImageForSlug', 'fc27BlogImageForSlug'],
  ['EA Sports FC 27CoverForSlug', 'fc27CoverForSlug'],
  // Checkout keys
  ["checkoutPath('EA Sports FC 27')", "checkoutPath('fc27')"],
  ["checkoutPath(\"EA Sports FC 27\")", "checkoutPath('fc27')"],
  ["checkoutRedirectPath('EA Sports FC 27')", "checkoutRedirectPath('fc27')"],
  ["checkoutExternalUrl('EA Sports FC 27')", "checkoutExternalUrl('fc27')"],
  ["checkoutForSlug(slug): string", 'checkoutForSlug(slug): string'],
  ["EA Sports FC 27: 'EA Sports FC 27'", "fc27: 'fc27'"],
  ["EA Sports FC 27: WARFRAME", "fc27: FC27"],
  ["CheckoutProduct = 'EA Sports FC 27'", "CheckoutProduct = 'fc27'"],
  ["= 'EA Sports FC 27';", "= 'fc27';"],
  ["checkoutPath('EA Sports FC 27');", "checkoutPath('fc27');"],
  ["product: CheckoutProduct = 'EA Sports FC 27'", "product: CheckoutProduct = 'fc27'"],
  // Product display names
  ['EA Sports FC 27 Lite', 'FC 27 Lite'],
  ['EA Sports FC 27 Pro', 'FC 27 Pro'],
  ['EA Sports FC 27 Cheats', 'FC 27 Cheats'],
  ['EA Sports FC 27 cheats', 'FC 27 cheats'],
  ['EA Sports FC 27 cheat', 'FC 27 cheat'],
  ['EA Sports FC 27 hack', 'FC 27 tool'],
  ['EA Sports FC 27 hacks', 'FC 27 tools'],
  ['EA Sports FC 27', 'EA Sports FC 27'],
  // Shooter → football leftovers
  ['Easy Anti-Cheat (EAC)', 'EA anti-cheat'],
  ['Easy Anti-Cheat', 'EA anti-cheat'],
  ['Digital Extremes', 'EA Sports'],
  ['Simulacrum', 'Squad Battles'],
  ['Steel Path & Sorties', 'Ultimate Team & Seasons'],
  ['Void fissures', 'Rivals and friendlies'],
  ['Open worlds', 'Clubs and offline'],
  ['loot radar', 'rewards readout'],
  ['Loot radar', 'Rewards readout'],
  ['loot hack radar', 'match rewards overlay'],
  ['Grineer ESP', 'player markers'],
  ['grineer and corpus', 'opponents on the pitch'],
  ['co-op missions', 'online matches'],
  ['mission timer', 'match clock'],
  ['tile navigation', 'pitch awareness'],
  ['EA Sports FC 27 launcher', 'EA app / FC 27 install'],
  ['Current EA Sports FC 27 install', 'Current FC 27 install'],
  ['EA Sports FC 27 published hardware', 'EA FC 27 published hardware'],
  ['EA Sports FC 27 update day', 'FC title update day'],
  ['game patch', 'title update'],
  ['bone ESP', 'player highlight'],
  ['counter-strafe', 'skill-move timing'],
  ['recoil profiles', 'shot timing presets'],
];

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function shouldProcess(file) {
  const rel = path.relative(ROOT, file);
  if (rel.startsWith('package-lock.json')) return false;
  if (rel.includes('fc27-rebrand-pass.mjs')) return false;
  const ext = path.extname(file);
  if (!TEXT_EXT.has(ext) && ext !== '') return false;
  const base = path.basename(file);
  if (base === '.env') return true;
  return true;
}

function applyReplacements(text) {
  let out = text;
  for (const [from, to] of REPLACEMENTS) {
    if (!from || out.includes(from)) {
      out = out.split(from).join(to);
    }
  }
  return out;
}

let changed = 0;
for (const file of walk(ROOT)) {
  if (!shouldProcess(file)) continue;
  const rel = path.relative(ROOT, file);
  if (rel.startsWith('docs\\seo-inventory.csv')) continue;
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  if (!/EA Sports FC 27|buyEA Sports FC 27|WARFRAME|r6-hacks|Rainbow|Siege|tenno|lotus|grineer|corpus|simulacrum/i.test(text) &&
      !text.includes('buyEA Sports FC 27cheats') &&
      !text.includes('EA Sports FC 27-hacks')) {
    continue;
  }
  const next = applyReplacements(text);
  if (next !== text) {
    fs.writeFileSync(file, next);
    changed++;
    console.log('Updated', rel);
  }
}

console.log('fc27-rebrand-pass done.', changed, 'files.');