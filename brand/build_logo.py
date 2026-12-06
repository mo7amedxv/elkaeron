"""Regenerates the elKaeron logo set from geometry: assets/brand/*.svg and assets/icons/favicon.svg.

    pip install fonttools shapely
    python3 brand/build_logo.py

Never edit the exported SVGs by hand; change the numbers here and run this again. The numbers are documented in
docs/brand-strategy.md. The PNG and ICO files in assets/icons/ are raster exports of the same geometry (the app icon at
180, 192 and 512 px, and the symbol drawn for small sizes at 16, 32 and 48 px for favicon.ico); they are not
produced by this script.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from brand_lib import *  # noqa: E402,F401,F403

ROOT = os.path.dirname(HERE)
B = os.path.join(ROOT, 'assets', 'brand')
I = os.path.join(ROOT, 'assets', 'icons')

word = Word(kmode='notch', gap=44, tip_x=202)                # seam gap and notch depth of the K, in wordmark units
SYM = symbol_paths(xa=58, d=18, ym=50, g=7, R=3, ch=16)         # seam position, notch depth, gap, corner radius, pin-1 chamfer (100-unit box)
SYM_SMALL = symbol_paths(xa=58, d=20, ym=50, g=8.5, R=3, ch=18) # wider gap, deeper notch and a bigger chamfer for 16 to 32 px


def write(path, text):
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)


os.makedirs(B, exist_ok=True)
os.makedirs(I, exist_ok=True)

# the set: primary (light backgrounds), on-dark, mono-black, mono-white; each as lockup and as standalone symbol
for suffix, palette in {'': 'light', '-on-dark': 'dark', '-mono-black': 'black', '-mono-white': 'white'}.items():
    svg, width = lockup_svg(word, PAL[palette], SYM)
    write(os.path.join(B, f'elkaeron-logo{suffix}.svg'), svg)
    write(os.path.join(B, f'elkaeron-symbol{suffix}.svg'), symbol_svg(PAL[palette], SYM))

write(os.path.join(B, 'elkaeron-app-icon.svg'), app_icon_svg(scale=0.62, rx=0, sym=SYM))

# the favicon follows the browser's colour scheme
write(os.path.join(I, 'favicon.svg'), (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
    '<style>.b{fill:#0A0B0C}.m{fill:#868A90}@media (prefers-color-scheme:dark){.b{fill:#F3F4F5}.m{fill:#9CA0A6}}</style>'
    f'<path class="b" d="{SYM_SMALL[0]}"/><path class="m" d="{SYM_SMALL[1]}"/></svg>'))
# sources for the raster icons (assets/icons/*.png and favicon.ico); brand/export_icons.mjs rasterises these
S = os.path.join(HERE, 'sources')
os.makedirs(S, exist_ok=True)
write(os.path.join(S, 'icon-180.svg'), app_icon_svg(0.62, rx=0, sym=SYM, size=180))
write(os.path.join(S, 'icon-192.svg'), app_icon_svg(0.62, rx=44, sym=SYM, size=192))
write(os.path.join(S, 'icon-512.svg'), app_icon_svg(0.62, rx=112, sym=SYM, size=512))
write(os.path.join(S, 'icon-maskable.svg'), app_icon_svg(0.50, rx=0, sym=SYM, size=512))
write(os.path.join(S, 'icon-small.svg'), app_icon_svg(0.80, rx=0, sym=SYM_SMALL, size=100))   # 16, 32 and 48 px frames of favicon.ico

print('wrote 9 files to assets/brand and assets/icons/favicon.svg, plus 5 icon sources in brand/sources; lockup is %.3f times as wide as the symbol is tall' % (width / SYM_H))
