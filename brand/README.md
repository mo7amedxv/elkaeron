# Brand sources

Everything the site ships from `assets/brand/`, `assets/icons/`, `assets/fonts/` (the two Latin fonts) and `assets/img/` comes from a script in this folder. Change the numbers in the script and run it again; never edit the output.

| Script | Writes | Needs |
|---|---|---|
| `build_logo.py` | the nine SVGs in `assets/brand/`, `assets/icons/favicon.svg`, the five icon sources in `brand/sources/` | Python 3, `fonttools`, `shapely` |
| `export_icons.mjs` | `assets/icons/*.png` and `favicon.ico` | Node, `sharp` |
| `build_fonts.py` | `assets/fonts/archivo-latin-var.woff2`, `martian-mono-latin-var.woff2` | Python 3, `fonttools`, `brotli`, two Fontsource packages |
| `hero/render.mjs`, `hero/encode.mjs` | `assets/img/hero-{2400,1200}.{avif,webp}` | Node, `three`, `playwright` with Chromium, `sharp` |
| `hero/og.mjs` | `assets/img/og-image.jpg` | the same as the hero |

Each one was run again from the source in this folder and gave the shipped files back byte for byte. The one exception is the 3D render itself (see [The hero still](#the-hero-still)), which matches to within rounding.

## Logo

```sh
pip install fonttools shapely
python3 brand/build_logo.py
```

`brand_lib.py` holds the geometry: the symbol, the custom `l` and `K`, the lockup and the app icon. The numbers are at the top of `build_logo.py`. The construction and the rules for using the logo are in [`docs/brand-strategy.md`](../docs/brand-strategy.md#7-logo).

`InstrumentSans-640.ttf` is a static, glyph-subset instance of Instrument Sans at weight 640. The wordmark's letters are taken from its outlines, so the logo files need no font. It is not served to visitors. Instrument Sans is licensed under the SIL Open Font License 1.1; the notice is in [`assets/fonts/LICENSE.txt`](../assets/fonts/LICENSE.txt).

## Icons

```sh
npm i --no-save sharp
node brand/export_icons.mjs        # or: SHARP_PATH=/path/to/sharp node brand/export_icons.mjs
```

It rasterises `brand/sources/*.svg` (written by `build_logo.py`): the app icon at 180, 192 and 512 px, a maskable 512 px version, and the small-size symbol at 16, 32 and 48 px for `favicon.ico`.

## Fonts

```sh
pip install fonttools brotli
npm i --no-save @fontsource-variable/archivo @fontsource-variable/martian-mono
FONTSOURCE=node_modules python3 brand/build_fonts.py
```

Archivo (display and text) and Martian Mono (labels, numbers) are cut down to the weight and width range the site uses, and to the characters in `UNICODES` at the top of the script. A character outside that list would fall back to a system font, so `tests/site.test.mjs` checks every character in the pages and scripts against it. If a new string needs one more, add it to the list and rebuild. The arrows, ticks and comparison signs the fonts do not have are drawn as SVG icons, never typed.

IBM Plex Sans Arabic (400 and 600) is shipped as published and is not built here.

## The hero still

The picture behind the home page's headline is not a photograph. It is a procedural three.js scene (`hero/hero.mjs`): a CPU hovering over its socket, lit with soft strips in black and white. Its textures are generated in code too, so it loads no outside file, and it carries no vendor marks, which is why the page can use it.

```sh
npm i --no-save three@0.187.0 playwright sharp && npx playwright install chromium
node brand/hero/render.mjs hero.png "$(cat brand/hero/hero.json)"
node brand/hero/encode.mjs hero.png     # hero-2400 and hero-1200, AVIF and WebP
node brand/hero/og.mjs hero.png         # the social-sharing image
```

- `hero.json` holds the options of the shipped image: camera angle, depth of field, exposure and grain.
- The scene needs WebGL2. Without a GPU the script selects the software rasteriser, and 2400 × 1350 at 1.5× supersampling takes about 40 seconds.
- The render is not bit-exact. Rendering `hero.json` again from a clean checkout gave 98.5% of the image's 9.72 million colour samples identical to the shipped render. Almost all of the rest differ by one level out of 255; 4,565 differ by more than one, and none by more than 9. That is the software rasteriser's rounding, not a different picture. `encode.mjs` and `og.mjs` are exact only for a given render, so a fresh render gives files a few bytes different from the shipped ones.
- `encode.mjs` is exact. Given the shipped render it reproduced all four files, and `og.mjs` the social image, byte for byte (`sharp` 0.35.6, libvips 8.18.8). The AVIF files are 10-bit with full-resolution colour. At 8 bits, or with subsampled colour, this near-black image shows a cool tint and vertical streaks.
- `hero.png` is written to the folder you run it from and is ignored by Git.
