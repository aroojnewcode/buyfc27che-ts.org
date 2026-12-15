/**
 * Pre/post deploy SEO bundle (verification tags expected in Cloudflare Build env).
 * Run: npm run seo:deploy-prep
 */
import { spawnSync } from 'node:child_process';

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: false, env: process.env, ...opts });
  return r.status ?? 1;
}

console.log('seo:deploy-prep — buywarframecheats.net\n');

const media = run('node', ['scripts/check-hero-media.mjs']);
if (media !== 0) process.exit(media);

console.log('\n--- env (set PUBLIC_* in Cloudflare Build or config/seo.local.env for local) ---');
run('node', ['scripts/seo-env-report.mjs']);

if (!process.env.SKIP_BUILD) {
  const build = run('npm', ['run', 'build:lean'], { shell: true });
  if (build !== 0) process.exit(build);
}

run('node', ['scripts/export-forum-gsc-tracker.mjs']);
run('npm', ['run', 'verify:integrations'], { shell: true });
run('npm', ['run', 'seo:meta'], { shell: true });

console.log('\nNext after deploy:');
console.log('  npm run seo:postdeploy   # smoke + Bing ping + IndexNow');
console.log('  GSC/Bing UI: submit https://buywarframecheats.net/sitemap-index.xml (once property verified)');