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
SYM = symbol_paths(xa=58, d=18, ym=50, g=7, R=22)           # seam position, notch depth, gap, corner radius (100-unit box)
SYM_SMALL = symbol_paths(xa=58, d=20, ym=50, g=8.5, R=22)   # wider gap and deeper notch for 16 to 32 px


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
    '<style>.b{fill:#0B5C63}.m{fill:#5346CE}@media (prefers-color-scheme:dark){.b{fill:#6FCBD3}.m{fill:#A8A4F5}}</style>'
    f'<path class="b" d="{SYM_SMALL[0]}"/><path class="m" d="{SYM_SMALL[1]}"/></svg>'))
print('wrote 9 files to assets/brand and assets/icons/favicon.svg; lockup is %.3f times as wide as the symbol is tall' % (width / SYM_H))
