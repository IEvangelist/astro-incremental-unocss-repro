// Builds twice with experimental.incrementalBuild. Between builds only src/pages/index.astro
// changes: it gains a new UnoCSS utility class. /reference/alpha/ has an unchanged cacheKey and
// unchanged sources, so Astro restores it from the cache. UnoCSS emits one shared stylesheet whose
// content (and hashed filename) changed, so the restored page links a file the build no longer emits.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const sheets = (file) =>
  [...readFileSync(file, 'utf8').matchAll(/href="\/(_astro\/[^"]+\.css)"/g)].map((m) => m[1]);
const build = () => execSync('node node_modules/astro/bin/astro.mjs build', { stdio: 'pipe' }).toString();
const home = (classes) => writeFileSync('src/pages/index.astro', `<p class="${classes}">home</p>\n`);

rmSync('dist', { recursive: true, force: true });
rmSync('node_modules/.astro', { recursive: true, force: true });
home('c-red');

build();
console.log('build 1  /index.html        ->', sheets('dist/index.html'));
console.log('build 1  /reference/alpha/  ->', sheets('dist/reference/alpha/index.html'));

home('c-red c-blue');
const log = build();
console.log('build 2  /index.html        ->', sheets('dist/index.html'));
console.log('build 2  /reference/alpha/  ->', sheets('dist/reference/alpha/index.html'));
for (const sheet of sheets('dist/reference/alpha/index.html')) {
  console.log(`         dist/${sheet} exists? ${existsSync(`dist/${sheet}`)}`);
}
console.log('build 2 log mentions restored pages:', /restored/i.test(log));

home('c-red');
