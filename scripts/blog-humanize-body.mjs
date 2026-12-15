/**
 * Light humanization pass on blog body copy (keeps meaning, drops stiff repetition).
 */
import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'src/data/blog/posts.ts');
let s = fs.readFileSync(file, 'utf8');

const reps = [
  ['Warframe on PC via the Warframe.', 'Warframe on PC via your launcher.'],
  ['combat tiers through buywarframecheats.net', 'tiers through buywarframecheats.net'],
  ['through buywarframecheats.net instead', 'through us instead'],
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

// Second mention in a row: long form game name -> Warframe in prose (careful: keep SEO in titles already done)
s = s.replace(
  /(text: "[^"]{0,80})Warframe(?=[^"]{0,120}")/g,
  '$1Warframe',
);

fs.writeFileSync(file, s, 'utf8');
console.log('Blog body light pass done');