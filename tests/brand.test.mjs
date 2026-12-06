// Run with:  node --test      (from the repository root; Node 20 or newer, no install step)
// Keeps the colour system honest: WCAG contrast for every foreground/background pair the site uses, in both palettes,
// and no drift between the CSS tokens and the places the same colours are copied (logo SVGs, favicon, manifest,
// <meta name="theme-color">, the script that updates it).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const css = read('assets/css/site.css');

// The stylesheet defines two palettes, "paper" (color-scheme: light) and "ink" (color-scheme: dark), each as one rule.
const palette = (scheme) => {
  const rules = [...css.matchAll(/\{\s*color-scheme: (light|dark);([\s\S]*?)\n\}/g)].filter((m) => m[1] === scheme);
  assert.equal(rules.length, 1, `exactly one ${scheme} palette rule`);
  return Object.fromEntries([...rules[0][2].matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
};
const light = palette('light');
const dark = palette('dark');

const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// [foreground token, background token, minimum ratio, where it is used]. 4.5 for text, 3 for edges, icons and focus rings.
const PAIRS = [
  ['ink', 'bg', 4.5, 'body text'], ['ink', 'surface', 4.5, 'text on a panel'], ['ink', 'sunken', 4.5, 'text on a sunken band'],
  ['ink-2', 'bg', 4.5, 'secondary text'], ['ink-2', 'surface', 4.5, 'secondary on a panel'], ['ink-2', 'sunken', 4.5, 'secondary on a band'],
  ['ink-3', 'bg', 4.5, 'labels and hints'], ['ink-3', 'surface', 4.5, 'labels on a panel'], ['ink-3', 'sunken', 4.5, 'labels on a band'],
  ['ink-hover', 'bg', 4.5, 'hovered text'], ['bg', 'ink', 4.5, 'text on a filled button, chip or verdict'], ['bg', 'ink-hover', 4.5, 'hovered filled button'],
  ['line-strong', 'bg', 3, 'control edge'], ['line-strong', 'surface', 3, 'edge on a panel'], ['line-strong', 'sunken', 3, 'edge on a band'],
  ['focus', 'bg', 3, 'focus ring'], ['focus', 'surface', 3, 'focus ring on a panel'], ['focus', 'sunken', 3, 'focus ring on a band'],
  ['silver', 'bg', 3, 'the logo key'],
];

for (const [name, theme] of [['paper (light)', light], ['ink (dark)', dark]]) {
  test(`${name} palette: all ${PAIRS.length} colour pairs meet WCAG contrast`, () => {
    const failures = PAIRS.filter(([fg, bg, min]) => ratio(theme[fg], theme[bg]) < min)
      .map(([fg, bg, min, use]) => `${use}: ${fg} ${theme[fg]} on ${bg} ${theme[bg]} = ${ratio(theme[fg], theme[bg]).toFixed(2)}, needs ${min}`);
    assert.deepEqual(failures, []);
  });
}

test('the palettes have no hue: every token is a grey, tinted at most 12 levels towards blue (the "silver")', () => {
  for (const [name, theme] of [['light', light], ['dark', dark]]) {
    for (const [token, hex] of Object.entries(theme)) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      assert.ok(b >= r && Math.max(r, g, b) - Math.min(r, g, b) <= 12, `${name} --${token} ${hex} is a neutral or slightly cool grey`);
    }
  }
});

test('the hero stage is the dark palette\'s black', () => {
  const stage = css.match(/--stage:\s*(#[0-9A-Fa-f]{6})/)?.[1].toUpperCase();
  const rgb = css.match(/--stage-rgb:\s*(\d+) (\d+) (\d+)/)?.slice(1).map(Number);
  assert.equal(stage, dark.bg);
  assert.deepEqual(rgb, [1, 3, 5].map((i) => parseInt(dark.bg.slice(i, i + 2), 16)));
});

test('the hero takes the ink palette without any script: [data-surface="dark"] is not gated on data-theme', () => {
  const selectors = css.match(/(?:^|\n)((?::root\[data-theme="dark"\],\n)[\s\S]*?)\{\s*color-scheme: dark;/)?.[1] ?? '';
  assert.match(selectors, /^\[data-surface="dark"\],$/m, 'a bare [data-surface="dark"] selector sits in the ink palette rule');
  assert.match(read('index.html'), /<section class="hero" data-surface="dark"/);
});

test('print forces every palette token to a paper value, so nothing prints pale on white or relies on a dark ground', () => {
  const print = css.slice(css.indexOf('@media print'));
  assert.ok(print.length > 20, 'a print block exists');
  const palette = css.match(/color-scheme: light;([\s\S]*?)\n\}/)[1];
  const tokens = [...palette.matchAll(/--([\w-]+):/g)].map((m) => m[1]).filter((n) => n !== 'mark');
  assert.ok(tokens.length >= 11, 'read the palette tokens: ' + tokens.join(', '));
  for (const n of tokens) assert.match(print, new RegExp('--' + n + ':[^;]+!important'), `--${n} is forced in print`);
  assert.match(print, /\.logo--light \{ display: block !important; \}/, 'the light-ground logo prints');
  assert.match(print, /\.logo--dark \{ display: none !important; \}/, 'the on-dark logo does not');
});

test('the focus ring is a palette token and is at least 2px', () => {
  assert.match(css, /:focus-visible\s*\{\s*outline:\s*2px solid var\(--focus\)/);
});

// ---- the same colours, copied elsewhere ---------------------------------------------------------------
const fills = (svgFile) => [...read(svgFile).matchAll(/fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase());

test('logo SVGs use exactly the CSS palette colours', () => {
  for (const f of ['elkaeron-symbol.svg', 'elkaeron-logo.svg']) {
    const used = new Set(fills(`assets/brand/${f}`));
    assert.ok(used.has(light.ink) && used.has(light.silver), `${f}: body and key match --ink and --silver of the paper palette`);
  }
  for (const f of ['elkaeron-symbol-on-dark.svg', 'elkaeron-logo-on-dark.svg']) {
    const used = new Set(fills(`assets/brand/${f}`));
    assert.ok(used.has(dark.ink) && used.has(dark.silver), `${f}: body and key match --ink and --silver of the ink palette`);
  }
});

test('favicon.svg follows the colour scheme with the CSS palette colours', () => {
  const svg = read('assets/icons/favicon.svg').toUpperCase();
  for (const hex of [light.ink, light.silver, dark.ink, dark.silver]) assert.ok(svg.includes(hex), `favicon uses ${hex}`);
});

test('the mono logos really are one colour', () => {
  assert.deepEqual([...new Set(fills('assets/brand/elkaeron-logo-mono-black.svg'))], ['#000000']);
  assert.deepEqual([...new Set(fills('assets/brand/elkaeron-logo-mono-white.svg'))], ['#FFFFFF']);
});

test('every logo SVG is scalable, transparent and carries one accessible name', () => {
  for (const f of ['logo', 'logo-on-dark', 'logo-mono-black', 'logo-mono-white', 'symbol', 'symbol-on-dark', 'symbol-mono-black', 'symbol-mono-white']) {
    const svg = read(`assets/brand/elkaeron-${f}.svg`);
    assert.match(svg, /viewBox="0 0 \d+ \d+"/, `${f}: viewBox`);
    assert.doesNotMatch(svg, /<rect[^>]*width="100%"|<image|\swidth="\d+"\s+height="\d+"/, `${f}: no background rect, raster or fixed size`);
    assert.equal((svg.match(/<title/g) || []).length, 1, `${f}: one <title>`);
  }
});

test('theme-color, the manifest and the theme script all use the palette backgrounds', () => {
  const metas = [...read('index.html').matchAll(/<meta name="theme-color" content="(#[0-9A-Fa-f]{6})" media="\(prefers-color-scheme: (light|dark)\)">/g)].map((m) => [m[2], m[1].toUpperCase()]);
  assert.deepEqual(Object.fromEntries(metas), { light: light.bg, dark: dark.bg });
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const key of ['theme_color', 'background_color']) assert.equal(manifest[key].toUpperCase(), dark.bg, `manifest ${key}`);
  const m = read('assets/js/main.js').match(/light:\s*'(#[0-9A-Fa-f]{6})',\s*dark:\s*'(#[0-9A-Fa-f]{6})'/);
  assert.ok(m, 'main.js sets the theme-color meta from a { light, dark } pair');
  assert.deepEqual([m[1].toUpperCase(), m[2].toUpperCase()], [light.bg, dark.bg]);
});

test('headings that are styled as labels keep the label size in Arabic', () => {
  // The Arabic block scales every h1 and h2 for display type. A heading that is really a label (a footer column, the
  // Method page's contents) would be blown up to 52 px by that rule unless it has its own override under :lang(ar).
  const rule = css.match(/\/\* the label:[\s\S]*?\*\/\s*([^{}]+)\{/);
  assert.ok(rule, 'the label rule is found');
  const headings = rule[1].split(',').map((s) => s.trim()).filter((s) => /\bh[1-4]$/.test(s));
  assert.ok(headings.length >= 3, `label-styled headings found: ${headings.join(' | ')}`);
  for (const sel of headings) assert.ok(css.includes(`:lang(ar) ${sel}`), `${sel} needs an override under :lang(ar)`);
});
