# elKaeron brand strategy

Identity v2, December 2026. It replaces v1 (petrol and iris); section 2 says what changed and why.

This is the working reference for how elKaeron looks, sounds and behaves. It records each decision with the evidence behind it. Where something has not been verified, it says so (section 14).

**Contents:** [1 Decision summary](#1-decision-summary) · [2 Starting point](#2-starting-point) · [3 Positioning](#3-positioning) · [4 What the research changed](#4-what-the-research-changed) · [5 Personality](#5-personality) · [6 Visual system](#6-visual-system) · [7 Logo](#7-logo) · [8 Voice](#8-voice-and-tone) · [9 Structure and honesty labels](#9-structure-and-honesty-labels) · [10 Arabic and RTL](#10-arabic-and-rtl) · [11 Quality evidence](#11-quality-evidence) · [12 What we ruled out](#12-what-we-ruled-out) · [13 Maintaining the identity](#13-maintaining-the-identity) · [14 Open items](#14-open-items)

---

## 1. Decision summary

| | |
|---|---|
| **What elKaeron is** | A PC-building toolkit in early development. One tool is partly built (the fit check). One feature works (theme and language). Seven tools are named, labelled and not built. |
| **The idea** | Show the work. Every verdict names the numbers it compared and lists the checks it did not run. |
| **Colour** | Black and white, with greys between. Two grounds: ink `#08090A` and paper `#F4F5F6`. Text is `#F3F4F5` on ink and `#0A0B0C` on paper. There is no hue anywhere, and no colour carries a state. |
| **Logo** | Two pieces with a keyed notch between them: a body and a key that seats into it. A 45° chamfer on the body's top-left corner is the pin-1 mark printed on processor corners. The wordmark's `l` and `K` repeat the idea. |
| **Type** | Archivo for headings and text, Martian Mono for labels and numbers, IBM Plex Sans Arabic for Arabic. All self-hosted under the SIL Open Font License. The English pages download 39.7 KB of fonts. |
| **Picture** | One image: a procedural monochrome render of a CPU over its socket. No photographs and no vendor marks. |
| **Voice** | Plain and specific. Confident about what exists, direct about what does not. |
| **Honesty system** | Four labels on every tool (Working, Partial, Simulated, Planned). A label moves up only after the tool has been tested. |

---

## 2. Starting point

Before v1, the original repository (`mo7amedxv/elkaeron`, at commit `4f07d9c`: 63 commits, one branch, no tags) held one Arabic, right-to-left page.

**What the audit found**

- The page showed counters the project could not back: 154 planned features, 50,000 parts and 180 games. No code for a builder, compatibility check, bottleneck estimate or frame-rate prediction exists anywhere in the history.
- The logos were flat black and white SVGs. The stylesheet was grey with a blue accent (`#3d80e8` and two lighter tints).
- Four things were worth keeping, and are kept: the light/dark toggle, the drawer menu on small screens, the Arabic/English switch with right-to-left layout, and the FAQ. The social links (TikTok, Instagram, YouTube, Discord, GitHub) are kept too.

**What was dropped, and why**

| Dropped | Reason |
|---|---|
| Stat counters | The numbers were not true of anything that existed. |
| Scroll-reveal and the hero word animation | Motion that communicated nothing, and it delayed the first read of the page. |
| The simulated benchmark | It produced made-up numbers with no label saying so. The working fit check replaced it. |

**The lime-green question.** The brief describes the existing identity as lime green and black. The repository does not contain that. A scan of every revision's CSS, HTML and JavaScript for colours in the green-to-lime range found exactly one value: a soft mint, `#6FBF8B`, which lived in `style.css` from commit `37fbcb9` (2026-06-26) until `560d75c` (2026-08-16). No lime value appears anywhere in the history. The brief also said not to treat the existing colours as final, so this changed nothing about the decision. It is recorded so that nobody goes looking for a lime palette to "restore".

### Identity v1, and what v2 changed

Identity v1 is the single commit of this repository, `7c3568a`: petrol `#0B5C63` and iris `#5346CE` on warm paper and teal-black, Instrument Sans with JetBrains Mono, corners of 8, 12 and 18 px, and a drawn schematic as the hero. The second brief asked for something else: deep black and sophisticated white, with greys and silver, that feels expensive and not merely dark. Set against that brief, v1 differed in five ways, and each one changed.

| v1 | v2 | Why |
|---|---|---|
| Two brand hues, and green, amber and red for results | No hue. A verdict is told apart by its outline, hatching, icon and words (6.7) | The brief asks for it. It also means a result reads the same in print, in forced-colours mode and to anyone who cannot tell hues apart. |
| Corners of 8, 12 and 18 px, and a soft shadow on panels | 2 px corners and 1 px hairlines. One shadow remains, under the floating result bar on phones | Soft shapes read as app interface. Square, ruled edges read as drawn with a tool. |
| Instrument Sans at weight 600 for headings, JetBrains Mono for labels | Archivo at weight 300 and 125% width for headlines, Martian Mono for labels and numbers | A wide, light display face has more character at large size, and the monospace keeps the data distinct. |
| A drawn schematic of an example build as the hero | A full-bleed monochrome render of a CPU over its socket, with the copy over it | The schematic explained the checks but gave the page no material presence. One well-lit object gives it. |
| A rounded-square logo symbol (corner radius 22 in a 100-unit box) | The same two-piece idea, with corners of 3 units and a pin-1 chamfer | Large radii read as an app tile. The chamfer ties the mark to the processor corner it comes from (7.1). |

What did not change: the purpose, the content (the hero's words aside), the section order, the fit check's rules (its script changed in four lines: the icon for a conflict, non-breaking spaces in the verdict line, and the site's address in the copied summary), English and Arabic with right-to-left layout, the four honesty labels, the privacy stance, and the technology (static HTML, one stylesheet, a few small scripts, no dependencies).

---

## 3. Positioning

**The problem.** Spec sheets describe one part at a time. The mismatches (a socket that does not match, the wrong memory generation, a graphics card 4 mm too long, a power supply that is too small) only show up between parts, usually after the purchase.

**Who it is for.** Three readers, each wanting something different from the same tool:

| Reader | Needs | What serves them today |
|---|---|---|
| Building for the first time | To know which lines of a spec sheet matter | Plain-language results that say why |
| Upgrading one part | To test a swap against what they already own | Checks on the exact combination they enter |
| Building often | The rules in one place, so they can disagree with them | Published thresholds and a copyable summary of each result |

**Positioning statement.** For people choosing PC parts who want to know whether the parts will go together, elKaeron is a toolkit that shows its working. Each result names the numbers it compared, the rule it applied and the checks it did not run.

**Reasons to believe.** All of them can be checked on the site:

1. The rules and thresholds are published on the [Method page](../method.html).
2. A "What this does not check" section sits under every result, and every check that could not run says so.
3. Every tool carries a status label.
4. The fit check runs in the browser. Nothing you type is sent anywhere (tested, section 11).
5. The code is public on GitHub.

**What we will not claim.**

- "Guaranteed", "perfect" or "compatible" for a whole build. The wording is "passes the checks we ran", followed by the list of what ran and what did not.
- "Only" or "first". Builders that price in Egyptian pounds already exist, and compatibility checkers have existed for years.
- Any number we did not measure or any partnership we do not have. Prices, when they arrive, carry a date and a source.

**What elKaeron is not.** It is not a store, an affiliate list or a gaming-accessory brand. It is not yet a parts database or a benchmark site.

---

## 4. What the research changed

Research was used to understand, never to copy. No text, mark or layout from any source appears in the site. Secondary sources are marked. PCPartPicker blocked automated fetching, so what is said about it comes from public descriptions of its checks, not from reading the site.

| What we looked at | What it showed | What we did |
|---|---|---|
| Public descriptions of PCPartPicker's compatibility checks (secondary) | Checkers compare specs: socket, BIOS support, memory generation, slots, M.2 and SATA lane sharing, supply wattage, card length against the case. They warn and allow overrides. They do not test the physical build. | Our wording is "passes the checks we ran". Every result lists what ran and what did not. |
| Bottleneck calculators (PCWorld, How-To Geek, XDA, others; secondary) | One percentage is false precision. The answer depends on resolution, workload, upscaling and memory. | No single bottleneck score. The planned tool gives a verdict with a range per workload. |
| The UserBenchmark episode (Wikipedia, Tom's Hardware; secondary) | An opaque composite score cost a site the trust of the hardware community. | Method, weights and thresholds are public. Planned data carries a source for every figure. |
| Retailers and builders in Egypt (secondary) | Local builders already exist. Prices go stale quickly. | No "only" or "first". Price snapshots stay at Planned, with their stores and currencies undecided. |
| Teenage Engineering and Nothing (brand case studies, secondary); Dieter Rams's principles (Vitsœ) | Constraint, visible workings, honesty about what a thing is. | Results show their working. Unfinished tools are labelled as unfinished. |
| Material Design's dark-theme guidance | Dark grey beats pure black. Desaturate tones. | Near-black, not black: the ink ground is `#08090A` and the sunken bands `#050606`. Panels sit one step above the ground at `#101213`, so their edges stay visible. Pure black appears only in print, in the one-colour black logo files, and in the shadow under the phone result bar. |
| Logo practice guides | Keep it simple, distinctive, one-colour, legible when tiny. Draw the favicon at its real size. | A separate 16–32 px drawing of the symbol with a wider seam. |
| Mailchimp's voice-and-tone guide, Microsoft's style guide, Nielsen Norman Group on plain language, Wikipedia's "Signs of AI writing" | Lead with the point. Be specific. Avoid puffery, vague attribution, reflexive lists of three and generic praise. | Section 8. The aim is writing that helps the reader, not writing that passes a detector. |
| WCAG 2.2; Arabic typography guides | Focus must not be hidden behind a sticky header. Targets at least 24 px. Arabic wants no letter-spacing and a taller line. Mirror arrows, not logos. | Section 11 and section 10. |
| GitHub's privacy statement | GitHub Pages can log IP address, device details, referrer and request times. | The [Privacy page](../privacy.html) says so, and links the statement. |

---

## 5. Personality

The brief asks for eight qualities. Each one has to show up in a decision, or it is only a word.

| Quality | Where it shows |
|---|---|
| **Intelligent** | Every verdict gives its reason in a sentence. Jargon is explained only where it changes the decision. |
| **Technical** | Monospace for labels, units and numbers. Thresholds published as a table. |
| **Precise** | Numbers carry units and the figures the rule used: "Only 4 mm to spare (336 mm card, 340 mm limit)." No rounded marketing figures. |
| **Modern** | A light, wide variable grotesque beside a monospace for data, ruled lists in place of cards, equal care for light and dark, no decoration left over from older gaming sites. |
| **Trustworthy** | Status labels, a "What this does not check" section under every result, no analytics, no cookies, and accounts that are optional. |
| **Confident** | Short declarative headings. Gaps are stated plainly instead of softened. |
| **Premium** | Restraint: black, white and greys, generous spacing, 1 px hairlines, 2 px corners, no glow. The only gradients are the fade at the hero picture's edge and the hatching on a "to verify" verdict. |
| **Approachable** | A beginner can press an example and see a result before typing anything. The same page gives an expert the rules and a copyable summary. |

---

## 6. Visual system

### 6.1 Direction

The second brief fixes the palette: deep black and sophisticated white, with greys and silver as secondary. The work is in making that feel expensive, which black alone does not. Four decisions carry it.

1. **A material, not decoration.** One picture, lit like a studio product shot (a CPU over its socket, soft strip lights, a shallow depth of field), in monochrome. Everything else on the page is type and hairlines.
2. **Type with character.** A wide, light display face for headlines and a monospace for everything that is data.
3. **Structure from rules.** 1 px lines, numbered ledgers and ruled columns, in place of cards.
4. **State without hue.** Results and labels are told apart by shape and by words (6.7).

**Typefaces.** Ten sans-serif and seven monospace families from Fontsource were set in specimen sheets, with v1's Instrument Sans and JetBrains Mono among them as the baseline. The last round put Mona Sans against Archivo on the real hero copy, with Martian Mono for the data. Archivo won on character at width 125 and weight 300, and its Latin subset is 22.3 KB. Three others were dropped for specific faults: Mona Sans (its subset came to 95 KB, and the family declares a Reserved Font Name, "Mona"), Hubot Sans (word spaces collapsed under the negative tracking a headline needs) and Chivo Mono (its zero reads as a capital O, a bad habit in a tool full of numbers).

### 6.2 The palette

Two palettes, **paper** and **ink**. All values are CSS custom properties at the top of `assets/css/site.css`; `tests/brand.test.mjs` reads them from there.

| Token | Paper | Ink | Role |
|---|---|---|---|
| `--bg` | `#F4F5F6` | `#08090A` | Page |
| `--surface` | `#FFFFFF` | `#101213` | The two fit-check panels |
| `--sunken` | `#EBEDEF` | `#050606` | Bands (the fit check and community sections) and recessed areas |
| `--ink` | `#0A0B0C` | `#F3F4F5` | Headings, body text, filled buttons, the Conflict verdict |
| `--ink-hover` | `#2B2E32` | `#FFFFFF` | Hover on filled buttons and text links |
| `--ink-2` | `#3D4146` | `#B6BABF` | Secondary text |
| `--ink-3` | `#5A5F65` | `#8E9399` | Labels and captions |
| `--line` | `#D6D9DC` | `#24272A` | Hairline rules |
| `--line-strong` | `#7B8087` | `#6C7177` | Control edges |
| `--silver` | `#868A90` | `#9CA0A6` | The logo's key. Graphics only, never body text |
| `--focus` | `#0A0B0C` | `#F3F4F5` | Focus ring |
| `--hatch` | `rgb(10 11 12 / .1)` | `rgb(243 244 245 / .12)` | Hatching on a "to verify" verdict |

The page follows the theme: paper in light mode, ink in dark mode. The hero is always ink (`--stage: #08090A`), whatever the theme. The trust band and the lead row of the toolkit take the opposite palette to the page. Emphasis comes from inversion, never from an accent colour. Without JavaScript no theme is set and the page stays on paper, and the hero, the trust band and the lead row still take ink.

### 6.3 Colour rules

1. **No hue.** Every token is a grey, tinted at most 12 levels (of 255) towards blue, which a test checks. The faint cool tint makes black and white read as one family and not as flat primaries.
2. **No colour means anything.** State is shape and words (6.7). Nothing depends on telling two colours apart.
3. **Emphasis is inversion.** A section flips palette. It does not get an accent.
4. **Silver is for graphics.** On paper it reaches 3.18 : 1, which is enough for the logo key and not for text.
5. **No glow, no blur, no decorative gradient.** The hero picture fades into the page at its edge, and a "to verify" verdict is hatched. There is one shadow, under the floating result bar on phones, because that bar sits on top of content.

### 6.4 Contrast

`tests/brand.test.mjs` computes WCAG contrast for 19 foreground and background pairs in each palette (38 in all) and fails if one drops below its minimum: 4.5 : 1 for text, 3 : 1 for control edges, the focus ring and the logo key.

| | Paper | Ink |
|---|---|---|
| Body text on the page | 18.05 : 1 | 18.10 : 1 |
| Secondary text (`ink-2`), worst of the three grounds | 8.76 : 1 | 9.63 : 1 |
| Labels (`ink-3`), worst of the three grounds | 5.49 : 1 | 6.07 : 1 |
| Control edge (`line-strong`), worst ground | 3.39 : 1 | 3.82 : 1 |
| Focus ring, worst ground | 16.78 : 1 | 17.06 : 1 |
| Logo key (`silver`) on the page | 3.18 : 1 | 7.58 : 1 |

The tokens cannot say what text looks like over a picture or after a state change, so the browser was asked as well: every visible text node on the three content pages, at 1440 and 390 px, in both languages and both themes, in every verdict state. That is 11,272 measurements. None is below its WCAG minimum; the lowest is 5.49 : 1 (`--ink-3` on `--sunken`, paper palette). Text over the hero picture was measured from rendered pixels: at least 6.41 : 1 on desktop and 10.22 : 1 on a phone.

### 6.5 Typography

| Role | Font | Notes |
|---|---|---|
| Headlines | **Archivo** (variable, Latin) | Weight 300. Width 125% for the H1 and 122% for H2. Tracking −0.032 and −0.028 em, line height 0.98 and 1.02. The H1 scales from 44 to 84 px and the H2 from 34 to 62 px. H3 is weight 400 at width 108%; the headings in the audience, roadmap and lead-tool blocks are weight 300 at 114 to 118%. |
| Text | **Archivo** | 17 px on a 1.6 line, weight 400. |
| Labels, units, numbers | **Martian Mono** (variable, Latin) | Labels are 12 px, weight 500, uppercase, tracked 0.1 em. Numbers use tabular figures. The hero's four figures are weight 300. |
| Arabic | **IBM Plex Sans Arabic** (400 and 600) | Line height 1.85. Letter-spacing is forced to 0, because tracking breaks joined letters. Headings are weight 400, and H1 and H2 are set at 84% of the Latin size. Headings that are really labels (footer columns, the Method page's contents, the result heading) keep the label size. |

All fonts are self-hosted as WOFF2 with `font-display: swap`. The English pages download 39.7 KB of fonts (Archivo 22.3 KB, Martian Mono 17.4 KB); Arabic adds 86.5 KB. The two Latin fonts are cut down to the weight and width range the site uses and to the characters its text uses (`brand/build_fonts.py`), and a test fails if the pages ever use a character outside that set. Licences are in `assets/fonts/LICENSE.txt`. Archivo and Martian Mono declare no Reserved Font Name in their copyright notices (read from the font files and from the Fontsource licence files), so the subsets keep their original names. The Arabic subsets are carried over from v1, and their notices were not re-read. That is a reading of the notices, not legal advice.

### 6.6 Layout and shape

Content is 1,320 px wide at most, with gutters of 20 to 56 px and sections spaced 80 to 152 px apart. Corners are 2 px and rules are 1 px. The header is 64 px. Buttons are at least 52 px tall (44 px for the small ones), form controls at least 50 px, and example buttons, header links and icon buttons at least 44 px, all well above the 24 px that WCAG 2.2 asks for.

Each section has its own structure, so the page does not read as one card repeated:

| Section | Structure |
|---|---|
| Hero | At 1100 px and up the picture runs full-bleed behind the copy, and is mirrored in Arabic. Below that it stacks, with the copy rising over the picture's faded lower edge. A four-figure strip closes it: 7 compatibility checks, 5 CPU sockets covered, 2 memory generations, and 0 network requests while you check a build. A test ties each figure to the code. |
| Why | A numbered ledger with a sticky heading beside it from 960 px |
| Fit check | The only two panels on the page: the form and the result, each with a pin-1 corner |
| Toolkit | A ruled index. The lead row (the fit check) is inverted |
| Audience | Three ruled columns |
| Trust | An inverted band with six numbered commitments |
| Roadmap | Four lanes (Now, Next, Later, Exploring), each opened by a small square marker on its top rule |
| FAQ | A sticky heading beside native disclosures |
| Follow | Ruled link rows, each ending in an external-link icon |

The Method page sets the rules in a table, which becomes stacked cards below 720 px, with a contents list beside the text on wide screens.

The **pin-1 triangle** is the one ornament. It appears before every eyebrow label and in the corner of both fit-check panels, and it comes from the corner mark on a processor.

### 6.7 State without hue

| Where | Shapes |
|---|---|
| Verdict | **Fits:** a plain outline and a circled tick. **To verify:** a dashed outline, hatching and a warning triangle. **Conflict:** a solid inverted fill and a crossed square. **Nothing entered:** a dashed grey outline. |
| Each check in the list | A bar down the start edge (solid for a conflict, dashed for a point to verify), an icon, and a badge with the word. The badge is filled for a conflict. A check that was not run has a dotted badge and grey text. |
| Tool labels | **Working:** solid. **Partial:** outlined. **Simulated:** dashed. **Planned:** dotted. Each carries its own icon and its word. |
| Coverage marks in the problem list | Each item says whether the fit check covers it, with an icon and a word. |

Every shape also has its word, so nothing depends on seeing the shape either.

### 6.8 Icons and imagery

- **Icons** are custom inline SVG line icons from one sprite: 1.5 px stroke, round caps, `currentColor`. There is no icon font and no emoji. Social links are text plus an external-link icon, with no brand glyphs. Arrows, ticks and comparison signs are icons, never typed characters, because the fonts do not have them.
- **The hero picture** is a procedural three.js render, drawn offline (`brand/hero/`). Its textures are generated in code too, so it loads no outside file, and it contains no photograph, no vendor model and no logo. Its alt text begins "Illustration", because it is one. It ships as 10-bit AVIF (39 KB at 2400 px, 12 KB at 1200 px) with WebP alternatives. Its blacks match the page's ink (the render's edge pixels measure 8.6, 9.6, 10.6 against the page's 8, 9, 10), so the picture dissolves into the page without a visible edge.
- **The social image** (1200 × 630) is composed from the same render, the logo and the headline, set in the site's own fonts.
- **No photography.** No hardware photographs or vendor 3D models are used, because none with cleared rights was available.

### 6.9 Motion

The hero picture fades in over 1.2 seconds, opacity only (a scale entrance overflowed the section and was dropped). The copy then rises 14 px in a short stagger, 0.9 seconds a line, with the four figures last. Everything else is small and explains something: the navigation underline, the nudge of a link arrow, the indent of a link row on hover, the turn of a disclosure's chevron, a fade when the verdict changes state, and the height of a disclosure where the browser can animate it. Interface transitions take 140 or 260 ms. With `prefers-reduced-motion: reduce` all of it is removed and anchor scrolling becomes instant. This was measured, not assumed (section 11).

### 6.10 Forced colours and print

**Forced colours.** Controls, chips, verdicts and the result bar get a 1 px border in the system text colour. The selected example uses the system highlight pair and a 3 px border. The current navigation item is underlined 3 px, and the pin-1 marks take the text colour.

**Print.** The page prints on paper whatever the theme on screen: every palette token is forced to a paper value with `!important`, so nothing prints as pale grey or relies on a dark ground, which browsers drop unless asked. The light logo replaces the dark one. The header, the example buttons, the form's buttons, the hero picture, the phone result bar and every footer column but the first are hidden. Fills that carry meaning (a Conflict verdict, a Working label) print as drawn even with background graphics off. Closed disclosures, including "What this does not check", are opened for the print and closed again afterwards, so a printed result carries its caveats. Checks, verdicts, ledger rows, tools and FAQ items do not break across pages. A test fails if a palette token is missing from the print rules.

---

## 7. Logo

### 7.1 The idea

Processors and sockets are keyed: a triangle in one corner of the chip and a chamfer in the socket mean there is only one way to seat them. That is the product's subject, a part either fits or it does not, so it became the mark.

The **symbol** is a square split by a vertical seam. The left piece, the body, is ink-black (white on a dark ground). The right piece, the key, is silver, and its pointed edge seats into a 90-degree notch cut into the body, with a uniform gap between them. The body's top-left corner carries a 45-degree chamfer: the pin-1 mark printed on processor corners, which the page repeats as a small triangle on labels and panels. The gap matters. The pieces fit, and the visible seam says that fit is something you check.

The **wordmark** is "elKaeron", exactly: lowercase `e` and `l`, capital `K`. It is Instrument Sans at weight 640 converted to outlines (so nothing needs the font to display it), with two letters drawn by hand:

- The **`l`** has its top-left corner cut at 45°, the pin-1 chamfer printed on processor corners.
- The **`K`** is a stem with a V notch, and its arm and leg form a chevron that seats into the notch with the same kind of seam as the symbol.

The symbol is not a letter K. It is a pair of seated parts, and by eye it does not resemble any mark it was compared with (section 7.5).

### 7.2 Construction

Symbol, in a 100-unit square: corner radius 3, and a 45° chamfer of 16 units on the body's top-left corner. Seam at x = 58. Notch depth and half-height 18 before the gap is applied, giving a 90° point: the key's tip sits at x = 44.95 and the bottom of the body's notch at x = 35.05. Gap 7 units, measured perpendicular to every seam edge (9.9 units horizontally at the tip).

Small-size drawing, for 16 to 32 px: gap 8.5, notch depth 20, chamfer 18. At 16 px the seam would otherwise close up.

Lockup: the symbol, a fixed gap, then the wordmark. It is 6.017 times as wide as the symbol is tall. The symbol never touches, covers or sits behind the wordmark.

### 7.3 Files

| File | Use |
|---|---|
| `assets/brand/elkaeron-logo.svg` | Primary horizontal lockup, for light backgrounds |
| `assets/brand/elkaeron-logo-on-dark.svg` | Lockup for dark backgrounds |
| `assets/brand/elkaeron-logo-mono-black.svg`, `-mono-white.svg` | One-colour lockups (print, stamps, anything over a photograph) |
| `assets/brand/elkaeron-symbol.svg`, `-on-dark`, `-mono-black`, `-mono-white` | Standalone symbol in the same four versions |
| `assets/brand/elkaeron-app-icon.svg` | Symbol on a black tile (`#08090A`), with room around it for rounded masks |
| `assets/icons/favicon.svg` | Small-size drawing. Follows the browser's light or dark scheme |
| `assets/icons/favicon.ico` | 16, 32 and 48 px |
| `assets/icons/apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Home-screen and install icons (raster exports) |

Every logo SVG except the app icon has a proper `viewBox`, a transparent background, no embedded raster and one `<title>`. The app icon is a 512-unit tile with its own black background and no title. Use the others through `<img>` or a CSS background, because each file's title carries the id `t`, which would collide if the same file were inlined twice.

### 7.4 Rules

- **Clear space:** at least half the symbol's height on every side.
- **Minimum size:** the lockup at 96 px wide (the symbol is then 16 px tall). Below that, use the symbol alone. For 16 to 32 px use the small-size drawing.
- **One-colour use:** in the full-colour logo the body and the key differ in lightness (5.68 : 1 on paper, 2.39 : 1 on ink). In the one-colour files the two pieces are told apart only by the seam. Use the mono files, and do not shrink them below the minimum.
- **Do not** recolour one piece, add gradients, shadows or outlines, stretch, rotate, or set the name in another typeface. **Do not mirror it** for Arabic; arrows and chevrons are mirrored in right-to-left layouts, the logo is not.

### 7.5 What was tested

In v1 the lockup was rendered at 72, 84, 96, 120 and 144 px on both backgrounds, enlarged three times with nearest-neighbour scaling and inspected. At 72 px the wordmark was still readable but the fine detail in the K was gone, so the minimum is set at 96 px. For v2 the same sheet was rendered again from the new files and read. It showed the same thing, so the minimum stays at 96 px. For v2 the symbol was drawn with round and with chamfered corners and compared, and the new app icons and favicon were rendered at their real sizes as a sheet and inspected. `tests/brand.test.mjs` checks that the SVGs use the CSS colours, that the mono files are one colour, and that none has a background or a raster.

The logo set is generated by `brand/build_logo.py`, and running it again reproduces the SVGs byte for byte. The same holds for the raster icons (`brand/export_icons.mjs`).

Not done: a formal trademark search, and a favicon check in real browser tabs. The v1 mark was compared by eye against the PCPartPicker logo and against the brief's exclusions, and that comparison was not repeated for v2, which changed the colours and the corners. None of this is clearance.

### 7.6 Concepts that were dropped

Sixteen variants were drawn for v1 and judged at 128, 48, 32 and 16 px: a socket with a part, a bayonet ring, a bracket, a dovetail, strips and fingers, a diagonal seat, and a family of stepped seams. The stepped seams turned into hairlines at 32 px and below. The notch won because it is one shape with one gap, and it still reads as a seam at 16 px.

v2 keeps the notch and changes the shape around it. The 22-unit rounded corners became 3 units, because a round tile reads as an app icon, and the pin-1 chamfer was added so that the mark carries the same detail as the rest of the page.

---

## 8. Voice and tone

**The voice** is a knowledgeable friend who has already done the checking: specific, calm and direct. It speaks to "you". It admits what it does not know. It does not perform excitement.

**Rules**

1. **Lead with the point.** The first words of a heading or paragraph carry the news.
2. **Be specific.** Numbers carry units. A claim names what backs it. "Only 4 mm to spare (336 mm card, 340 mm limit)", not "a tight fit".
3. **Confident about what exists, direct about what does not.** Say "not built yet" in the place the reader would look.
4. **Vary the rhythm.** Short sentences next to longer ones. No reflexive lists of three.
5. **Explain jargon only when it changes the reader's decision.** TDP is explained next to the field that asks for it, not in a glossary.
6. **Every heading, paragraph, label and button must have a job.** If it has none, cut it.

**Conventions.** Headings are sentence case. Page titles and the home page's section headings are statements and end with a full stop. Questions keep their question mark. Labels do not: eyebrows, tool names, footer headings and the section headings on the Method and Privacy pages. British spelling. Lists put "and" before the last item. Numbers and units use a space ("340 mm") and the same Western digits in English and Arabic.

**Vocabulary**

| Use | Avoid |
|---|---|
| fits · to verify · conflict · not checked | compatible (for a whole build), approved, safe |
| passes the checks we ran | guaranteed, perfect, certified |
| planned · not built yet | coming soon, revolutionary, next-generation |

**Phrases that are out**, because they say nothing: "Welcome to the future", "Unlock your full potential", "Take your experience to the next level", "Revolutionizing the way you…", "Where innovation meets excellence", slogans built from three one-word beats, and any intro or conclusion that restates the heading.

**Examples from the site**

| Where | Text |
|---|---|
| H1 | Check the fit before you buy. |
| Problem | Parts can look right on paper and still not go together. |
| Honest status | What exists, and what doesn’t yet. |
| Passing verdict | Passes the checks we ran |
| Middle verdict | Fits on paper, with points to verify |
| Failing verdict | Does not fit as entered |
| A measured warning | Only 4 mm to spare (336 mm card, 340 mm limit). Front fans or a radiator can take that space, so check the case maker’s notes. |
| The caveat under every result | A pass means the parts cleared these checks with the numbers you entered. It is not a guarantee that the build will work. |
| 404 | That page isn’t here. |

---

## 9. Structure and honesty labels

### 9.1 Pages

| Page | Job |
|---|---|
| `index.html` | Say what elKaeron is, show the problem, let the reader try the one working tool, then be honest about everything else. |
| `method.html` | The rules: what each check compares, its thresholds, what it misses, and the scope of the parts it knows. |
| `privacy.html` | What is stored on the reader's device, what an optional account stores with Supabase, and what the host may log. |
| `sign-in.html`, `sign-up.html`, `forgot-password.html`, `reset-password.html`, `account.html` | The optional account: one narrow panel using the existing field, button and outline components. Messages are told apart by outline and weight, never by hue. |
| `404.html` | A way back: home and the fit check. Not indexed. |

The home page runs in this order, and each section answers the next question a reader has: **hero** (what is this, and a picture of it) → **problem** (why it matters) → **fit check** (try it now) → **toolkit** (what else exists, labelled) → **audience** (is it for me) → **trust** (why believe it) → **roadmap** (what comes next) → **FAQ** → **community links** → footer.

### 9.2 The four labels

| Label | Meaning | Used today by |
|---|---|---|
| **Working** | Built, tested, behaves as described. | Theme and language |
| **Partial** | Runs, but covers only part of the job. | Fit check |
| **Simulated** | Shows made-up numbers to illustrate an idea. | Nothing |
| **Planned** | Not built yet. | Seven tools |

A label changes only after the tool has been tested and behaves as described. The Method page defines all four.

### 9.3 Where each tool stands

| Tool | Label |
|---|---|
| Fit check | **Partial.** Seven checks on specs the reader types in: socket, memory type, memory slots, board size, graphics card length, CPU cooler height (optional), and power headroom. There is no parts database. |
| Theme and language | **Working.** Light and dark; English and Arabic with right-to-left layout. The Arabic is a first translation that still needs review by a native speaker. |
| PC builder | Planned |
| Hardware specs | Planned |
| Bottleneck analysis | Planned |
| Performance estimates | Planned |
| Build comparison | Planned |
| Benchmark insights | Planned |
| Price snapshots | Planned |

### 9.4 The fit check's rules

| Check | Fits | To verify | Conflict |
|---|---|---|---|
| Socket | CPU and board sockets match | | They differ |
| Memory type | Module generation matches the board | | DDR4 in a DDR5 board, or the reverse |
| Memory slots | Modules ≤ slots | | More modules than slots |
| Board size | Board is no bigger than the case takes | | Board is bigger |
| Graphics card length | 10 mm or more to spare | 0 to 9 mm | Longer than the case allows |
| CPU cooler height (optional) | 5 mm or more to spare | 0 to 4 mm | Taller than the case allows |
| Power headroom | Supply ≥ 1.4 × estimated draw | 1.1 × to just under 1.4 × | Under 1.1 × |

Estimated draw is CPU power plus graphics card power plus a flat 75 W for everything else. A check whose inputs are blank is "not checked", never guessed. Scope today: sockets AM4, AM5, LGA1200, LGA1700 and LGA1851; memory DDR4 and DDR5; boards Mini-ITX, Micro-ATX and ATX. The thresholds are rules of thumb, not standards, and the Method page says so.

---

## 10. Arabic and RTL

Arabic is a first-class interface language, not a translation bolted on. It is also an unreviewed one: **the Arabic text is a first translation and needs a native speaker's review before anyone relies on it.**

- English is in the HTML (so the pages work without JavaScript). Arabic is a dictionary, `assets/js/ar.js`, that `assets/js/i18n.js` loads only when the reader picks Arabic or the browser asks for it. English readers never download it.
- A blocking script sets language, direction and theme before the first paint. While the Arabic dictionary loads, the page is held back (up to 2.5 s) so an Arabic reader never sees English flash first.
- The layout uses logical CSS properties throughout, so mirroring is automatic. Arrows and chevrons are mirrored. The logo and the check marks are not.
- Arabic uses IBM Plex Sans Arabic, a line height of 1.85 and no letter-spacing. The Arabic text quotes with « » (guillemets). The Arabic font subset does not carry them, so they come from the Latin fonts, which do.
- Latin names and numbers inside Arabic sentences ("elKaeron", "GitHub", "Mini-ITX") are wrapped in `<bdi>` and kept on one line, so they cannot be reordered or split. This fixed a real bug: "© 2026 elKaeron" had been displaying as "elKaeron 2026 ©". In the verdict line, a non-breaking space after each colon keeps every label with its number.
- Digits are Western in both languages. The number fields also accept Arabic-Indic and Persian digits when typed.

---

## 11. Quality evidence

What was run, against what, and what it showed. Browser checks ran in headless Chromium (Playwright) against a local server that mimics the GitHub Pages path (`/elkaeron-v2/`). Those scripts live outside the repository, in a scratch lab; the tests that can run anywhere are in `tests/`.

| Area | Result |
|---|---|
| Rule engine and wiring (`node --test`) | 41 tests pass: 16 on the fit-check rules (thresholds, skipped inputs, invalid numbers), 6 on English and Arabic key and placeholder parity, links and fragments, 13 on colour contrast, logo drift, the print rules and Arabic label sizes, and 6 on the site itself (each figure in the hero strip against the code, the base path, every referenced asset, and every character against the font subset). |
| Functional suite | 125 of 125 checks pass, in ten groups: the fit check (presets, validation, results, the copy summary), language and direction, theme, the phone menu, the phone result bar, keyboard, anchors, links and metadata, the 404 page, and the page without JavaScript. The console stayed clean throughout. |
| No JavaScript | The four pages with scripts disabled at 320, 390, 820 and 1440 px (16 combinations): the header keeps its logo at the 96 px minimum or more, the links stay reachable, controls that need a script are hidden, and nothing overflows. The fit check is replaced by a note. |
| Accessibility (axe-core, WCAG 2.0 to 2.2 A and AA plus best practice) | 42 states audited (the four pages, both languages, both themes, each preset, an invalid input, the open menu, the mobile result bar). All but one are clean. The one state has one violation: at 360 px in Arabic in the dark theme, with the form in view and the fixed result bar showing, `target-size` flags one select (`#boardForm`) because the bar covers all but 11 px of it at that scroll position. A fixed bar covers whatever is beneath it at some position, and scrolling clears it. The criterion that bears on a keyboard user, 2.4.11 Focus Not Obscured, was tested directly (next row). axe also leaves a few contrast checks for manual review (text over the hero picture, the unit suffix inside the number fields, the fit check's lead paragraph) because it cannot resolve their background; the browser measurement in 6.4 covers them. |
| Keyboard | Tabbing through the controls of the fit check at 360, 390, 820 and 1440 px, in English and Arabic: 160 focus positions, none under the sticky header or the result bar. On phones the focused control stays at least 27 px clear of the bar. The focus ring is a 2 px outline offset by 3 px, in the ink colour (contrast in 6.4). |
| Layout | 112 combinations (widths 320, 360, 390, 768, 1024, 1280 and 1600, over all four pages, both languages, both themes): no page overflow, no off-screen content, no clipped text, no text under 11.5 px. |
| Contrast | 11,272 text measurements in the browser (section 6.4): none below WCAG, lowest 5.49 : 1. |
| Reduced motion | By default 83 elements transition and 6 animations run. With `prefers-reduced-motion: reduce` none does, and a jump to an anchor lands within 80 ms. |
| Privacy | The page made 11 requests before accounts were added on load, all to its own origin. Using the presets, fields, copy button, disclosure and clear button made none more, and none of the requests is anything but a GET. No cookies and no service worker. Local storage is empty until the theme or the language is changed, and then holds only `elk-theme` and `elk-lang`. |
| HTML | html-validate (recommended rules plus its WCAG checks, with eleven rules switched off: inline styles, void-element style, boolean and empty attribute style, attribute quotes, doctype style, trailing whitespace, subresource integrity, redundant roles, native-element preference and title length): no errors apart from one deliberate one. The fit-check form has no submit button, because results update as you type. The script cancels submission, so pressing Enter in a field does not navigate. |
| Speed (4× CPU slowdown, 1.6 Mbit/s, 40 ms latency) | Desktop: 11 requests, 204.6 KB (about 112.3 KB gzipped), first paint 1.11 s, largest paint 1.34 s, layout shift 0. A 390 px phone: 177.1 KB (about 84.8 KB gzipped), first paint 0.95 s, largest paint 1.14 s, layout shift 0. The Arabic page on a phone: 300.5 KB (about 181.8 KB gzipped), first and largest paint 1.8 s, layout shift 0.0004. The same script on v1 gave 158.4 KB on desktop (about 71.2 KB gzipped), with first paint at 0.88 s, and 0.86 s on a phone. So v2 is 46.2 KB heavier on desktop, of which the hero picture is 39 KB, and it paints 0.23 s later for first paint and 0.46 s later for largest paint. That is the cost of the picture. These are single runs on an emulated connection. A repeat of the v1 run moved the phone's first paint from 0.81 to 0.86 s, so treat differences of 0.05 s as noise. |
| Forced colours | Emulated in Chromium (`forced-colors: active`). In the dark scheme the hero, the fit check with the "Tight graphics card" example loaded (the verdict's dashed outline, hatching and warning icon, the dashed edge on the check to verify, the highlighted example) and the inverted trust band were read from screenshots; in the light scheme the toolkit section was. All stay legible. |
| Print | Chromium's print path (A4, backgrounds off) on two PDFs: the English page in the dark theme with the "Memory mismatch" example loaded, and the Arabic page in the light theme. They were rendered to images and read. The first run found faults, all fixed: with the dark theme on screen the dark palette's tokens survived into print; the first heading was clipped at the top of page 1; and closed disclosures printed closed. A fresh English PDF (15 pages) contains the "What this does not check" list, and the eight closed disclosures that `initPrint()` opened for it were closed again afterwards. |
| Reproducibility | The logo SVGs, icons and fonts were regenerated from the scripts in `brand/` and match the shipped files byte for byte. So do the hero encodes and the social image, when they are made from the shipped render. The 3D render itself is not bit-exact: a clean-checkout render had 98.5% of its 9.72 million colour samples identical to the shipped one, 4,565 off by more than one level, and none by more than 9 of 255. The font build was not deterministic until it stopped updating the font's timestamp. |
| Visual review | Screenshots of the final build, read section by section: the home page at 1440 px in English (light and dark) and in Arabic (dark), and at 390 px in English (dark) and in Arabic (dark and light); the Method page at 1440 px (light and dark) and at 390 px in Arabic; the 404 page; each verdict state; keyboard focus, an invalid field and the open phone menu; the page without JavaScript; forced colours; and the two print PDFs. Reading found three faults, all fixed and read again: Arabic headings that act as labels were set at headline size, the trust band and the lead toolkit row did not invert without JavaScript, and the phone header wrapped to 192–236 px without it. Sets read before the last fixes were rendered again and compared pixel by pixel with what had been read: the English phone page and the Method and 404 pages were identical, and the Arabic pages differed from the result heading downward, which is where the heading fix applies. |

**Not verified:** a screen-reader session (NVDA, VoiceOver or TalkBack); real phones and tablets; Firefox and Safari (everything above is Chromium); Windows High Contrast itself, as opposed to Chromium's emulation of forced colours; a physical printer; a review of the Arabic copy by a native speaker; whether the social profiles linked from the page are live (the links were kept from the original site and were not fetched).

---

## 12. What we ruled out

| Ruled out | Why |
|---|---|
| An NVIDIA-style green-and-black identity, RTX layouts, type or motifs | The brief excludes them. |
| Any hue as an accent, or as a status colour | The brief fixes the palette to black, white and greys. It also keeps results readable in print, in forced colours and for colour-blind readers. |
| Rounded cards, drop shadows, glass, glow, neon, decorative gradients | They decorate and say nothing, and soft shapes read as app interface. |
| A plain letter K, or the name in a generic font | The brief excludes them. |
| Navy and gold | The colours of an existing parts platform's logo. |
| Hardware photographs and vendor 3D models | No rights-cleared images were available. The hero is drawn in code and loads no outside file. |
| Callout labels drawn over the hero picture | Tried on a render and dropped. The picture works better with nothing drawn on it. |
| 8-bit AVIF for the hero | In this near-black image it gave a cool tint and vertical streaks at every quality tried (70 to 88). The shipped encode is 10-bit with full-resolution colour, which does not. |
| Mona Sans, Hubot Sans and Chivo Mono | File size and a Reserved Font Name; collapsed word spaces under tight tracking; a zero that reads as an O (section 6.1). |
| Emoji as icons | They look different on every platform, and the brief excludes them. |
| One bottleneck percentage | It is false precision (section 4). |
| Invented numbers: parts counts, user counts, benchmark results, prices | None exists, so none is shown. The presets use illustrative numbers and say so. |

---

## 13. Maintaining the identity

**Where things live**

| Path | What it is |
|---|---|
| `index.html`, `method.html`, `privacy.html`, `404.html`, `assets/js/ar.js`, `sitemap.xml` | **Generated** by `python3 src/build.py` from `src/strings.py` and `src/strings_js.py`. Edit the source, not the output. |
| `assets/css/site.css` | Hand-written. All tokens are at the top, and the print rules are at the bottom. |
| `assets/js/fitcheck.js` | The rule engine and its page wiring. English strings for the result messages live here. |
| `assets/js/i18n.js`, `theme-init.js`, `main.js` | Language swap, pre-paint settings, entry point (theme, navigation, print). |
| `assets/brand/`, `assets/icons/` | Generated by `brand/build_logo.py` and `brand/export_icons.mjs`. Never edit by hand. |
| `assets/fonts/archivo-latin-var.woff2`, `martian-mono-latin-var.woff2` | Generated by `brand/build_fonts.py`. The Arabic subsets are carried over from v1; no script rebuilds them. |
| `assets/img/hero-*`, `og-image.jpg` | Generated by `brand/hero/` (render, encode, social image). |
| `tests/` | `node --test` from the repository root. No install step. |

`brand/README.md` has the commands and what each one needs.

**Common changes**

- **Change copy.** Edit `src/strings.py` (or `src/strings_js.py` for strings the fit check builds), run `python3 src/build.py`, then `node --test`. If the new text uses a character the fonts do not have, a test names it: add it to `UNICODES` in `brand/build_fonts.py` and rebuild the fonts, or use an icon.
- **Change a colour.** Edit the token in both palettes of `site.css`, the matching entry in `brand/brand_lib.py` if it appears in the logo, the `theme-color` metas in `src/build.py`, the `colors` constant in `assets/js/main.js` (the browser's theme colour) and `manifest.webmanifest`. Run `python3 src/build.py`, `python3 brand/build_logo.py`, `node brand/export_icons.mjs` and `node --test`. A colour that drops under its contrast minimum, a logo that drifts from the CSS, or a token missing from the print rules fails the tests.
- **Add a tool.** Add it to the toolkit with a label. It is Planned until it runs. Update the roadmap, the Method page if it has rules, and the FAQ if it changes an answer.
- **Move a label up.** Test the tool first. The label is a claim.
- **Host somewhere else.** Set `ORIGIN` and `BASE_PATH` at the top of `src/build.py` and rebuild. Then change the other places that hold the address: the last line of the copied summary in `assets/js/fitcheck.js`, `ADDRESS` in `brand/hero/og.mjs` (and rebuild the social image), `GH` in `src/strings.py` if the repository changes, the live-site line in `README.md`, and the addresses asserted in `tests/site.test.mjs`. `404.html` uses absolute paths from `BASE_PATH`, so it is only correct under the path it was built for.

The dates on the Method and Privacy pages (`RULES_DATE`, `PRIVACY_DATE` in `src/strings.py`) are content, not build stamps. Update them by hand when the text of those pages changes. `sitemap.xml` has no `lastmod`, because a wrong one is worse than none.

---

## 14. Open items

1. **Native review of the Arabic text.** It is a careful first translation, nothing more.
2. **Licence.** The repository has no licence file, so by default all rights are reserved. Choosing one (and saying so on the site, if the code is meant to be open) is the owner's decision. The fonts keep their own OFL licences.
3. **Trademark search** before registering the name or the mark.
4. **A parts database with sources.** Everything marked Planned that needs data (hardware specs, bottleneck analysis, performance estimates, build comparison, benchmark insights, price snapshots) depends on it. The fit check will gain more checks (BIOS support, tested memory lists, power connectors) when it exists.
5. **Assistive-technology and cross-browser testing** (section 11, "Not verified").
6. **Check the social profiles** are live and still the right accounts.
7. **Hosting root.** `robots.txt` has to sit at the root of the domain to have any effect. On a GitHub Pages project path (`/elkaeron-v2/`) it would be ignored, so none is shipped. It becomes useful if the site moves to its own domain.
8. **Which repository the site links to.** The "Source code" and footer links, and the Method page's link to the code, point at this repository, `github.com/mo7amedxv/elkaeron-v2` (`GH` in `src/strings.py`), because that is where this code lives. The original repository, `mo7amedxv/elkaeron`, still exists and still holds v1. If v2 is meant to replace it, change `GH` and rebuild.
9. **The phone result bar.** It is fixed to the bottom of the screen while the form is in view and the result is not, so a reader sees the verdict change as they type. At one scroll position it covers part of a control (section 11, accessibility). If that trade-off is not wanted, the alternative is to show the verdict inline above the form on phones.
