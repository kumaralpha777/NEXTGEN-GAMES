// Bundle the ECHOES web game into the Android WebView assets folder.
import { build } from 'esbuild';
import { mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const www = resolve(root, 'AndroidApp/app/src/main/assets/www');
mkdirSync(www, { recursive: true });

const result = await build({
  entryPoints: [resolve(root, 'src/main.js')],
  bundle: true, format: 'iife', minify: true, target: ['es2020'],
  outfile: resolve(www, 'game.js'), legalComments: 'none', logLevel: 'info',
});
if (result.errors.length) process.exit(1);
for (const f of ['index.html', 'style.css', 'panels.css']) {
  copyFileSync(resolve(root, 'public', f), resolve(www, f));
}
for (const f of ['game.js', 'index.html', 'style.css', 'panels.css']) {
  const p = resolve(www, f);
  if (!existsSync(p)) { console.error('Missing asset', p); process.exit(1); }
  console.log(f, (statSync(p).size / 1024).toFixed(1) + ' KB');
}
console.log('Web bundle ready:', www);
