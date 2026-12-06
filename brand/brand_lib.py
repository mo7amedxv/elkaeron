"""elKaeron identity geometry: symbol, custom wordmark, lockups, app icon. All output is exact SVG path data."""
import math
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from shapely.geometry import Polygon, box
from shapely.ops import unary_union

FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "InstrumentSans-640.ttf")
CAP, XH = 720, 510
SQ2 = math.sqrt(2)

# ---- palette: black, white and silver only --------------------------------------------------------
# Ink on light grounds, white on dark grounds, silver for the key. The mono sets rely on the seam gap alone.
PAL = {
    'light': dict(body='#0A0B0C', marker='#868A90', word='#0A0B0C'),
    'dark': dict(body='#F3F4F5', marker='#9CA0A6', word='#F3F4F5'),
    'black': dict(body='#000000', marker='#000000', word='#000000'),
    'white': dict(body='#FFFFFF', marker='#FFFFFF', word='#FFFFFF'),
}


def fmt(v):
    s = f"{v:.2f}".rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


# ---- symbol -----------------------------------------------------------------------------------
def symbol_paths(xa=58, d=18, ym=50, g=7, R=3, ch=0):
    """Square split by a vertical seam carrying a 90-degree chevron notch pointing left.
    Left piece = body, right piece = key (marker). Uniform gap g measured perpendicular to every seam edge.
    R rounds the three plain corners; ch (if set) cuts the body's top-left corner at 45 degrees, the pin-1 chamfer.
    Returns (body_d, marker_d) in a 100 x 100 box."""
    h = g / 2
    y1, y2 = ym - d, ym + d
    k = h * (SQ2 - 1)
    L = [(xa - h, y1 - k), (xa - d - h * SQ2, ym), (xa - h, y2 + k)]
    Rr = [(xa + h, y1 + k), (xa - d + h * SQ2, ym), (xa + h, y2 - k)]

    def ln(pts):
        return ''.join(f"L{fmt(x)} {fmt(y)}" for x, y in pts)

    def arc(r):
        return f"A{fmt(r)} {fmt(r)} 0 0 1 "
    c0 = ch or R
    top_left = f"V{fmt(ch)}L{fmt(ch)} 0Z" if ch else f"V{fmt(R)}" + arc(R) + f"{fmt(R)} 0Z"
    body = (f"M{fmt(c0)} 0H{fmt(xa - h)}" + ln(L) + f"V100H{fmt(R)}" + arc(R) + f"0 {fmt(100 - R)}" + top_left)
    marker = (f"M{fmt(xa + h)} 0H{fmt(100 - R)}" + arc(R) + f"100 {fmt(R)}V{fmt(100 - R)}" + arc(R) + f"{fmt(100 - R)} 100"
              f"H{fmt(xa + h)}" + ln(reversed(Rr)) + "Z")
    return body, marker


# ---- wordmark -----------------------------------------------------------------------------------
def poly_d(geom, ox=0.0):
    polys = [geom] if geom.geom_type == 'Polygon' else list(geom.geoms)
    out = []
    for p in polys:
        for ring in [p.exterior] + list(p.interiors):
            pts = list(ring.coords)[:-1]
            out.append('M' + 'L'.join(f"{fmt(ox + x)} {fmt(-y)}" for x, y in pts) + 'Z')
    return ''.join(out)


class Word:
    """'elKaeron' with a custom l (taller, pin-1 chamfer) and a K whose chevron is seated into the stem with the same seam as the symbol."""

    def __init__(self, kmode='notch', gap=46, tip_x=226, track=-12, ll_gap=100, bevel=58, stem=136, lh=752):
        self.f = TTFont(FONT)
        self.gs = self.f.getGlyphSet()
        self.cmap = self.f.getBestCmap()
        self.kmode, self.gap, self.tip_x = kmode, gap, tip_x
        self.track, self.ll_gap, self.bevel, self.stem, self.lh = track, ll_gap, bevel, stem, lh

    def _bounds(self, ch):
        bp = BoundsPen(self.gs)
        self.gs[self.cmap[ord(ch)]].draw(bp)
        return bp.bounds

    def _glyph_d(self, ch, ox):
        pen = SVGPathPen(self.gs, ntos=fmt)
        self.gs[self.cmap[ord(ch)]].draw(TransformPen(pen, (1, 0, 0, -1, ox, 0)))
        return pen.getCommands()

    def l_poly(self):
        x0, x1, b = 64, 64 + self.stem, self.bevel
        return Polygon([(x0, 0), (x1, 0), (x1, self.lh), (x0 + b, self.lh), (x0, self.lh - b)])

    def k_polys(self):
        x0 = 57
        x1 = x0 + self.stem
        arm = Polygon([(154.8, 374), (489.8, CAP), (676.8, CAP), (326.8, 374)])
        leg = Polygon([(505.8, 0), (154.8, 374), (326.8, 374), (696.8, 0)])
        chev = unary_union([arm, leg])
        stem = box(x0, 0, x1, CAP)
        if self.kmode == 'flat':
            chev = chev.intersection(box(x1 + self.gap, -5, 900, CAP + 5))
        elif self.kmode == 'tip':
            from shapely import affinity
            chev = affinity.translate(chev, x1 + self.gap - 154.8, 0)
        else:   # 'notch': chevron tip seats into a V notch cut into the stem
            from shapely import affinity
            chev = affinity.translate(chev, self.tip_x - 154.8, 0)
            cut = chev.buffer(self.gap, join_style=2, mitre_limit=20)
            stem = stem.difference(cut)
        return stem, chev

    def build(self):
        seq = "elKaeron"
        adj = {('e', 'l'): 80, ('l', 'K'): self.ll_gap, ('K', 'a'): 60, ('a', 'e'): 62,
               ('e', 'r'): 80, ('r', 'o'): 36, ('o', 'n'): 80}
        prev_right = None
        parts = []
        for i, ch in enumerate(seq):
            if ch == 'K':
                stem, chev = self.k_polys()
                left, right = 57, chev.bounds[2]
            elif ch == 'l':
                left, right = 64, 64 + self.stem
            else:
                b = self._bounds(ch)
                left, right = b[0], b[2]
            ox = -left if prev_right is None else prev_right + adj[(seq[i - 1], ch)] + self.track - left
            if ch == 'K':
                parts.append(poly_d(stem, ox) + poly_d(chev, ox))
            elif ch == 'l':
                parts.append(poly_d(self.l_poly(), ox))
            else:
                parts.append(self._glyph_d(ch, ox))
            prev_right = ox + right
        return dict(d=''.join(parts), width=prev_right)


# ---- lockups / icons -----------------------------------------------------------------------------
SYM_H, GAP = 880, 290
BASE_Y = SYM_H / 2 + CAP / 2        # baseline so that cap-height centre == symbol centre


def lockup_svg(word, pal, sym=None, title='elKaeron', height=None):
    sym = sym or symbol_paths()
    w = word.build()
    W = SYM_H + GAP + w['width']
    s = SYM_H / 100
    h_attr = f' height="{height}" width="{fmt(W / SYM_H * height)}"' if height else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(W)} {SYM_H}"{h_attr} role="img" aria-labelledby="t">'
            f'<title id="t">{title}</title>'
            f'<g transform="scale({fmt(s)})"><path fill="{pal["body"]}" d="{sym[0]}"/><path fill="{pal["marker"]}" d="{sym[1]}"/></g>'
            f'<path fill="{pal["word"]}" transform="translate({fmt(SYM_H + GAP)} {fmt(BASE_Y)})" d="{w["d"]}"/></svg>'), W


def symbol_svg(pal, sym=None, title='elKaeron', size=None):
    sym = sym or symbol_paths()
    sz = f' width="{size}" height="{size}"' if size else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"{sz} role="img" aria-labelledby="t"><title id="t">{title}</title>'
            f'<path fill="{pal["body"]}" d="{sym[0]}"/><path fill="{pal["marker"]}" d="{sym[1]}"/></svg>')


def app_icon_svg(scale=0.62, tile='#08090A', body='#F3F4F5', marker='#9CA0A6', sym=None, rx=0, size=512):
    sym = sym or symbol_paths()
    s = size * scale / 100
    off = (size - size * scale) / 2
    r = f' rx="{rx}"' if rx else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">'
            f'<rect width="{size}" height="{size}"{r} fill="{tile}"/>'
            f'<g transform="translate({fmt(off)} {fmt(off)}) scale({fmt(s)})"><path fill="{body}" d="{sym[0]}"/><path fill="{marker}" d="{sym[1]}"/></g></svg>')
