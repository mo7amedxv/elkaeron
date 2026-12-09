// Run with:  node --test      (from the repository root; Node 20 or newer, no install step)
// Guards the English <-> Arabic wiring: the HTML carries English plus data-i18n keys, assets/js/ar.js carries Arabic.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
const ar = (await import(pathToFileURL(path.join(root, 'assets/js/ar.js')).href)).default;
const fitcheck = read('assets/js/fitcheck.js');
const messages = read('assets/js/auth/messages.js');

// keys the HTML asks for
const htmlKeys = new Set();
for (const f of pages) {
  const html = read(f);
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) htmlKeys.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) m[1].split(';').forEach((pair) => htmlKeys.add(pair.split(':')[1].trim()));
}
// keys the scripts register with English text
const block = (src) => src.slice(src.indexOf('registerEn({'), src.indexOf('});', src.indexOf('registerEn({')));
const registerBlock = block(fitcheck) + block(messages);
const jsEn = Object.fromEntries([...registerBlock.matchAll(/'((?:fc|au)\.[A-Za-z0-9.]+)':\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => [m[1], m[2]]));
const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

test('every data-i18n key used in the HTML has an Arabic string', () => {
  const missing = [...htmlKeys].filter((k) => !(k in ar));
  assert.deepEqual(missing, []);
});

test('every key registered in a script has an Arabic string, with the same {placeholders}', () => {
  assert.ok(Object.keys(jsEn).length > 40, 'found the registered English strings');
  const missing = Object.keys(jsEn).filter((k) => !(k in ar));
  assert.deepEqual(missing, []);
  const mismatched = Object.keys(jsEn).filter((k) => placeholders(jsEn[k]) !== placeholders(ar[k]));
  assert.deepEqual(mismatched, []);
});

test('ar.js has no orphan keys', () => {
  const orphans = Object.keys(ar).filter((k) => !htmlKeys.has(k) && !(k in jsEn));
  assert.deepEqual(orphans, []);
});

test('no Arabic string is empty or still English-only', () => {
  const plain = (v) => v.replace(/<[^>]+>/g, '').trim();
  // a string with no Arabic letters is allowed only when it is a name or a symbol (e.g. "© 2026 elKaeron")
  const bad = Object.entries(ar).filter(([, v]) => !plain(v) || (!/[\u0600-\u06FF]/.test(plain(v)) && !/^[\s\d\u00a9\w.@-]+$/.test(plain(v))));
  assert.deepEqual(bad.map(([k]) => k), []);
});

test('every page declares English, LTR and a unique h1', () => {
  for (const f of pages) {
    const html = read(f);
    assert.match(html, /<html lang="en" dir="ltr"/, f);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${f}: exactly one h1`);
  }
});

test('internal links and fragment targets resolve', () => {
  const ids = Object.fromEntries(pages.map((f) => [f, new Set([...read(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
  const problems = [];
  for (const f of pages) {
    for (const m of read(f).matchAll(/href="([^"]+)"/g)) {
      const href = m[1];
      if (/^(https?:|mailto:|tel:|\/)/.test(href)) continue;
      const [file, frag] = href.split('#');
      const target = file === '' ? f : file;
      if (target.endsWith('.html')) { if (!ids[target]) problems.push(`${f}: ${href} -> missing page`); else if (frag && !ids[target].has(frag)) problems.push(`${f}: ${href} -> missing #${frag}`); }
      else if (file) { try { readFileSync(path.join(root, file)); } catch { problems.push(`${f}: ${href} -> missing file`); } }
    }
  }
  assert.deepEqual(problems, []);
});
