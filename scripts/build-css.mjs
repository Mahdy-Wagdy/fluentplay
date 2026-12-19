#!/usr/bin/env node
// Rebuilds the Tailwind v3 utilities inlined in index.html (<style id="tw">), so the PWA needs no CDN.
//   node scripts/build-css.mjs          → rebuild and write index.html
//   node scripts/build-css.mjs --check  → exit 1 if index.html uses classes the inlined CSS lacks
// Needs: npx (downloads tailwindcss@3 on first run).
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = join(root, 'index.html');
const html = readFileSync(htmlPath, 'utf8');
const TW_RE = /<style id="tw">[\s\S]*?<\/style>/;
if (!TW_RE.test(html)) { console.error('No <style id="tw"> block found in index.html'); process.exit(2); }

const work = mkdtempSync(join(tmpdir(), 'fp-tw-'));
try {
  // Scan the page without the 650 KB Oxford data line and without the CSS block itself
  const content = html.split('\n').filter(l => !l.includes('const OXFORD_RAW')).join('\n').replace(TW_RE, '');
  writeFileSync(join(work, 'content.html'), content);
  writeFileSync(join(work, 'tailwind.config.cjs'), `module.exports={content:[${JSON.stringify(join(work, 'content.html'))}]}`);
  writeFileSync(join(work, 'in.css'), '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
  execFileSync('npx', ['--yes', 'tailwindcss@3', '-c', join(work, 'tailwind.config.cjs'), '-i', join(work, 'in.css'), '-o', join(work, 'out.css'), '--minify'], { stdio: 'ignore' });
  const css = readFileSync(join(work, 'out.css'), 'utf8').trim();

  if (process.argv.includes('--check')) {
    const sel = c => new Set([...c.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(m => m[1]));
    const have = sel(html.match(TW_RE)[0]);
    const missing = [...sel(css)].filter(x => !have.has(x));
    if (missing.length) {
      console.error(`Inlined CSS is missing ${missing.length} class(es): ${missing.join(', ')}\nRun: node scripts/build-css.mjs`);
      process.exit(1);
    }
    console.log('Inlined CSS is up to date.');
  } else {
    writeFileSync(htmlPath, html.replace(TW_RE, `<style id="tw">${css}</style>`));
    console.log(`Inlined ${css.length} bytes of Tailwind CSS into index.html`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
