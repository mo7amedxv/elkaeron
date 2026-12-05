// Run with:  node --test      (from the repository root; Node 20 or newer, no install step)
// Keeps the colour system honest: WCAG contrast for every foreground/background pair the site uses, in both themes,
// and no drift between the CSS tokens and the places the same colours are copied (logo SVGs, favicon, manifest, <meta>).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const css = read('assets/css/site.css');

const block = (selector) => {
  const start = css.indexOf(`\n${selector} {`);
  assert.ok(start >= 0, `found ${selector} in site.css`);
  return css.slice(start, css.indexOf('\n}', start));
};
const tokens = (b) => Object.fromEntries([...b.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
const light = tokens(block(':root'));
const dark = { ...light, ...tokens(block(':root[data-theme="dark"]')) };

const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// [foreground token, background token, minimum ratio, where it is used]. 4.5 for text, 3 for edges, icons and focus rings.
const PAIRS = [
  ['ink', 'bg', 4.5, 'body text'], ['ink', 'surface', 4.5, 'text on a panel'], ['ink', 'sunken', 4.5, 'text on a sunken band'],
  ['ink-2', 'bg', 4.5, 'secondary text'], ['ink-2', 'surface', 4.5, 'secondary on a panel'], ['ink-2', 'sunken', 4.5, 'secondary on a band'],
  ['ink-3', 'bg', 4.5, 'tertiary text'], ['ink-3', 'surface', 4.5, 'tertiary on a panel'], ['ink-3', 'sunken', 4.5, 'tertiary on a band'],
  ['primary', 'bg', 4.5, 'links'], ['primary', 'surface', 4.5, 'primary on a panel'], ['primary', 'sunken', 4.5, 'primary on a band'],
  ['on-primary', 'primary', 4.5, 'primary button'], ['primary-hover', 'bg', 4.5, 'link hover'],
  ['iris', 'bg', 4.5, 'iris text'], ['iris', 'sunken', 4.5, 'iris on a band'],
  ['primary', 'primary-tint', 4.5, 'Partial chip'], ['iris', 'iris-tint', 4.5, 'Simulated chip'], ['ink', 'iris-tint', 4.5, 'example note'],
  ['pass-fg', 'pass-bg', 4.5, 'Fits chip'], ['warn-fg', 'warn-bg', 4.5, 'Verify chip'], ['fail-fg', 'fail-bg', 4.5, 'Conflict chip'],
  ['unk-fg', 'unk-bg', 4.5, 'Not checked chip'], ['ink-2', 'unk-bg', 4.5, 'Planned chip'],
  ['fail-fg', 'surface', 4.5, 'field error'], ['pass-fg', 'surface', 4.5, 'pass icon'], ['warn-fg', 'surface', 4.5, 'warning icon'],
  ['line-strong', 'bg', 3, 'control edge'], ['line-strong', 'surface', 3, 'dashed chip edge'], ['line-strong', 'sunken', 3, 'edge on a band'],
  ['iris', 'surface', 3, 'focus ring on a panel'], ['iris', 'sunken', 3, 'focus ring on a band'], ['iris', 'bg', 3, 'focus ring'],
  ['bg', 'ink', 4.5, 'selected preset'],
];

for (const [name, theme] of [['light', light], ['dark', dark]]) {
  test(`${name} theme: all ${PAIRS.length} colour pairs meet WCAG contrast`, () => {
    const failures = PAIRS.filter(([fg, bg, min]) => ratio(theme[fg], theme[bg]) < min)
      .map(([fg, bg, min, use]) => `${use}: ${fg} ${theme[fg]} on ${bg} ${theme[bg]} = ${ratio(theme[fg], theme[bg]).toFixed(2)}, needs ${min}`);
    assert.deepEqual(failures, []);
  });
}

test('the focus ring is the iris token in both themes', () => {
  assert.match(css, /--focus:\s*var\(--iris\)/);
});

// ---- the same colours, copied elsewhere ---------------------------------------------------------------
const fills = (svgFile) => [...read(svgFile).matchAll(/fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase());

test('logo SVGs use exactly the CSS brand colours', () => {
  for (const f of ['elkaeron-symbol.svg', 'elkaeron-logo.svg']) {
    const used = new Set(fills(`assets/brand/${f}`));
    assert.ok(used.has(light.primary) && used.has(light.iris), `${f}: light body and key match --primary and --iris`);
    if (f === 'elkaeron-logo.svg') assert.ok(used.has(light.ink), 'the wordmark matches --ink');
  }
  for (const f of ['elkaeron-symbol-on-dark.svg', 'elkaeron-logo-on-dark.svg']) {
    const used = new Set(fills(`assets/brand/${f}`));
    assert.ok(used.has(dark.primary) && used.has(dark.iris), `${f}: dark body and key match the dark tokens`);
    if (f === 'elkaeron-logo-on-dark.svg') assert.ok(used.has(dark.ink), 'the on-dark wordmark matches the dark --ink');
  }
});

test('favicon.svg follows the colour scheme with the CSS brand colours', () => {
  const svg = read('assets/icons/favicon.svg').toUpperCase();
  for (const hex of [light.primary, light.iris, dark.primary, dark.iris]) assert.ok(svg.includes(hex), `favicon uses ${hex}`);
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

test('theme-color and the web manifest match the page tokens', () => {
  const metas = [...read('index.html').matchAll(/<meta name="theme-color" content="(#[0-9A-Fa-f]{6})"[^>]*>/g)].map((m) => m[1].toUpperCase());
  assert.ok(metas.length >= 1, 'a theme-color meta exists');
  for (const hex of metas) assert.ok([light.bg, dark.bg, light.primary].includes(hex), `theme-color ${hex} is a brand token`);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const key of ['theme_color', 'background_color']) assert.ok(Object.values(light).includes(manifest[key].toUpperCase()), `manifest ${key} ${manifest[key]} is a light token`);
});
