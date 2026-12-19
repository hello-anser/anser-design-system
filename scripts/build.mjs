import { build } from 'esbuild';
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'fonts'), { recursive: true });

// 1. JS bundle — ESM, React external. `Modal` holds focus and the page with
// hooks (BO-982), and so does `Drawer` (BO-987), so each ships as its own
// module marked `'use client'` and the bundle imports them: a server component
// can still draw either, as the app's staff Team page draws `Modal`. `Drawer`
// imports the hold from `./modal.js`, so the page has one stack of open
// overlays. Everything else stays in the one bundle, as before.
const CLIENT_MODULES = [
  ['Modal', 'modal.js'],
  ['Drawer', 'drawer.js'],
];
// Every client module but the one being built is imported, never bundled.
const clientModules = (self) => ({
  name: 'client-modules',
  setup(b) {
    for (const [name, file] of CLIENT_MODULES) {
      if (name === self) continue;
      b.onResolve({ filter: new RegExp(`/${name}/${name}$`) }, () => ({ path: `./${file}`, external: true }));
    }
  },
});
for (const [name, file] of CLIENT_MODULES) {
  const entry = join(root, `src/components/${name}/${name}.tsx`);
  await build({
    plugins: [clientModules(name)],
    entryPoints: [entry],
    bundle: true,
    format: 'esm',
    outfile: join(dist, file),
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    jsx: 'automatic',
    target: 'es2020',
    banner: { js: "'use client';" },
  });
}
await build({
  plugins: [clientModules(null)],
  entryPoints: [join(root, 'src/index.ts')],
  bundle: true,
  format: 'esm',
  outfile: join(dist, 'index.js'),
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  jsx: 'automatic',
  target: 'es2020',
  // The supplied logo files go into the bundle byte for byte, base64, and
  // Wordmark wraps them as data URLs, so it needs no asset path in the
  // consuming app (BO-411). Base64 rather than esbuild's `dataurl`, whose
  // percent-encoding puts `%` signs and fragments of path data into the
  // page's HTML, where a copy check reads them as words.
  loader: { '.svg': 'base64' },
});

// 2. Fonts — copy the woff2 files the @font-face rules in fonts.css reference
const fontFiles = [
  ['@fontsource/figtree', [400, 500, 600, 700].map((w) => `figtree-latin-${w}-normal.woff2`)],
];
for (const [pkg, files] of fontFiles) {
  for (const f of files) {
    cpSync(join(root, 'node_modules', pkg, 'files', f), join(dist, 'fonts', f));
  }
}

// 2b. Logo files — Samir's `--a-logo` and `--a-mark` tokens name them
// relative to dist/anser.css, so they ship beside it, unchanged.
mkdirSync(join(dist, 'logo'), { recursive: true });
for (const f of readdirSync(join(root, 'src/assets/logo'))) {
  if (f.endsWith('.svg')) cpSync(join(root, 'src/assets/logo', f), join(dist, 'logo', f));
}

// 3. CSS — tokens, fonts, base, then every component stylesheet, concatenated.
// All CSS is plain (no preprocessing); URLs are written relative to dist/anser.css.
const cssParts = ['tokens.css', 'fonts.css', 'base.css'].map((f) =>
  readFileSync(join(root, 'src/styles', f), 'utf8')
);
const componentsDir = join(root, 'src/components');
for (const comp of readdirSync(componentsDir).sort()) {
  const d = join(componentsDir, comp);
  if (!statSync(d).isDirectory()) continue;
  for (const f of readdirSync(d).sort()) {
    if (f.endsWith('.css')) cssParts.push(`/* — ${comp} — */\n` + readFileSync(join(d, f), 'utf8'));
  }
}
writeFileSync(join(dist, 'anser.css'), cssParts.join('\n'));

// 4. Type declarations
execSync('npx tsc -p tsconfig.json', { cwd: root, stdio: 'inherit' });

console.log('build ok → dist/');
