// Run with:  node --test      (from the repository root; Node 20 or newer, no install step)
// Keeps the page's claims tied to the code: the numbers in the hero strip are read back from the built HTML and
// compared with the rule engine, the form's own options and the scripts. A claim that drifts fails here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { evaluate, readValues, PRESETS } from '../assets/js/fitcheck.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');

const heroNumbers = () => {
  const strip = html.match(/<ul class="hero-spec">([\s\S]*?)<\/ul>/)?.[1];
  assert.ok(strip, 'the hero spec strip exists');
  return [...strip.matchAll(/<b class="spec-v num">(\d+)<\/b>/g)].map((m) => +m[1]);
};
const optionsOf = (name) => {
  const sel = html.match(new RegExp(`<select[^>]*name="${name}"[^>]*>([\\s\\S]*?)</select>`))?.[1];
  assert.ok(sel, `select ${name} exists`);
  return [...sel.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]);
};

test('hero strip: the number of checks is the number the engine runs', () => {
  const engine = evaluate(readValues(PRESETS.fits).values).checks.length;
  assert.equal(heroNumbers()[0], engine);
});

test('hero strip: sockets and memory generations are the ones the form offers', () => {
  const [, sockets, memory] = heroNumbers();
  assert.equal(sockets, optionsOf('cpuSocket').length);
  assert.deepEqual(optionsOf('cpuSocket'), optionsOf('boardSocket'), 'CPU and board offer the same sockets');
  assert.equal(memory, optionsOf('ramType').length);
});

test('hero strip: "0 network requests" - the tool code makes none', () => {
  assert.equal(heroNumbers()[3], 0);
  const code = read('assets/js/fitcheck.js');
  for (const api of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'import(']) {
    assert.ok(!code.includes(api), `fitcheck.js does not use ${api}`);
  }
});

test('the base path is the repository the site is served from', () => {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical, 'https://mo7amedxv.github.io/elkaeron-v2/');
  assert.ok(read('sitemap.xml').includes('https://mo7amedxv.github.io/elkaeron-v2/method.html'));
  assert.ok(read('assets/js/fitcheck.js').includes('https://mo7amedxv.github.io/elkaeron-v2/'), 'the copied summary links to this site');
  for (const f of ['index.html', 'method.html', 'privacy.html', '404.html', 'sitemap.xml', 'README.md']) {
    assert.ok(!/mo7amedxv\.github\.io\/elkaeron\//.test(read(f)), `${f} has no link to the old /elkaeron/ path`);
  }
});

test('every asset the pages reference exists, and the hero image has alt text', () => {
  for (const f of ['index.html', 'method.html', 'privacy.html', '404.html']) {
    const paths = new Set(read(f).match(/assets\/[\w./-]+\.(?:avif|webp|png|svg|ico|woff2|css|js)/g) ?? []);
    assert.ok(paths.size > 3, `${f} references assets`);
    for (const p of paths) readFileSync(path.join(root, p));   // throws if it is missing
  }
  const img = html.match(/<img src="assets\/img\/hero-[^>]*>/)?.[0];
  assert.ok(img, 'the hero image exists');
  assert.match(img, /alt="Illustration: /);
  assert.match(img, /data-i18n-attr="alt:hero\.alt"/);
});

test('every Latin-script character the pages and scripts can show is in the font subset', () => {
  // brand/build_fonts.py keeps only these characters. One that is missing would fall back to a system font on screen.
  const src = read('brand/build_fonts.py');
  const line = src.match(/^UNICODES = (.*)$/m)[1];
  const range = line.match(/range\((0x[0-9A-Fa-f]+), (0x[0-9A-Fa-f]+)\)/);
  const covered = new Set();
  for (let c = Number(range[1]); c < Number(range[2]); c++) covered.add(c);
  for (const m of line.slice(line.indexOf('[')).matchAll(/0x[0-9A-Fa-f]+/g)) covered.add(Number(m[0]));

  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00A0', middot: '\u00B7', times: '\u00D7', copy: '\u00A9', mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', rsquo: '\u2019', lsquo: '\u2018', ldquo: '\u201C', rdquo: '\u201D', minus: '\u2212', bull: '\u2022' };
  const decode = (s) => s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => named[n] ?? m)
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const arabicScript = (c) => (c >= 0x600 && c <= 0x6FF) || (c >= 0x750 && c <= 0x77F) || (c >= 0xFB50 && c <= 0xFDFF) || (c >= 0xFE70 && c <= 0xFEFF);
  const bidiMarks = new Set([0x200E, 0x200F, 0x061C, 0x200C, 0x200D]);   // invisible; they have no glyph to draw

  const files = ['index.html', 'method.html', 'privacy.html', '404.html', 'sign-in.html', 'sign-up.html', 'forgot-password.html', 'reset-password.html', 'account.html', 'assets/js/fitcheck.js', 'assets/js/i18n.js', 'assets/js/main.js', 'assets/js/ar.js', 'assets/js/auth/messages.js'];
  const missing = new Map();
  for (const f of files) {
    for (const ch of decode(read(f))) {
      const c = ch.codePointAt(0);
      if (c < 0x20 || covered.has(c) || arabicScript(c) || bidiMarks.has(c)) continue;
      if (!missing.has(ch)) missing.set(ch, new Set());
      missing.get(ch).add(f);
    }
  }
  const report = [...missing].map(([ch, fs]) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} ${JSON.stringify(ch)} in ${[...fs].join(', ')}`);
  assert.deepEqual(report, [], 'characters outside the font subset (add them in brand/build_fonts.py, or replace them with an SVG icon)');
});
