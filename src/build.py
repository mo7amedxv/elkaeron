# -*- coding: utf-8 -*-
"""Generates index.html, method.html, privacy.html, 404.html and assets/js/ar.js from strings.py.

English is rendered into the HTML, so the pages work without JavaScript. Arabic is a dictionary in
assets/js/ar.js that assets/js/i18n.js swaps in when the reader chooses it.

Run from anywhere:   python3 src/build.py          (standard library only; run on Python 3.11)
Then check:          node --test                   (from the repository root)

The generated files are committed, so deploying needs no build step.
"""
import html as H
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from strings import EN, AR, GH, DISCORD, YT, IG, TT  # noqa: E402
from strings_js import JS_AR  # noqa: E402

OUT = pathlib.Path(__file__).resolve().parent.parent  # the repository root
# Where the site is served. GitHub Pages serves a project site under /<repo>/. To move to a custom domain at the
# root, set ORIGIN to that domain and BASE_PATH to '/', then rebuild.
ORIGIN = 'https://mo7amedxv.github.io'
BASE_PATH = '/elkaeron/'
SITE = ORIGIN + BASE_PATH
OG = SITE + 'assets/img/og-image.png'
USED = set()


# ---------------------------------------------------------------- helpers
def esc(s):
    return H.escape(s, quote=True)


def tx(key, tag='span', cls=None, **attrs):
    """element whose English text is rendered now and swapped for Arabic by i18n.js"""
    USED.add(key)
    a = f' class="{cls}"' if cls else ''
    for k, v in attrs.items():
        a += f' {k.replace("_", "-")}="{esc(v)}"'
    return f'<{tag}{a} data-i18n="{key}">{EN[key]}</{tag}>'


def attr_i18n(key, attr):
    USED.add(key)
    return f'{attr}="{esc(EN[key])}" data-i18n-attr="{attr}:{key}"'


def icon(name, cls='', mirror=False):
    c = 'icon' + (f' {cls}' if cls else '') + (' i-dir' if mirror else '')
    return f'<svg class="{c}" aria-hidden="true" focusable="false"><use href="#{name}"/></svg>'


CHIP_ICON = {'working': 'i-check-circle', 'partial': 'i-half', 'simulated': 'i-dashed', 'planned': 'i-dotted'}


def chip(kind, key=None):
    key = key or f'chip.{kind}'
    USED.add(key)
    return (f'<span class="chip chip--{kind}">{icon(CHIP_ICON[kind])}'
            f'<span data-i18n="{key}">{EN[key]}</span></span>')


def ext_link(href, inner, cls=''):
    c = f' class="{cls}"' if cls else ''
    USED.add('a11y.newtab')
    return (f'<a{c} href="{href}" target="_blank" rel="noopener noreferrer">{inner}'
            f'<span class="sr-only" data-i18n="a11y.newtab">{EN["a11y.newtab"]}</span></a>')


# ---------------------------------------------------------------- icon sprite
SPRITE = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
<symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8 5.2-5.6"/></symbol>
<symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3.6l9.4 16.2H2.6z"/><path d="M12 10v4.4"/><path d="M12 17.3h.01"/></symbol>
<symbol id="i-x-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></symbol>
<symbol id="i-dash-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12h7"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M5.3 18.7L7 17M17 7l1.7-1.7"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.2A8.3 8.3 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2z"/></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></symbol>
<symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></symbol>
<symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4.5h5.5V10M19.5 4.5L11 13M17 14.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8.5A1.5 1.5 0 0 1 6 7h3.5"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></symbol>
<symbol id="i-reset" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4L4.5 8.8"/><path d="M4.5 4v4.8h4.8"/></symbol>
<symbol id="i-half" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></symbol>
<symbol id="i-dashed" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-dasharray="4 3.2"/></symbol>
<symbol id="i-dotted" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-dasharray="0.1 4.6"/></symbol>
<symbol id="i-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/></symbol>
</defs></svg>'''


# ---------------------------------------------------------------- hero figure (schematic, aria-hidden: the list beside it carries the content)
HERO_SVG = '''<svg viewBox="0 0 344 300" aria-hidden="true" focusable="false">
  <rect class="f-dash" x="4" y="4" width="336" height="292" rx="14"/>
  <rect class="f-sunk" x="310" y="22" width="20" height="170" rx="5"/>
  <circle class="f-soft" cx="320" cy="48" r="7"/><circle class="f-soft" cx="320" cy="107" r="7"/><circle class="f-soft" cx="320" cy="166" r="7"/>
  <rect class="f-board" x="24" y="24" width="200" height="172" rx="6"/>
  <circle class="f-dot" cx="34" cy="34" r="2.2"/><circle class="f-dot" cx="214" cy="34" r="2.2"/><circle class="f-dot" cx="214" cy="186" r="2.2"/>
  <!-- 1 socket -->
  <rect class="f-sunk" x="48" y="48" width="60" height="60" rx="4"/>
  <path class="f-key" d="M50.5 50.5h8l-8 8z"/>
  <circle class="f-key" cx="58" cy="76" r="3.6"/><circle class="f-key" cx="86" cy="102" r="3.6"/>
  <g class="f-seat">
    <path class="f-part" d="M61 58H99a3 3 0 0 1 3 3V99a3 3 0 0 1-3 3H90a4 4 0 0 0-8 0H61a3 3 0 0 1-3-3V80a4 4 0 0 0 0-8V61a3 3 0 0 1 3-3z"/>
    <path class="f-solid" d="M64 63h8l-8 8z"/>
  </g>
  <!-- 2 memory -->
  <rect class="f-sunk" x="132" y="36" width="10" height="90" rx="2"/><rect class="f-sunk" x="148" y="36" width="10" height="90" rx="2"/>
  <rect class="f-sunk" x="164" y="36" width="10" height="90" rx="2"/><rect class="f-sunk" x="180" y="36" width="10" height="90" rx="2"/>
  <g class="f-seat f-seat--2">
    <rect class="f-part" x="147" y="32" width="12" height="98" rx="2"/><rect class="f-part" x="179" y="32" width="12" height="98" rx="2"/>
  </g>
  <path class="f-key" d="M132 98h10v3h-10zM148 98h10v3h-10zM164 98h10v3h-10zM180 98h10v3h-10z"/>
  <!-- 3 clearance -->
  <g class="f-slide">
    <rect class="f-part" x="24" y="146" width="244" height="32" rx="4"/>
    <circle class="f-soft" cx="92" cy="162" r="11"/><circle class="f-dot" cx="92" cy="162" r="2.6"/>
    <circle class="f-soft" cx="180" cy="162" r="11"/><circle class="f-dot" cx="180" cy="162" r="2.6"/>
  </g>
  <g class="f-fade">
    <path class="f-line" d="M24 212H268M24 206v12M268 206v12"/>
    <path class="f-spare" d="M270 212H294"/>
    <path class="f-dash" d="M296 140V222"/>
    <text class="f-text" x="146" y="236" text-anchor="middle">305 mm</text>
    <text class="f-text" x="302" y="236" text-anchor="end">limit 340 mm</text>
  </g>
  <!-- 4 power -->
  <rect class="f-sunk" x="24" y="250" width="244" height="40" rx="6"/>
  <text class="f-text" x="38" y="267">PSU 750 W</text>
  <text class="f-text f-text--primary" x="254" y="267" text-anchor="end">&#8776; 445 W</text>
  <rect class="f-bar-bg" x="38" y="273" width="216" height="8" rx="4"/>
  <rect class="f-solid f-grow" x="38" y="273" width="128" height="8" rx="4"/>
  <!-- callouts -->
  <g><circle class="f-badge-bg" cx="119" cy="78" r="9"/><text class="f-badge-tx" x="119" y="78">1</text></g>
  <g><circle class="f-badge-bg" cx="208" cy="84" r="9"/><text class="f-badge-tx" x="208" y="84">2</text></g>
  <g><circle class="f-badge-bg" cx="296" cy="128" r="9"/><text class="f-badge-tx" x="296" y="128">3</text></g>
  <g><circle class="f-badge-bg" cx="287" cy="270" r="9"/><text class="f-badge-tx" x="287" y="270">4</text></g>
</svg>'''


# ---------------------------------------------------------------- shell
NAV = [('nav.fit', '#fit'), ('nav.toolkit', '#toolkit'), ('nav.method', 'method.html'), ('nav.roadmap', '#roadmap'), ('nav.faq', '#faq')]


def href(h, is_index):
    return h if (is_index or not h.startswith('#')) else 'index.html' + h


def logo_pair(cls=''):
    c = f' {cls}' if cls else ''
    return (f'<img class="logo--light{c}" src="assets/brand/elkaeron-logo.svg" alt="" width="168" height="28">'
            f'<img class="logo--dark{c}" src="assets/brand/elkaeron-logo-on-dark.svg" alt="" width="168" height="28">')


def header(is_index, current=None):
    home = 'index.html' if not is_index else '#top'
    items = ''
    for key, h in NAV:
        cur = ' aria-current="page"' if current and h == current else ''
        items += f'<li><a href="{href(h, is_index)}"{cur}>{tx(key)}</a></li>'
    return f'''<header class="site-header" id="top">
  <div class="container bar">
    <a class="brand" href="{home}" {attr_i18n('brand.aria', 'aria-label')}>{logo_pair()}</a>
    <nav class="site-nav" id="site-nav" {attr_i18n('nav.label', 'aria-label')}><ul>{items}</ul></nav>
    <div class="bar-actions">
      <button type="button" class="icon-btn" id="langToggle" lang="ar">&#1575;&#1604;&#1593;&#1585;&#1576;&#1610;&#1577;</button>
      <button type="button" class="icon-btn theme-btn" id="themeToggle" aria-pressed="false" {attr_i18n('theme.label', 'aria-label')}>{icon('i-sun', 'i-sun')}{icon('i-moon', 'i-moon')}</button>
      <a class="btn btn--primary btn--sm cta" href="{href('#fit', is_index)}">{tx('nav.cta')}</a>
      <button type="button" class="icon-btn nav-toggle" aria-expanded="false" aria-controls="site-nav" {attr_i18n('nav.menu', 'aria-label')}>{icon('i-menu')}</button>
    </div>
  </div>
</header>'''


def footer(is_index):
    def li(key, h):
        return f'<li><a href="{href(h, is_index)}">{tx(key)}</a></li>'

    def ext(label, url):
        inner = '<bdi>' + label + '</bdi>' + icon('i-external')
        return '<li>' + ext_link(url, inner) + '</li>'
    product = ''.join([li('nav.fit', '#fit'), li('nav.toolkit', '#toolkit'), li('nav.roadmap', '#roadmap'), li('nav.faq', '#faq')])
    learn = ''.join([li('nav.method', 'method.html'), li('ft.privacy', 'privacy.html')])
    elsewhere = ''.join([ext('GitHub', GH), ext('Discord', DISCORD), ext('YouTube', YT), ext('Instagram', IG), ext('TikTok', TT)])
    return f'''<footer class="site-footer">
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">{logo_pair()}{tx('ft.tag', 'p')}</div>
      <nav class="foot-col" aria-labelledby="ft-product"><h2 id="ft-product">{tx('ft.product')}</h2><ul>{product}</ul></nav>
      <nav class="foot-col" aria-labelledby="ft-learn"><h2 id="ft-learn">{tx('ft.learn')}</h2><ul>{learn}</ul></nav>
      <nav class="foot-col" aria-labelledby="ft-else"><h2 id="ft-else">{tx('ft.elsewhere')}</h2><ul>{elsewhere}</ul></nav>
    </div>
    <div class="foot-base">{tx('ft.copy')}{ext_link(GH, tx('ft.src'))}</div>
  </div>
</footer>'''


def document(*, file, title_key, desc_key, body, is_index=False, current=None, noindex=False):
    url = SITE + ('' if file == 'index.html' else file)
    title = EN[title_key]
    desc = EN[desc_key]
    USED.update([title_key, desc_key])
    robots = '<meta name="robots" content="noindex">\n' if noindex else ''
    og_url = '' if noindex else f'<meta property="og:url" content="{url}">\n'
    canonical = '' if noindex else f'<link rel="canonical" href="{url}">\n'
    return f'''<!doctype html>
<html lang="en" dir="ltr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-i18n="{title_key}">{esc(title)}</title>
<meta name="description" content="{esc(desc)}" data-i18n-attr="content:{desc_key}">
{robots}{canonical}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F5F3EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0A1416" media="(prefers-color-scheme: dark)">
<link rel="icon" href="assets/icons/favicon.ico" sizes="32x32">
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="elKaeron">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
{og_url}<meta property="og:image" content="{OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The elKaeron logo and the headline Check the fit before you buy, beside a schematic of a motherboard with memory, a long graphics card and a power supply bar.">
<meta name="twitter:image:alt" content="The elKaeron logo and the headline Check the fit before you buy, beside a schematic of a motherboard with memory, a long graphics card and a power supply bar.">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{OG}">
<link rel="preload" href="assets/fonts/instrument-sans-latin-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<script src="assets/js/theme-init.js"></script>
</head>
<body>
{SPRITE}
<a class="skip-link" href="#main">{tx('a11y.skip')}</a>
{header(is_index, current)}
<main id="main" tabindex="-1">
{body}
</main>
{footer(is_index)}
<script type="module" src="assets/js/main.js"></script>
</body>
</html>
'''


# ---------------------------------------------------------------- home page sections
def sec_head(prefix, level='h2', hid=None, lead=True):
    hid = hid or f'{prefix}-h'
    out = f'<p class="eyebrow">{tx(prefix + ".eyebrow")}</p>\n'
    out += f'<{level} id="{hid}">{tx(prefix + ".h2", "span")}</{level}>\n'
    if lead:
        out += tx(prefix + '.lead', 'p', 'lead') + '\n'
    return out


def hero():
    items = ''.join(f'<li><span data-i18n="fig.{n}">{EN[f"fig.{n}"]}</span></li>' for n in range(1, 5))
    for n in range(1, 5):
        USED.add(f'fig.{n}')
    return f'''<section class="hero" aria-labelledby="hero-h">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="hero-status">{chip('partial', 'hero.chip')}{tx('hero.status')}</p>
      {tx('hero.h1', 'h1', id='hero-h')}
      {tx('hero.lead', 'p', 'lead')}
      <div class="btn-row">
        <a class="btn btn--primary" href="#fit">{tx('hero.cta1')}{icon('i-arrow-right', mirror=True)}</a>
        <a class="btn btn--secondary" href="#toolkit">{tx('hero.cta2')}</a>
      </div>
      <p class="hero-micro">{icon('i-check-circle')}{tx('hero.micro')}</p>
    </div>
    <figure class="figure" aria-labelledby="fig-cap">
      <figcaption class="fig-cap" id="fig-cap">{tx('fig.cap')}{tx('fig.scale')}</figcaption>
      <div class="fig-plot">{HERO_SVG}</div>
      <ol class="fig-list">{items}</ol>
    </figure>
  </div>
</section>'''


def problem():
    rows = ''
    for n in range(1, 6):
        tag = chip('working', 'why.tag.yes') if n <= 4 else chip('planned', 'why.tag.no')
        rows += f'<li>{tx(f"why.{n}.t", "h3")}{tx(f"why.{n}.p", "p")}{tag}</li>\n'
    return f'''<section class="section section--rule" id="why" aria-labelledby="why-h">
  <div class="container split">
    <div class="section-head">{sec_head('why')}</div>
    <ol class="ledger">
{rows}    </ol>
  </div>
</section>'''


SOCKETS = ['AM4', 'AM5', 'LGA1200', 'LGA1700', 'LGA1851']
FORMS = [('itx', 'Mini-ITX'), ('matx', 'Micro-ATX'), ('atx', 'ATX')]


def f_select(name, label_key, options, group_hint=None):
    opts = f'<option value="" data-i18n="fc.choose">{EN["fc.choose"]}</option>'
    USED.add('fc.choose')
    opts += ''.join(f'<option value="{v}">{t}</option>' for v, t in options)
    return f'''<div class="field">
  <label for="{name}">{tx(label_key)}</label>
  <div class="select-wrap"><select class="control" id="{name}" name="{name}">{opts}</select></div>
</div>'''


def f_number(name, label_key, unit, hint_key=None, optional=False):
    lab = tx(label_key) + (f' {tx("fc.opt", cls="opt")}' if optional else '')
    desc = f'err-{name}' if not hint_key else f'hint-{name} err-{name}'
    hint = tx(hint_key, 'p', 'hint', id=f'hint-{name}') if hint_key else ''
    return f'''<div class="field">
  <label for="{name}">{lab}</label>
  <div class="unit"><input class="control" id="{name}" name="{name}" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-describedby="{desc}"><span aria-hidden="true">{unit}</span></div>
  {hint}<p class="err" id="err-{name}"></p>
</div>'''


def group(legend_key, *fields):
    return f'<fieldset class="fgroup"><legend>{tx(legend_key)}</legend><div class="fgrid">{"".join(fields)}</div></fieldset>'


def fitcheck():
    sockets = [(s, s) for s in SOCKETS]
    mem = [('DDR4', 'DDR4'), ('DDR5', 'DDR5')]
    form_opts = FORMS
    groups = [
        group('fc.g.cpu', f_select('cpuSocket', 'fc.l.socket', sockets), f_number('cpuWatts', 'fc.l.cpuW', 'W', 'fc.h.cpuW')),
        group('fc.g.board', f_select('boardSocket', 'fc.l.socket', sockets), f_select('boardMem', 'fc.l.memType', mem),
              f_select('boardForm', 'fc.l.size', form_opts), f_select('boardSlots', 'fc.l.slots', [('2', '2'), ('4', '4')])),
        group('fc.g.ram', f_select('ramType', 'fc.l.ramType', mem), f_select('ramModules', 'fc.l.modules', [('1', '1'), ('2', '2'), ('4', '4')])),
        group('fc.g.case', f_select('caseForm', 'fc.l.caseForm', form_opts), f_number('caseGpuMax', 'fc.l.caseGpu', 'mm'),
              f_number('caseCoolerMax', 'fc.l.caseCooler', 'mm', optional=True)),
        group('fc.g.gpu', f_number('gpuLen', 'fc.l.gpuLen', 'mm'), f_number('gpuWatts', 'fc.l.gpuW', 'W', 'fc.h.gpuW')),
        group('fc.g.cooler', f_number('coolerHeight', 'fc.l.coolerH', 'mm', optional=True)),
        group('fc.g.psu', f_number('psuWatts', 'fc.l.psuW', 'W', 'fc.h.psuW')),
    ]
    presets = ''.join(f'<button type="button" class="preset" data-preset="{k}" aria-pressed="false" data-i18n="fc.p.{k}">{EN[f"fc.p.{k}"]}</button>'
                      for k in ('fits', 'memory', 'tight', 'power'))
    for k in ('fits', 'memory', 'tight', 'power'):
        USED.add(f'fc.p.{k}')
    nc = ''.join(f'<li data-i18n="fc.nc.{n}">{EN[f"fc.nc.{n}"]}</li>' for n in range(1, 7))
    for n in range(1, 7):
        USED.add(f'fc.nc.{n}')
    verdict_icons = ''.join(f'<svg class="icon v-ico v-{s}" aria-hidden="true" focusable="false"><use href="#{i}"/></svg>'
                            for s, i in (('ok', 'i-check-circle'), ('verify', 'i-alert'), ('conflict', 'i-x-circle'), ('empty', 'i-dash-circle')))
    return f'''<section class="section section--alt" id="fit" aria-labelledby="fc-h">
  <div class="container">
    <div class="section-head">{sec_head('fc', hid='fc-h')}</div>
    <noscript>{tx('fc.noscript', 'p', 'noscript-note')}</noscript>
    <div class="bench needs-js" id="fitcheck">
      <form class="panel bench-form" id="fc-form" novalidate autocomplete="off">
        <div class="presets" role="group" aria-labelledby="presets-l">
          {tx('fc.presets', 'span', 'label', id='presets-l')}{presets}
          {tx('fc.exnote', 'p', 'hint', style='flex-basis:100%;margin:2px 0 0')}
        </div>
        {''.join(groups)}
        <div class="form-actions">
          <button type="button" class="btn btn--secondary btn--sm" id="fc-clear">{icon('i-reset')}{tx('fc.clear')}</button>
          {tx('fc.formnote', 'p', 'form-note')}
        </div>
      </form>
      <section class="panel bench-result" aria-labelledby="fc-result-h">
        {tx('fc.result', 'h3', id='fc-result-h')}
        <p class="example-note" id="fc-example" hidden>{icon('i-dashed')}<span></span></p>
        <div class="verdict" id="fc-verdict" data-state="empty">
          {verdict_icons}
          <div class="verdict-title"></div>
          <div class="verdict-sub"></div>
        </div>
        <ol class="checks" id="fc-checks"></ol>
        <details class="notchecked">
          <summary>{tx('fc.nc.title')}{icon('i-chevron-down')}</summary>
          <ul>{nc}</ul>
        </details>
        <div class="result-actions">
          <button type="button" class="btn btn--secondary btn--sm" id="fc-copy">{icon('i-copy')}{tx('fc.copy')}</button>
          <a class="link link-arrow" href="method.html#checks">{tx('fc.how')}{icon('i-arrow-right', mirror=True)}</a>
        </div>
        <p class="copy-status" id="fc-copy-status" role="status"></p>
        {tx('fc.foot', 'p', 'result-foot')}
        <p class="sr-only" id="fc-live" aria-live="polite" aria-atomic="true"></p>
      </section>
      <a class="result-bar" id="fc-bar" href="#fc-result-h" data-state="empty" hidden aria-hidden="true" tabindex="-1">
          <svg class="icon rb-ico" aria-hidden="true" focusable="false"><use href="#i-dash-circle"/></svg>
          <span class="rb-text"></span>
          <span class="rb-go">{tx('fc.seeresult')}{icon('i-arrow-right', mirror=True)}</span>
        </a>
    </div>
  </div>
</section>'''


def toolkit():
    def tool(pfx, kind, links='', note='', lead=False):
        n = tx(f'tool.{pfx}.n', 'h3')
        p = tx(f'tool.{pfx}.p', 'p')
        nt = tx(f'tool.{pfx}.note', 'p', 'tool-note') if note else ''
        lk = f'<p class="tool-links">{links}</p>' if links else ''
        cls = 'tool tool--lead' if lead else 'tool'
        return f'<article class="{cls}">{n}<div>{p}{nt}{lk}</div>{chip(kind)}</article>\n'
    fit_links = f'<a class="link" href="#fit">{tx("tool.fit.l1")}</a><a class="link" href="method.html#checks">{tx("tool.fit.l2")}</a>'
    bn_links = f'<a class="link" href="method.html#bottleneck">{tx("tool.bn.l")}</a>'
    rows = (tool('fit', 'partial', fit_links, lead=True) + tool('builder', 'planned') + tool('specs', 'planned')
            + tool('bn', 'planned', bn_links) + tool('perf', 'planned') + tool('cmp', 'planned') + tool('bench', 'planned')
            + tool('price', 'planned') + tool('ui', 'working', note=True))
    legend = ''.join(f'<span>{chip(k)}{tx("lg." + k)}</span>' for k in ('working', 'partial', 'simulated', 'planned'))
    return f'''<section class="section" id="toolkit" aria-labelledby="tk-h">
  <div class="container">
    <div class="section-head">{sec_head('tk')}<div class="legend">{legend}</div></div>
    <div class="tools">
{rows}    </div>
  </div>
</section>'''


def audience():
    cols = ''
    for n in (1, 2, 3):
        cols += f'''<article class="aud">{tx(f"aud.{n}.t", "h3")}{tx(f"aud.{n}.p", "p")}
  <dl><div><dt>{chip("partial", "aud.today")}</dt>{tx(f"aud.{n}.today", "dd")}</div>
  <div><dt>{chip("planned", "aud.later")}</dt>{tx(f"aud.{n}.later", "dd")}</div></dl></article>
'''
    return f'''<section class="section section--rule" id="audience" aria-labelledby="aud-h">
  <div class="container">
    <div class="section-head">{sec_head('aud', lead=False)}</div>
    <div class="audience">
{cols}    </div>
  </div>
</section>'''


def trust():
    rows = ''.join(f'<li>{tx(f"tr.{n}.t", "h3")}{tx(f"tr.{n}.p", "p")}</li>\n' for n in range(1, 7))
    return f'''<section class="section section--alt" id="trust" aria-labelledby="tr-h">
  <div class="container">
    <div class="section-head">{sec_head('tr')}</div>
    <ol class="principles">
{rows}    </ol>
  </div>
</section>'''


def roadmap():
    lanes = [('now', 'i-check', 3, 'lane lane--now'), ('next', 'i-arrow-right', 3, 'lane'), ('later', 'i-circle', 5, 'lane'), ('explore', 'i-dotted', 2, 'lane')]
    out = ''
    for key, ic, n, cls in lanes:
        li = ''.join(f'<li>{icon(ic, mirror=(ic == "i-arrow-right"))}<span data-i18n="rm.{key}.{i}">{EN[f"rm.{key}.{i}"]}</span></li>' for i in range(1, n + 1))
        for i in range(1, n + 1):
            USED.add(f'rm.{key}.{i}')
        out += f'<div class="{cls}">{tx(f"rm.{key}", "h3")}{tx(f"rm.{key}.sub", "p")}<ul>{li}</ul></div>\n'
    return f'''<section class="section" id="roadmap" aria-labelledby="rm-h">
  <div class="container">
    <div class="section-head">{sec_head('rm')}</div>
    <div class="lanes">
{out}    </div>
  </div>
</section>'''


def faq():
    items = ''
    for n in range(1, 8):
        items += (f'<details><summary>{tx(f"faq.{n}.q")}{icon("i-chevron-down")}</summary>'
                  f'<div class="answer">{tx(f"faq.{n}.a", "p")}</div></details>\n')
    return f'''<section class="section section--rule" id="faq" aria-labelledby="faq-h">
  <div class="container split">
    <div class="section-head">{sec_head('faq')}</div>
    <div class="faq">
{items}    </div>
  </div>
</section>'''


def follow():
    def row(label, url, small_html):
        inner = '<span><bdi>' + label + '</bdi>' + small_html + '</span>' + icon('i-external')
        return '<li>' + ext_link(url, inner) + '</li>\n'
    rows = (row('GitHub', GH, tx('fo.gh', 'small')) + row('Discord', DISCORD, tx('fo.dc', 'small'))
            + row('YouTube', YT, '<small dir="ltr">@elkaeron</small>') + row('Instagram', IG, '<small dir="ltr">@kaeron_737</small>')
            + row('TikTok', TT, '<small dir="ltr">@kaeron737</small>'))
    return f'''<section class="section section--alt" id="follow" aria-labelledby="fo-h">
  <div class="container follow">
    <div>
      <p class="eyebrow">{tx('fo.eyebrow')}</p>
      <h2 id="fo-h">{tx('fo.h2')}</h2>
      {tx('fo.lead', 'p', 'lead')}
    </div>
    <ul class="links">
{rows}    </ul>
  </div>
</section>'''


def index_page():
    body = '\n'.join([hero(), problem(), fitcheck(), toolkit(), audience(), trust(), roadmap(), faq(), follow()])
    return document(file='index.html', title_key='meta.index.title', desc_key='meta.index.desc', body=body, is_index=True)


# ---------------------------------------------------------------- method page
def method_page():
    labels = ''.join(f'<div><dt>{chip(k)}</dt>{tx(f"m.1.{k}", "dd")}</div>' for k in ('working', 'partial', 'simulated', 'planned'))
    # explicit roles keep the table semantics when CSS turns the table into stacked cards on phones
    cols = ''.join(f'<th scope="col" role="columnheader">{tx(f"m.t.c{n}")}</th>' for n in range(1, 5))

    def cell(n, k, col):
        return tx(f'm.t.{n}.{k}', 'td', role='cell', data_label=EN[f'm.t.c{col}'], data_i18n_attr=f'data-label:m.t.c{col}')
    rows = ''
    for n in range(1, 8):
        rows += (f'<tr role="row"><th scope="row" role="rowheader">{tx(f"m.t.{n}.n")}</th>'
                 f'{cell(n, "c", 2)}{cell(n, "r", 3)}{cell(n, "m", 4)}</tr>\n')
    gaps = ''.join(f'<li>{tx(f"m.3.{n}")}</li>' for n in range(1, 9))
    toc = ''.join(f'<a href="#{i}">{tx(f"m.toc.{n}")}</a>' for n, i in enumerate(['labels', 'checks', 'gaps', 'data', 'bottleneck', 'change'], 1))
    body = f'''<div class="page-head"><div class="container">
  <p class="eyebrow">{tx('m.eyebrow')}</p>
  {tx('m.h1', 'h1')}
  {tx('m.lead', 'p', 'lead')}
  <p class="eyebrow" style="margin-block-start:20px">{tx('m.ver')}</p>
</div></div>
<div class="container doc">
  <nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">{tx('m.toc')}</h2>{toc}</nav>
  <div class="prose">
    <section id="labels">
      {tx('m.1.h', 'h2')}
      {tx('m.1.p', 'p')}
      <dl class="defs">{labels}</dl>
      {tx('m.1.note', 'p', 'callout')}
    </section>
    <section id="checks">
      {tx('m.2.h', 'h2')}
      {tx('m.2.p', 'p')}
      <div class="table-wrap" tabindex="0" role="region" aria-labelledby="t-cap">
        <table role="table">
          <caption id="t-cap">{tx('m.t.cap')}</caption>
          <thead role="rowgroup"><tr role="row">{cols}</tr></thead>
          <tbody role="rowgroup">
{rows}          </tbody>
        </table>
      </div>
      {tx('m.2.scope', 'p')}
      {tx('m.2.after', 'p')}
    </section>
    <section id="gaps">
      {tx('m.3.h', 'h2')}
      {tx('m.3.p', 'p')}
      <ul>{gaps}</ul>
      {tx('m.3.after', 'p')}
    </section>
    <section id="data">
      {tx('m.4.h', 'h2')}
      {tx('m.4.1', 'p')}{tx('m.4.2', 'p')}{tx('m.4.3', 'p')}
    </section>
    <section id="bottleneck">
      {tx('m.5.h', 'h2')}
      {tx('m.5.1', 'p')}{tx('m.5.2', 'p')}
    </section>
    <section id="change">
      {tx('m.6.h', 'h2')}
      {tx('m.6.p', 'p')}
    </section>
  </div>
</div>'''
    return document(file='method.html', title_key='meta.method.title', desc_key='meta.method.desc', body=body, current='method.html')


# ---------------------------------------------------------------- privacy page
def privacy_page():
    secs = ''.join(f'<section>{tx(f"p.{n}.h", "h2")}{tx(f"p.{n}.p", "p")}</section>\n' for n in range(1, 7))
    body = f'''<div class="page-head"><div class="container">
  <p class="eyebrow">{tx('p.eyebrow')}</p>
  {tx('p.h1', 'h1')}
  {tx('p.lead', 'p', 'lead')}
</div></div>
<div class="container doc doc--single">
  <div class="prose">
{secs}  </div>
</div>'''
    return document(file='privacy.html', title_key='meta.privacy.title', desc_key='meta.privacy.desc', body=body)


# ---------------------------------------------------------------- 404
def notfound_page():
    body = f'''<div class="container notfound">
  <img src="assets/brand/elkaeron-symbol.svg" alt="" width="96" height="96" class="logo--light">
  <img src="assets/brand/elkaeron-symbol-on-dark.svg" alt="" width="96" height="96" class="logo--dark">
  {tx('nf.h1', 'h1')}
  {tx('nf.p', 'p', 'lead')}
  <div class="btn-row">
    <a class="btn btn--primary" href="index.html">{tx('nf.home')}</a>
    <a class="btn btn--secondary" href="index.html#fit">{tx('nav.cta')}</a>
  </div>
</div>'''
    return document(file='404.html', title_key='meta.404.title', desc_key='meta.index.desc', body=body, noindex=True)


# ---------------------------------------------------------------- 404 needs root-absolute URLs
import re  # noqa: E402


def make_absolute(doc, prefix=BASE_PATH):
    """404.html is served for any missing path below /elkaeron/, so relative URLs would resolve against that
    path. Rewrite every relative href/src to a root-absolute one. Fragments, data: and external URLs stay."""
    def fix(m):
        attr, url = m.group(1), m.group(2)
        if url.startswith(('#', '/', 'http:', 'https:', 'data:', 'mailto:', 'tel:')):
            return m.group(0)
        return f'{attr}="{prefix}{url}"'
    return re.sub(r'\b(href|src)="([^"]*)"', fix, doc)


# ---------------------------------------------------------------- write
def main():
    (OUT / 'index.html').write_text(index_page(), encoding='utf-8')
    (OUT / 'method.html').write_text(method_page(), encoding='utf-8')
    (OUT / 'privacy.html').write_text(privacy_page(), encoding='utf-8')
    (OUT / '404.html').write_text(make_absolute(notfound_page()), encoding='utf-8')
    js_src = (OUT / 'assets/js/fitcheck.js').read_text(encoding='utf-8')
    js_keys = set(re.findall(r"'(fc\.[A-Za-z0-9.]+)':", js_src))
    only_js, only_ar = sorted(js_keys - set(JS_AR)), sorted(set(JS_AR) - js_keys)
    assert not only_js and not only_ar, f'fitcheck.js vs strings_js.py mismatch. Missing Arabic: {only_js}. Unknown in Arabic: {only_ar}'
    clash = sorted(set(JS_AR) & set(AR))
    assert not clash, f'keys defined twice: {clash}'
    # {placeholders} must match between English (in fitcheck.js) and Arabic
    en_pairs = dict(re.findall(r"'(fc\.[A-Za-z0-9.]+)':\s*'((?:[^'\\]|\\.)*)'", js_src))
    for k, v in en_pairs.items():
        if k in JS_AR:
            a, b = sorted(re.findall(r'\{(\w+)\}', v)), sorted(re.findall(r'\{(\w+)\}', JS_AR[k]))
            assert a == b, f'placeholder mismatch in {k}: en {a} ar {b}'
    # same check for the page strings
    for k in EN:
        a, b = sorted(re.findall(r'\{(\w+)\}', EN[k])), sorted(re.findall(r'\{(\w+)\}', AR[k]))
        assert a == b, f'placeholder mismatch in {k}: en {a} ar {b}'
    print('parity ok:', len(js_keys), 'script strings,', len(EN), 'page strings')
    ar = {k: AR[k] for k in sorted(AR) if k in USED}
    ar.update(JS_AR)
    js = ('/* Arabic dictionary for assets/js/i18n.js, loaded only when the reader picks Arabic.\n'
          '   Keys match the data-i18n / data-i18n-attr attributes in the HTML and the keys registered in fitcheck.js;\n'
          '   English lives in those files. First translation: it still needs review by a native speaker.\n'
          '   Run `node --test` after editing: it checks that every key is present and every {placeholder} matches. */\n'
          'export default ' + json.dumps(ar, ensure_ascii=False, indent=1) + ';\n')
    (OUT / 'assets/js/ar.js').write_text(js, encoding='utf-8')
    pages = ['', 'method.html', 'privacy.html']
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               + ''.join(f'  <url><loc>{SITE}{p}</loc></url>\n' for p in pages) + '</urlset>\n')
    (OUT / 'sitemap.xml').write_text(sitemap, encoding='utf-8')
    unused = sorted(set(EN) - USED)
    print('keys', len(EN), 'used', len(USED & set(EN)), 'unused', unused)
    missing = sorted(USED - set(EN))
    print('missing', missing)


if __name__ == '__main__':
    main()
