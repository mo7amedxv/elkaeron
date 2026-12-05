# elKaeron

A PC-building toolkit in early development.

Today it has one working piece: a **fit check** that compares the specs you type in (socket, memory type and slots, board size, graphics card length, cooler height and power headroom) and lists every check it ran and every check it could not. The other tools are named on the site and labelled **Planned**. Nothing is simulated, and there is no parts database yet.

**Live site:** <https://mo7amedxv.github.io/elkaeron/>

## Status

| Tool | Label | Notes |
|---|---|---|
| Fit check | **Partial** | Seven checks on numbers you enter. No parts database behind it. |
| Theme and language | **Working** | Light and dark. English and Arabic with right-to-left layout. The Arabic is a first translation and **needs review by a native speaker**. |
| PC builder, hardware specs, bottleneck analysis, performance estimates, build comparison, benchmark insights, price snapshots | **Planned** | Not built. |

A label moves up only after the tool has been tested. The rules behind the fit check are on the site's [Method page](method.html) and in [`assets/js/fitcheck.js`](assets/js/fitcheck.js).

## Run it locally

It is a static site with no build step and no dependencies.

```sh
python3 -m http.server 4173
# open http://localhost:4173/
```

Any static server works. `404.html` uses absolute paths under `/elkaeron/`, so it only renders correctly on GitHub Pages (or any server that mounts the site at that path).

## Test

```sh
node --test
```

Needs Node 20 or newer (run on Node 22). There is nothing to install. The 30 tests cover:

- the fit-check rules: thresholds, skipped inputs, invalid numbers, and the four example builds (`tests/fitcheck.test.mjs`)
- English and Arabic: every key present, every `{placeholder}` matching, no orphan keys, all internal links and fragments resolving (`tests/i18n.test.mjs`)
- the colour system: WCAG contrast for 34 pairs in each theme, and no drift between the CSS colours and the logo SVGs, favicon, manifest and `theme-color` (`tests/brand.test.mjs`)

Browser-level checks (accessibility with axe-core, layout at seven widths, keyboard, reduced motion, privacy) were run with Playwright during the rebuild. Those scripts are not part of this repository; the results are summarised in [`docs/brand-strategy.md`](docs/brand-strategy.md#11-quality-evidence), along with what was not tested.

## Change things

The HTML pages and the Arabic dictionary are generated, so edit the source and rebuild:

```sh
python3 src/build.py     # standard library only; run on Python 3.11
node --test
```

| To change | Edit |
|---|---|
| Any page text, English or Arabic | `src/strings.py` (and `src/strings_js.py` for text the fit check builds in the browser) |
| Page structure | `src/build.py` |
| Styling, colour tokens | `assets/css/site.css` |
| Fit-check rules or result wording | `assets/js/fitcheck.js` |
| The logo | `brand/build_logo.py` (needs `pip install fonttools shapely`) |

Do not edit `index.html`, `method.html`, `privacy.html`, `404.html`, `sitemap.xml`, `assets/js/ar.js` or the SVGs in `assets/brand/` by hand; the next build overwrites them. The generated files are committed, so deploying needs no build.

## Layout

```
index.html  method.html  privacy.html  404.html   generated pages
manifest.webmanifest  sitemap.xml  .nojekyll
assets/
  css/site.css            the only stylesheet
  js/                     fitcheck.js (rules + UI), i18n.js, theme-init.js, main.js, ar.js (generated)
  brand/                  logo set: lockup, symbol, on-dark, mono, app icon (SVG)
  icons/                  favicon.svg, favicon.ico, touch and install icons
  fonts/                  Instrument Sans, JetBrains Mono, IBM Plex Sans Arabic (WOFF2) + licences
  img/og-image.png        social sharing image, 1200 × 630
src/                      page generator and all site copy
brand/                    logo generator and the font outlines it uses
tests/                    node --test suites
docs/brand-strategy.md    brand, design and content decisions, and the evidence for them
```

## Privacy

The site has no analytics, no cookies and no accounts. It stores two values on the visitor's device, the theme and the language, in local storage. The fit check runs in the browser and sends nothing anywhere. GitHub Pages, which hosts the site, may log technical data such as IP addresses; the [Privacy page](privacy.html) says so.

## Licence

No licence has been chosen for the code yet, so by default all rights are reserved. The bundled fonts are under the SIL Open Font License 1.1 (see [`assets/fonts/LICENSE.txt`](assets/fonts/LICENSE.txt)).

## Feedback

Tell us what is wrong, especially a fit-check result you think is incorrect, on [Discord](https://discord.gg/J9uQvRkrba) or in a [GitHub issue](https://github.com/mo7amedxv/elkaeron/issues).
