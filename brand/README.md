# Logo source

`build_logo.py` draws the elKaeron logo set from geometry and writes it to `assets/brand/` and `assets/icons/favicon.svg`. `brand_lib.py` holds the geometry: the symbol, the custom `l` and `K`, the lockup and the app icon.

```sh
pip install fonttools shapely
python3 brand/build_logo.py
```

The output reproduces the committed SVGs byte for byte. Change the numbers at the top of `build_logo.py`, never the exported files. The construction numbers and the rules for using the logo are in [`docs/brand-strategy.md`](../docs/brand-strategy.md#7-logo).

`InstrumentSans-640.ttf` is a static, glyph-subset instance of Instrument Sans at weight 640. The wordmark's letters are taken from its outlines. Instrument Sans is licensed under the SIL Open Font License 1.1; the notice and licence text are in [`assets/fonts/LICENSE.txt`](../assets/fonts/LICENSE.txt).

The PNG and ICO files in `assets/icons/` are raster exports of this geometry (the app icon at 180, 192 and 512 px, and the small-size symbol at 16, 32 and 48 px for `favicon.ico`). This script does not produce them.
