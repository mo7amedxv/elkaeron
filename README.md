# elKaeron

A PC-building toolkit in early development.

Today it has one working piece: a **fit check** that compares the specs you type in (socket, memory type and slots, board size, graphics card length, cooler height and power headroom) and lists every check it ran and every check it could not. The other tools are named on the site and labelled **Planned**. The four example builds use illustrative numbers and say so. There is no parts database yet.

**Live site:** <https://mo7amedxv.github.io/elkaeron-v2/>

## Status

| Tool | Label | Notes |
|---|---|---|
| Fit check | **Partial** | Seven checks on numbers you enter. No parts database behind it. |
| Theme and language | **Working** | Light and dark. English and Arabic with right-to-left layout. The Arabic is a first translation and **needs review by a native speaker**. |
| Optional accounts (sign up, sign in, password reset, profile) | **Partial** | Off until a Supabase project is configured. Tested against a stand-in server and local PostgreSQL, not yet a live project. See [`docs/accounts.md`](docs/accounts.md). |
| PC builder, hardware specs, bottleneck analysis, performance estimates, build comparison, benchmark insights, price snapshots | **Planned** | Not built. |

A label moves up only after the tool has been tested. The rules behind the fit check are on the site's [Method page](method.html) and in [`assets/js/fitcheck.js`](assets/js/fitcheck.js).

## The look

Black (`#08090A`), white (`#F3F4F5`) and the greys between them, in two palettes: ink and paper. Colour never carries a state. A verdict is told apart by its outline, its hatching, its icon and its words, so it reads the same in print, in forced-colours mode and for anyone who cannot tell hues apart. Archivo sets the headings and text, Martian Mono the labels and numbers, and IBM Plex Sans Arabic the Arabic. The hero picture is a procedural render with no photograph and no vendor marks in it.

The decisions and the evidence behind them are in [`docs/brand-strategy.md`](docs/brand-strategy.md).

## Run it locally

It is a static site. Serving it needs no build step and no install. Served like this, accounts are off; to try them, see [`docs/accounts.md`](docs/accounts.md).

```sh
python3 -m http.server 4173
# open http://localhost:4173/
```

Any static server works. `404.html` uses root-absolute paths under `/elkaeron-v2/`, so it renders fully only where the site is mounted at that path, which is how GitHub Pages serves it. To see the same path locally:

```sh
mkdir -p /tmp/pages && ln -sfn "$PWD" /tmp/pages/elkaeron-v2
python3 -m http.server 4173 -d /tmp/pages
# open http://localhost:4173/elkaeron-v2/
```

## Test

```sh
npm test      # or: node --test
```

Needs Node 20 or newer (run on Node 22). There is nothing to install. The database tests also need the PostgreSQL server programs (`initdb`, `pg_ctl`, `psql`); without them they are skipped, unless `REQUIRE_DB_TESTS=1`. The 79 tests cover:

- the fit-check rules: thresholds, skipped inputs, invalid numbers, and the four example builds (`tests/fitcheck.test.mjs`, 16 tests)
- English and Arabic: every key present, every `{placeholder}` matching, no orphan keys, all internal links and fragments resolving (`tests/i18n.test.mjs`, 6)
- the colour system: WCAG contrast for every foreground and background pair in both palettes, no drift between the CSS colours and the logo SVGs, favicon, manifest and `theme-color`, and a print stylesheet that forces every token, and label-styled headings that keep their size in Arabic (`tests/brand.test.mjs`, 13)
- the site: each number in the home page's strip is tied to the code that makes it true, the base path matches this repository, every referenced asset exists, and every character the pages can show is in the font subset (`tests/site.test.mjs`, 6)
- authentication: sign up, verification, sign in and out, persistent sessions, password reset, profile requests and error handling, against a fake server (`tests/auth.test.mjs`)
- access control: the migration on a real PostgreSQL server, including unauthorised reads and writes (`tests/db.test.mjs`)
- configuration and publishing: no credentials in the repository, privileged keys refused, account pages locked down (`tests/security.test.mjs`)

Browser-level checks were run with Playwright and axe-core: accessibility, layout at several widths in both languages and both themes, keyboard focus, reduced motion, forced colours, print and privacy. Those scripts are not part of this repository. The results, and what was not tested, are summarised in [`docs/brand-strategy.md`](docs/brand-strategy.md#11-quality-evidence).

## Change things

The HTML pages and the Arabic dictionary are generated, so edit the source and rebuild:

```sh
python3 src/build.py     # standard library only; run on Python 3.11
node --test
npm ci && npm run bundle # only after changing a Supabase package version
```

| To change | Edit |
|---|---|
| Any page text, English or Arabic | `src/strings.py` (and `src/strings_js.py` for text the scripts build in the browser) |
| Page structure | `src/build.py` |
| Styling, colour tokens | `assets/css/site.css` |
| Fit-check rules or result wording | `assets/js/fitcheck.js` |
| Account behaviour or messages | `assets/js/auth/` |
| Database tables and access rules | a new file in `supabase/migrations/` |
| The logo, app icons, fonts, hero picture and social image | the scripts in `brand/`; see [`brand/README.md`](brand/README.md) |

Do not edit the HTML pages, `sitemap.xml`, `assets/js/ar.js`, `assets/js/lib/supabase.js`, the SVGs in `assets/brand/`, the files in `assets/icons/`, the two Latin fonts or the hero images by hand; the next build overwrites them. The generated files are committed. Deploying runs `scripts/make-site.mjs`, which copies them to `dist/` and adds the Supabase settings.

## Layout

```
index.html  method.html  privacy.html  404.html   generated pages
sign-in.html  sign-up.html  forgot-password.html  reset-password.html  account.html
manifest.webmanifest  sitemap.xml  .nojekyll
assets/
  css/site.css            the only stylesheet: tokens, components, Arabic, motion, print
  js/                     fitcheck.js (rules + UI), i18n.js, theme-init.js, main.js, ar.js (generated),
                          config.js, account-link.js, auth/, lib/ (bundled Supabase client)
  brand/                  logo set: lockup, symbol, on-dark, mono, app icon (SVG)
  icons/                  favicon.svg, favicon.ico, touch and install icons
  fonts/                  Archivo, Martian Mono, IBM Plex Sans Arabic (WOFF2) + licences
  img/                    the hero still (AVIF, WebP; 2400 and 1200 px) and og-image.jpg, 1200 × 630
src/                      page generator and all site copy
brand/                    generators for the logo, icons, fonts and hero picture (see its README)
tests/                    node --test suites
supabase/migrations/      database schema and access rules
scripts/                  bundle-supabase.mjs, make-site.mjs
.env.example              the two settings accounts need
.github/workflows/        test and deploy
docs/brand-strategy.md    brand, design and content decisions, and the evidence for them
docs/accounts.md          Supabase setup, deployment and account decisions
```

## Privacy

The site has no analytics and sets no cookies. Without an account it stores only the visitor's theme and language choice in local storage, once they have changed one (plus a temporary verification code if they ask for a confirmation or reset email), and the public pages make no request to Supabase. The fit check runs in the browser and sends nothing anywhere. An optional account stores an email address, a password hash, sign-in records and the profile fields with Supabase; the session is kept in local storage. The fonts are served from this site. GitHub Pages, which hosts the site, may log technical data such as IP addresses; the [Privacy page](privacy.html) says so.

## Licence

No licence has been chosen for the code yet, so by default all rights are reserved. The bundled fonts are under the SIL Open Font License 1.1 (see [`assets/fonts/LICENSE.txt`](assets/fonts/LICENSE.txt)). The bundled Supabase client is MIT-licensed (see [`assets/js/lib/LICENSE.txt`](assets/js/lib/LICENSE.txt)).

## Feedback

Tell us what is wrong, especially a fit-check result you think is incorrect, on [Discord](https://discord.gg/J9uQvRkrba) or in a [GitHub issue](https://github.com/mo7amedxv/elkaeron-v2/issues).
