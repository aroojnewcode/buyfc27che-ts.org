/**
 * Light humanization pass on blog body copy (keeps meaning, drops stiff repetition).
 */
import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'src/data/blog/posts.ts');
let s = fs.readFileSync(file, 'utf8');

const reps = [
  ['Tom Clancy’s Rainbow Six Siege on PC via the Tom Clancy’s Rainbow Six Siege.', 'R6 on PC via your launcher.'],
  ['combat tiers through buyr6cheats.net', 'tiers through buyr6cheats.net'],
  ['through buyr6cheats.net instead', 'through us instead'],
  ['Pick an access plan at', 'Pick a tier at'],
  ['access plan', 'tier'],
  ['feature set', 'tier'],
  ['Third-party software', 'Any loader'],
  ['It is important to note that', ''],
  ['In conclusion,', ''],
  ['Additionally,', 'Also,'],
  ['Furthermore,', ''],
];

for (const [from, to] of reps) {
  if (!from) continue;
  s = s.split(from).join(to);
}

// Second mention in a row: long form game name -> R6 in prose (careful: keep SEO in titles already done)
s = s.replace(
  /(text: "[^"]{0,80})Tom Clancy’s Rainbow Six Siege(?=[^"]{0,120}")/g,
  '$1Rainbow Six Siege',
);

fs.writeFileSync(file, s, 'utf8');
console.log('Blog body light pass done');