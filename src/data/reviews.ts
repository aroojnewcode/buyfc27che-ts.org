export interface Review {
  id: string;
  name: string;
  handle: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string;
  productHref: string;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Tyler Mitchell',
    handle: 'tyler.mitchell',
    rating: 5,
    product: 'Warframe ESP',
    productHref: '/products/warframe-hacks/lite/',
    title: 'Steel Path runs finally feels readable',
    body:
      'I picked up Lite after getting flanked blind one too many times on Hydron. Player boxes and loot and extraction callouts are what I run every night—nothing flashy. One evening dialing colors and my duo could actually read my comms. Checkout was quick; loader from the portal worked first try.',
    date: 'Oct 28, 2026',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Jenna Williams',
    handle: 'jenna.w',
    rating: 5,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'Stream test passed on the first clip',
    body:
      'Small Twitch channel so a sloppy overlay on VOD would kill me. Ran the OBS test from the stream-proof guide twice, then went live. Overlay stayed clean; kept aim smoothing low so it still looks like me. Someone in support answered a FOV question at like 1am. Worth it.',
    date: 'Oct 21, 2026',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Omar Saleh',
    handle: 'omar.saleh',
    rating: 5,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'Patch week panic, then a clean build',
    body:
      'Easy Anti-Cheat (EAC) hit on a Tuesday and I almost installed the old loader out of habit. Status said wait—I waited. New build showed before the weekend and my presets imported fine. ESP and soft aim in one tab beats chasing random add-ons. They don’t promise no bans; they at least tell you to chill on settings.',
    date: 'Oct 14, 2026',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Hannah Liu',
    handle: 'hannah.liu',
    rating: 5,
    product: 'HWID Spoofer',
    productHref: '/products/warframe-hacks/hwid-spoofer/',
    title: 'Laptop worked, desktop did not',
    body:
      'Same account fine on my laptop, blocked on my tower after a Easy Anti-Cheat (EAC) flag. Not super technical. The restore-point stuff is boring but it matters. Spoofer is checkbox work, not magic. I skipped a step; support replied once I sent order ID and walked me through it.',
    date: 'Oct 6, 2026',
    verified: true,
  },
  {
    id: 'r5',
    name: 'Chris Delaney',
    handle: 'cdelaney',
    rating: 4,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'Great once I stopped maxing sliders',
    body:
      'Wanted aim profiles for my main. Cranked smoothing day one and it looked like a bot. Rolled back to portal defaults and it’s been fine since. Lite ESP carrying over saved me rebuilding overlays. Wish there was one more match preset example on the blog—that’s the missing star.',
    date: 'Sep 29, 2026',
    verified: true,
  },
  {
    id: 'warframe',
    name: 'Priya Kapoor',
    handle: 'priya.k',
    rating: 5,
    product: 'Skin preview',
    productHref: '/products/warframe-hacks/unlock-all/',
    title: 'Try skins before you waste VP',
    body:
      'I use Skin preview like a fitting room—local only. Friends still see my real loadout in match. Scrolled a bunch of weapon skins in the viewer before I bought anything. Cosmetics are a separate checkout from combat tier since I don’t run aimbot on my main. Does what the page says, no surprises.',
    date: 'Sep 22, 2026',
    verified: true,
  },
  {
    id: 'r7',
    name: 'Marco Reyes',
    handle: 'marco.r91',
    rating: 5,
    product: 'Warframe ESP',
    productHref: '/products/warframe-hacks/lite/',
    title: 'After-work Steel Path runs without HUD soup',
    body:
      'We enter a match after work. Lite keeps the overlay readable—loot spam off, player tags on. Sweet spot for five-stack fights. Cheaper than one skin bundle and I actually use it nightly. Status page is the first tab I open on patch days.',
    date: 'Sep 15, 2026',
    verified: true,
  },
  {
    id: 'r8',
    name: 'Elena Vasquez',
    handle: 'elena.v',
    rating: 4,
    product: 'UGC',
    productHref: '/products/warframe-hacks/ugc/',
    title: 'Organized my appeal, not a miracle unban',
    body:
      'They don’t sell guarantees and I’m fine with that. UGC is where I logged dates, what Warframe support emailed back, and what I tried next. Pinned notes next to the HWID blog stuff. Case still open, but I stopped firing random appeals into the void.',
    date: 'Sep 8, 2026',
    verified: true,
  },
  {
    id: 'r9',
    name: 'Noah Fischer',
    handle: 'noahf',
    rating: 5,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'Lite first, Pro a month later',
    body:
      'Liked Lite ESP, wanted aim help without redoing setup. Same portal after checkout; new modules just appeared. Lite vs Pro blog matched what I got in-game. First night I kept the conservative preset and still felt the gap in close fights.',
    date: 'Aug 31, 2026',
    verified: true,
  },
  {
    id: 'r10',
    name: 'Sophie Tran',
    handle: 'sophie.t',
    rating: 5,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'My duo stopped roasting my pushes',
    body:
      'I used to ego swing with zero info. Pro ESP plus radar means fewer dumb deaths on open-world maps. Duo noticed before I told him I bought anything. Still play careful—this isn’t autopilot—but the data’s there when I look.',
    date: 'Aug 24, 2026',
    verified: true,
  },
  {
    id: 'r11',
    name: 'Derek Huang',
    handle: 'derek.huang',
    rating: 5,
    product: 'Warframe Pro',
    productHref: '/products/warframe-hacks/pro/',
    title: 'Boring patch ritual that works',
    body:
      'I used to force old loaders after updates. Status banner plus patch blog is dull advice that saves time. Waited, downloaded, Range test, then queued—under an hour. Support channel is quieter than Discord spam and more useful.',
    date: 'Aug 17, 2026',
    verified: true,
  },
  {
    id: 'r12',
    name: 'Aisha Nadir',
    handle: 'aisha.n',
    rating: 5,
    product: 'Warframe ESP',
    productHref: '/products/warframe-hacks/lite/',
    title: 'First purchase, glad I read first',
    body:
      'Never bought Warframe tools before—paranoid about scam sites. Read reviews here, compared features, started with Lite. Loader email came fast; use-codes blog was enough. Nobody promises zero risk, but they explain Easy Anti-Cheat (EAC) honestly instead of shouting ban-proof forever.',
    date: 'Aug 9, 2026',
    verified: true,
  },
];

export function getReviewStats(items: Review[] = reviews) {
  const count = items.length;
  const sum = items.reduce((acc, r) => acc + r.rating, 0);
  const average = count ? Math.round((sum / count) * 10) / 10 : 0;
  const fiveStar = items.filter((r) => r.rating === 5).length;
  return { count, average, fiveStar, verified: items.filter((r) => r.verified).length };
}

export function getRatingBreakdown(items: Review[] = reviews) {
  const total = items.length || 1;
  return ([5, 4, 3, 2, 1] as const).map((stars) => {
    const count = items.filter((r) => r.rating === stars).length;
    return {
      stars,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
}

export function getReviewProducts(items: Review[] = reviews) {
  return [...new Set(items.map((r) => r.product))];
}

/** Stable pill order on /reviews/ (matches product lineup). */
export const reviewProductFilterOrder = [
  'Warframe ESP',
  'Warframe Pro',
  'HWID Spoofer',
  'Skin preview',
  'UGC',
] as const;

export function getReviewProductFilters(items: Review[] = reviews) {
  const present = new Set(items.map((r) => r.product));
  return reviewProductFilterOrder.filter((name) => present.has(name));
}

/** Uppercase product chip on review cards. */
export function reviewProductChip(product: string): string {
  return product.toUpperCase();
}