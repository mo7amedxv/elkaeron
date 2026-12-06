"""Builds the two Latin web fonts in assets/fonts/ from the variable fonts published by Fontsource (SIL OFL 1.1).

    pip install fonttools brotli
    npm i --no-save @fontsource-variable/archivo @fontsource-variable/martian-mono
    FONTSOURCE=node_modules python3 brand/build_fonts.py

Each font keeps only the variable range the site uses and only the characters the site's text uses, which is why
the files are a fraction of the originals. Archivo: weight 300 to 600, width 100 to 125. Martian Mono: weight 300
to 600, width 87.5 to 112.5. The Arabic faces (IBM Plex Sans Arabic 400 and 600) are shipped as published.
"""
import os
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('FONTSOURCE', 'node_modules')
OUT = os.path.join(ROOT, 'assets', 'fonts')

# Basic Latin, no-break space, copyright, guillemets (the Arabic text quotes with them), middle dot, multiplication sign,
# minus, dashes, quotes, bullet, ellipsis
UNICODES = list(range(0x20, 0x7F)) + [0xA0, 0xA9, 0xAB, 0xB7, 0xBB, 0xD7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2212]
FEATURES = ['kern', 'liga', 'ccmp', 'mark', 'mkmk', 'tnum', 'pnum', 'lnum', 'zero']

JOBS = [
    ('@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'archivo-latin-var.woff2', {'wght': (300, 600), 'wdth': (100, 125)}),
    ('@fontsource-variable/martian-mono/files/martian-mono-latin-standard-normal.woff2', 'martian-mono-latin-var.woff2', {'wght': (300, 600), 'wdth': (87.5, 112.5)}),
]

for rel, name, limits in JOBS:
    font = TTFont(os.path.join(SRC, rel), recalcTimestamp=False)   # keep head.modified, so a rebuild gives the same bytes
    instancer.instantiateVariableFont(font, limits, inplace=True)
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = FEATURES
    opts.hinting = False
    opts.notdef_outline = True
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]   # 0 is the copyright notice; the OFL asks for it to travel with the font
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=UNICODES)
    sub.subset(font)
    path = os.path.join(OUT, name)
    subset.save_font(font, path, opts)
    f = TTFont(path)
    axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in f['fvar'].axes}
    print(f"{name}: {os.path.getsize(path) / 1024:.1f} KB, {len(f.getGlyphOrder())} glyphs, axes {axes}")
