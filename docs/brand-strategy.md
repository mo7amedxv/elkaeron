# elKaeron brand strategy

Identity v1, December 2026.

This is the working reference for how elKaeron looks, sounds and behaves. It records each decision with the evidence behind it. Where something has not been verified, it says so (section 14).

**Contents:** [1 Decision summary](#1-decision-summary) · [2 Starting point](#2-starting-point) · [3 Positioning](#3-positioning) · [4 What the research changed](#4-what-the-research-changed) · [5 Personality](#5-personality) · [6 Visual system](#6-visual-system) · [7 Logo](#7-logo) · [8 Voice](#8-voice-and-tone) · [9 Structure and honesty labels](#9-structure-and-honesty-labels) · [10 Arabic and RTL](#10-arabic-and-rtl) · [11 Quality evidence](#11-quality-evidence) · [12 What we ruled out](#12-what-we-ruled-out) · [13 Maintaining the identity](#13-maintaining-the-identity) · [14 Open items](#14-open-items)

---

## 1. Decision summary

| | |
|---|---|
| **What elKaeron is** | A PC-building toolkit in early development. One tool is partly built (the fit check). One feature works (theme and language). Seven tools are named, labelled and not built. |
| **The idea** | Show the work. Every verdict names the numbers it compared and lists the checks it did not run. |
| **Colour** | Petrol `#0B5C63` for action and trust. Iris `#5346CE` for the "key" piece. Warm paper `#F5F3EE` in light mode, deep teal-black `#0A1416` in dark mode. Green, amber and red appear only in results. |
| **Logo** | Two pieces with a keyed notch between them: a body and a key that seats into it. The wordmark's `l` and `K` repeat the idea. |
| **Type** | Instrument Sans, JetBrains Mono and IBM Plex Sans Arabic, all self-hosted under the SIL Open Font License. |
| **Voice** | Plain and specific. Confident about what exists, direct about what does not. |
| **Honesty system** | Four labels on every tool (Working, Partial, Simulated, Planned). A label moves up only after the tool has been tested. |

---

## 2. Starting point

The repository at commit `4f07d9c` (63 commits, one branch, no tags) held one Arabic, right-to-left page.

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
| Material Design's dark-theme guidance | Dark grey beats pure black. Desaturate tones. Use the saturated brand colour on one or two elements. | Dark background `#0A1416`. Brand tones lightened and softened in dark mode. |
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
| **Modern** | A single variable-weight grotesque, a tight grid, equal care for light and dark, no decoration left over from older gaming sites. |
| **Trustworthy** | Status labels, a "What this does not check" section under every result, no analytics, no cookies, no accounts. |
| **Confident** | Short declarative headings. Gaps are stated plainly instead of softened. |
| **Premium** | Restraint: two brand colours, warm paper, generous spacing, one soft shadow, no gradients or glow. |
| **Approachable** | A beginner can press an example and see a result before typing anything. The same page gives an expert the rules and a copyable summary. |

---

## 6. Visual system

### 6.1 Directions explored

Five colour directions were built and measured against the same tests: contrast in both themes, and how far each accent sits from the three status hues (pass green 148°, warning amber 37°, conflict red 3°). An accent within about 10° of a status hue risks being read as one.

| # | Direction | Primary / accent hue | Accent on light background | Accent to nearest status hue | Outcome |
|---|---|---|---|---|---|
| 1 | Petrol & Gold | 185° / 42° | 3.3 : 1 | 9° | **Petrol kept, gold dropped.** Gold sits 9° from the warning amber, so a brand accent would read as a warning. A navy-and-gold mark is also already used by a well-known parts platform. |
| 2 | Graphite & Cobalt | 228° / 183° | 4.4 : 1 | 33° | Passed every test and was the safe choice. Cobalt on graphite is the default look of developer tooling, so it would not have been recognisably ours. |
| 3 | Ink & Vermilion | near-black / 12° | 4.7 : 1 | 9° | The vermilion accent is 9° from the conflict red. Brand colour and error colour would blur. |
| 4 | Forest & Lime | 132° / 78° | **2.9 : 1** | 46° (primary is **18°** from pass green) | Lime on the light background falls under the 3 : 1 minimum for graphics, and the primary is nearly the "fits" colour. Green on black is also the territory the brief asked us to avoid. |
| 5 | Slate & Copper | 209° / 23° | 4.0 : 1 | 9° | Copper sits 9° from the warning and conflict hues. |
| **6** | **Petrol & Iris** | **185° / 246°** | **6.0 : 1** | **97°** | **Chosen.** Direction 1's petrol, with iris in place of gold. |

Petrol is the closest the final palette gets to a status hue: 36° from pass green in light mode, 42° in dark. Two things make that safe: petrol never fills a verdict panel, and status is never shown by colour alone (section 6.7).

### 6.2 The palette

All values are CSS custom properties in `assets/css/site.css`; `tests/brand.test.mjs` reads them from there.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#F5F3EE` | `#0A1416` | Page |
| `--surface` | `#FCFBF8` | `#101C1F` | Panels (the fit check, the figure) |
| `--sunken` | `#ECE9E1` | `#070F11` | Bands and recessed areas |
| `--ink` | `#14201F` | `#EAF0EE` | Body text, headings |
| `--ink-2` | `#43514F` | `#A9B7B5` | Secondary text |
| `--ink-3` | `#566360` | `#8A9A98` | Labels and captions |
| `--line` | `#D9D5CA` | `#213236` | Hairline rules |
| `--line-strong` | `#798583` | `#5F7376` | Control edges |
| `--primary` | `#0B5C63` | `#6FCBD3` | Links, primary button, the logo's body |
| `--primary-hover` | `#084850` | `#8DD9DF` | Hover |
| `--on-primary` | `#FFFFFF` | `#05181A` | Text on the primary button |
| `--primary-tint` | `#E1EDEB` | `#12292D` | Partial label |
| `--iris` | `#5346CE` | `#A8A4F5` | Focus ring, the logo's key, Simulated label, example note |
| `--iris-tint` | `#E9E6FA` | `#201E3F` | Example note and Simulated label background |
| `--pass-fg` / `--pass-bg` | `#17613A` / `#E0F0E5` | `#7FD6A0` / `#123022` | Fits |
| `--warn-fg` / `--warn-bg` | `#7A4B00` / `#F8E7C2` | `#F0C46A` / `#3A2C0E` | To verify |
| `--fail-fg` / `--fail-bg` | `#9C1F18` / `#F9DDDA` | `#FF9C92` / `#3C1714` | Conflict |
| `--unk-fg` / `--unk-bg` | `#4A5755` / `#E8E5DC` | `#A9B7B5` / `#1B2A2D` | Not checked, Planned |

Surfaces lean warm in light mode and teal in dark mode, and the ink is tinted toward the primary's hue, so text and background belong to the same family. Dark mode is never pure black or pure white.

### 6.3 Colour rules

1. **Petrol means "you can act on this"**: links, the primary button, the Partial label.
2. **Iris is the key**: the focus ring, the Simulated label, the example note, the key half of the logo.
3. **Green, amber and red belong to results.** They never decorate anything.
4. At most two brand colours are on screen together. There are no gradients, no glow and no neon. Panels get one soft shadow.

### 6.4 Contrast

`tests/brand.test.mjs` computes WCAG contrast for 34 foreground/background pairs per theme (68 in total) and fails if any drops below its minimum: 4.5 : 1 for text, 3 : 1 for control edges, icons and the focus ring.

| | Light | Dark |
|---|---|---|
| Body text on page | 15.1 : 1 | 16.2 : 1 |
| Links (petrol) on page | 7.0 : 1 | 9.9 : 1 |
| Weakest text pair (`ink-3` on its worst background) | 5.17 : 1 | 5.92 : 1 |
| Weakest non-text pair (control edge on its worst background) | 3.15 : 1 | 3.48 : 1 |
| Focus ring on page | 6.0 : 1 | 8.3 : 1 |

Text that sits on drawings (the hero schematic's labels, the chips over it) cannot be measured by axe, so it was measured by hand: 36 samples per theme, lowest 5.47 : 1 in light and 6.36 : 1 in dark.

### 6.5 Typography

| Role | Font | Notes |
|---|---|---|
| Headings, body | **Instrument Sans** (variable, Latin) | Body 17 px on a 1.62 line. Headings weight 600, balanced wrapping. H1 scales from 40 to 68 px. |
| Labels, units, numbers, rule values | **JetBrains Mono** (variable, Latin) | Eyebrows are 13 px, weight 600, 0.07 em tracking, uppercase. Numbers use tabular figures. |
| Arabic | **IBM Plex Sans Arabic** (400 and 600) | Line height 1.85. Letter-spacing is forced to 0, because tracking breaks joined letters. |

All fonts are self-hosted as WOFF2 with `font-display: swap`. The English pages download about 41 KB of fonts. Licences and notices are in `assets/fonts/LICENSE.txt`. The Instrument Sans and JetBrains Mono files are subsets (Latin only); the Arabic files are the two weights in use.

### 6.6 Layout and shape

Content is 1,180 px wide at most, with gutters of 20 to 44 px. Corner radii are 8, 12 and 18 px. Structure comes from 1 px rules and white space; panels are kept for things you operate or inspect (the fit check, its result and the hero schematic). Each home-page section has its own layout on purpose: a ruled list for the toolkit, a numbered list for the commitments, three ruled columns for the audiences, four columns for the roadmap, a two-column split for the FAQ. No two sections share a card grid.

### 6.7 Icons and illustration

- **Icons** are custom inline SVG line icons: 1.75 px stroke, round caps, `currentColor`. There is no icon font, and no emoji is used as an interface icon. Social links are text plus an external-link icon, with no brand glyphs.
- **State is never colour alone.** Each state has its own icon shape and a word. Results: check in a circle (Fits), triangle (To verify), cross in a circle (Conflict), circle with a dash (Not checked). Tool labels: check in a circle (Working), half-filled circle (Partial), dotted circle (Planned), dashed circle (Simulated).
- **The hero figure** is a custom schematic: a board with a CPU socket (pin-1 triangle marked), four memory slots, a graphics card with its clearance line (305 mm against a 340 mm limit) and a supply bar (750 W against about 445 W). Four numbered markers map to the four checks. It is captioned "Example build, as loaded in the fit check" and "Schematic, not to scale". The social-sharing image reuses it.
- **No photography.** No hardware photos, stock imagery or 3D renders are used, because none with cleared rights were available and none would have said more than the schematic.

### 6.8 Motion

Motion is limited to the hero figure drawing itself in once (parts slide and seat over 0.6 to 0.9 s) and short hover and focus transitions. With `prefers-reduced-motion: reduce`, all of it is removed and anchor scrolling becomes instant. This was measured, not assumed (section 11).

---

## 7. Logo

### 7.1 The idea

Processors and sockets are keyed: a triangle in one corner of the chip and a chamfer in the socket mean there is only one way to seat them. That is the product's subject, a part either fits or it does not, so it became the mark.

The **symbol** is a rounded square split by a vertical seam. The left piece, the body, is petrol. The right piece, the key, is iris, and its pointed edge seats into a 90-degree notch cut into the body, with a uniform gap between them. The gap matters. The pieces fit, and the visible seam says that fit is something you check.

The **wordmark** is "elKaeron", exactly: lowercase `e` and `l`, capital `K`. It is Instrument Sans at weight 640 converted to outlines (so nothing needs the font to display it), with two letters drawn by hand:

- The **`l`** has its top-left corner cut at 45°, the pin-1 chamfer printed on processor corners.
- The **`K`** is a stem with a V notch, and its arm and leg form a chevron that seats into the notch with the same kind of seam as the symbol.

The symbol is not a letter K. It is a pair of seated parts, and by eye it does not resemble any mark it was compared with (section 7.5).

### 7.2 Construction

Symbol, in a 100-unit square: corner radius 22. Seam at x = 58. Notch half-height 18 before the gap is applied, giving a 90° point: the key's tip sits at x = 44.95 and the bottom of the body's notch at x = 35.05. Gap 7 units, measured perpendicular to every seam edge (9.9 units horizontally at the tip).

Small-size drawing, for 16 to 32 px: gap 8.5, notch half-height 20. At 16 px the seam would otherwise close up.

Lockup: the symbol, a fixed gap, then the wordmark. It is 6.017 times as wide as the symbol is tall. The symbol never touches, covers or sits behind the wordmark.

### 7.3 Files

| File | Use |
|---|---|
| `assets/brand/elkaeron-logo.svg` | Primary horizontal lockup, for light backgrounds |
| `assets/brand/elkaeron-logo-on-dark.svg` | Lockup for dark backgrounds |
| `assets/brand/elkaeron-logo-mono-black.svg`, `-mono-white.svg` | One-colour lockups (print, stamps, anything over a photograph) |
| `assets/brand/elkaeron-symbol.svg`, `-on-dark`, `-mono-black`, `-mono-white` | Standalone symbol in the same four versions |
| `assets/brand/elkaeron-app-icon.svg` | Symbol on a petrol tile, with room around it for rounded masks |
| `assets/icons/favicon.svg` | Small-size drawing. Follows the browser's light or dark scheme |
| `assets/icons/favicon.ico` | 16, 32 and 48 px |
| `assets/icons/apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Home-screen and install icons (raster exports) |

Every logo SVG has a proper `viewBox`, a transparent background, no embedded raster and one `<title>`. Use them through `<img>` or a CSS background, because each file's title carries the id `t`, which would collide if the same file were inlined twice.

### 7.4 Rules

- **Clear space:** at least half the symbol's height on every side.
- **Minimum size:** the lockup at 96 px wide (the symbol is then 16 px tall). Below that, use the symbol alone. For 16 to 32 px use the small-size drawing.
- **One-colour use:** petrol and iris are close in lightness (1.15 : 1 in light, 1.2 : 1 in dark), so in a single colour the two pieces are told apart only by the seam. Use the mono files, and do not shrink them below the minimum.
- **Do not** recolour one piece, add gradients, shadows or outlines, stretch, rotate, or set the name in another typeface. **Do not mirror it** for Arabic; arrows and chevrons are mirrored in right-to-left layouts, the logo is not.

### 7.5 What was tested

The lockup was rendered at 72, 84, 96, 120 and 144 px on both backgrounds, enlarged three times with nearest-neighbour scaling and inspected. At 72 px the wordmark was still readable but the fine detail in the K was gone, so the minimum is set at 96 px. The favicon was rendered at 16 and 32 px under both colour schemes against typical tab colours. `tests/brand.test.mjs` checks that the SVGs use the CSS colours, that the mono files are one colour, and that none has a background or a raster.

The logo set can be regenerated from `brand/build_logo.py`, and it reproduces the committed SVGs byte for byte.

Not done: a formal trademark search, and a favicon check in real browser tabs. The mark was compared by eye against the PCPartPicker logo and against the brief's exclusions. That is not clearance.

### 7.6 Concepts that were dropped

Sixteen variants were drawn and judged at 128, 48, 32 and 16 px: a socket with a part, a bayonet ring, a bracket, a dovetail, strips and fingers, a diagonal seat, and a family of stepped seams. The stepped seams turned into hairlines at 32 px and below. The notch won because it is one shape with one gap, and it still reads as a seam at 16 px.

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
| Honest status | What exists, and what doesn't yet. |
| Passing verdict | Passes the checks we ran |
| Middle verdict | Fits on paper, with points to verify |
| Failing verdict | Does not fit as entered |
| A measured warning | Only 4 mm to spare (336 mm card, 340 mm limit). Front fans or a radiator can take that space, so check the case maker's notes. |
| The caveat under every result | A pass means the parts cleared these checks with the numbers you entered. It is not a guarantee that the build will work. |
| 404 | That page isn't here. |

---

## 9. Structure and honesty labels

### 9.1 Pages

| Page | Job |
|---|---|
| `index.html` | Say what elKaeron is, show the problem, let the reader try the one working tool, then be honest about everything else. |
| `method.html` | The rules: what each check compares, its thresholds, what it misses, and the scope of the parts it knows. |
| `privacy.html` | What is stored (a theme and a language choice, on the reader's device), what is not (everything else), and what the host may log. |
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
- Arabic uses IBM Plex Sans Arabic, a line height of 1.85 and no letter-spacing.
- Latin names and numbers inside Arabic sentences ("elKaeron", "GitHub", "Mini-ITX") are wrapped in `<bdi>` and kept on one line, so they cannot be reordered or split. This fixed a real bug: "© 2026 elKaeron" had been displaying as "elKaeron 2026 ©". In the verdict line, a non-breaking space after each colon keeps every label with its number.
- Digits are Western in both languages. The number fields also accept Arabic-Indic and Persian digits when typed.

---

## 11. Quality evidence

What was run, against what, and what it showed. Everything here was tested in headless Chromium (Playwright) against a local server that mimics the GitHub Pages path (`/elkaeron/`). The scripts live outside the repository, in a scratch lab; the tests that can run anywhere are in `tests/`.

| Area | Result |
|---|---|
| Rule engine and wiring (`node --test`) | 30 tests pass: 16 on the fit-check rules (thresholds, skipped inputs, invalid numbers), 6 on English/Arabic key and placeholder parity, links and fragments, 8 on colour contrast and logo drift. |
| Functional suite | 125 of 125 pass: validation messages, copy summary, example label, presets, theme and language, drawer, 86 links (30 external, all `noopener`), metadata, asset requests, the 404 at depth, no-JavaScript fallback, and a clean console. |
| Accessibility (axe-core, WCAG 2.0 to 2.2 A and AA plus best practice) | 42 states audited (4 pages, 2 languages, 2 themes, each preset, an invalid input, the open menu, the mobile result bar): 0 violating nodes. The remaining "needs review" items are text over drawings, measured by hand (section 6.4). |
| Keyboard | 60 tab stops. Focus ring at least 2 px. Targets at least 24 px. The sticky header does not cover the focused element. |
| Layout | 112 combinations (widths 320, 360, 390, 768, 1024, 1280 and 1600, over all four pages, both languages, both themes): no page overflow, no off-screen content, no clipped text, no text under 11.5 px. |
| Reduced motion | With `prefers-reduced-motion: reduce`: 0 transitions, 0 animations, instant scrolling. Without it, the hero figure animates and 45 elements carry transitions. |
| Privacy | While using the presets, fields, copy button, disclosure and clear button, the page made 0 further requests. Only its own origin is contacted. 0 cookies, 0 service workers, and only `elk-theme` and `elk-lang` in local storage. |
| HTML | html-validate (recommended rules plus its WCAG checks, with a few purely stylistic rules switched off): no errors apart from one deliberate one. The fit-check form has no submit button, because results update as you type. Pressing Enter in a field does not submit or navigate. |
| Speed (4× CPU slowdown, 1.6 Mbit/s, 40 ms latency) | First paint about 0.85 s on desktop and on a 390 px phone. Layout shift 0. 10 requests, 159 KB (about 71 KB if gzipped). The Arabic page loads two more fonts and the dictionary (283 KB), and first paints at about 1.6 s on the same profile. |
| Forced colours and print | Styles exist and were checked by emulation in Chromium. In forced-colours mode the selected example now uses the system selection colours and a heavier border (a first attempt was unreadable, and was fixed after screenshots showed it). |

**Not verified:** a screen-reader session (NVDA, VoiceOver or TalkBack); real phones and tablets; Firefox and Safari; actual printing; Windows High Contrast itself; whether the social profiles linked from the page are live (the links were kept from the original site and were not fetched).

---

## 12. What we ruled out

| Ruled out | Why |
|---|---|
| An NVIDIA-style green-and-black identity, RTX layouts, type or motifs | The brief excludes them, and the palette work confirmed that lime fails on contrast. |
| Navy and gold, a gold piece seated in a dark body | Too close to an existing parts platform's mark. |
| Neon, glow, gradients, heavy glass effects, floating cards | They decorate and say nothing. |
| A plain letter K, or the name in a generic font | The brief excludes them. |
| Hardware photography and 3D renders | No rights-cleared images were available; the schematic says more. |
| Emoji as icons | They look different on every platform, and the brief excludes them. |
| One bottleneck percentage | It is false precision (section 4). |
| Invented numbers: parts counts, user counts, benchmark results, prices | None exists. Nothing on the site is simulated. |

---

## 13. Maintaining the identity

**Where things live**

| Path | What it is |
|---|---|
| `index.html`, `method.html`, `privacy.html`, `404.html`, `assets/js/ar.js`, `sitemap.xml` | **Generated** by `python3 src/build.py` from `src/strings.py` and `src/strings_js.py`. Edit the source, not the output. |
| `assets/css/site.css` | Hand-written. All tokens are at the top. |
| `assets/js/fitcheck.js` | The rule engine and its page wiring. English strings for the result messages live here. |
| `assets/js/i18n.js`, `theme-init.js`, `main.js` | Language swap, pre-paint settings, entry point. |
| `assets/brand/`, `assets/icons/favicon.svg` | Generated by `python3 brand/build_logo.py`. Never edit by hand. |
| `assets/icons/*.png`, `favicon.ico`, `assets/img/og-image.png` | Raster exports of the same geometry. |
| `tests/` | `node --test` from the repository root. No install step. |

**Common changes**

- **Change copy.** Edit `src/strings.py` (or `src/strings_js.py` for strings the fit check builds), run `python3 src/build.py`, then `node --test`.
- **Change a colour.** Edit the token in `site.css`, and the matching palette entry in `brand/brand_lib.py` if it appears in the logo. Run `python3 brand/build_logo.py` and `node --test`. A colour that drops under its contrast minimum, or a logo that drifts from the CSS, fails the tests.
- **Add a tool.** Add it to the toolkit with a label. It is Planned until it runs. Update the roadmap, the Method page if it has rules, and the FAQ if it changes an answer.
- **Move a label up.** Test the tool first. The label is a claim.
- **Host somewhere else.** Set `ORIGIN` and `BASE_PATH` at the top of `src/build.py` and rebuild. `404.html` uses absolute paths from `BASE_PATH`, so it is only correct under the path it was built for.

The dates on the Method and Privacy pages (`RULES_DATE`, `PRIVACY_DATE` in `src/strings.py`) are content, not build stamps. Update them by hand when the text of those pages changes. `sitemap.xml` has no `lastmod`, because a wrong one is worse than none.

---

## 14. Open items

1. **Native review of the Arabic text.** It is a careful first translation, nothing more.
2. **Licence.** The repository has no licence file, so by default all rights are reserved. Choosing one (and saying so on the site, if the code is meant to be open) is the owner's decision. The fonts keep their own OFL licences.
3. **Trademark search** before registering the name or the mark.
4. **A parts database with sources.** Everything marked Planned that needs data (hardware specs, bottleneck analysis, performance estimates, build comparison, benchmark insights, price snapshots) depends on it. The fit check will gain more checks (BIOS support, tested memory lists, power connectors) when it exists.
5. **Assistive-technology and cross-browser testing** (section 11, "Not verified").
6. **Check the social profiles** are live and still the right accounts.
7. **Hosting root.** `robots.txt` has to sit at the root of the domain to have any effect. On a GitHub Pages project path (`/elkaeron/`) it would be ignored, so none is shipped. It becomes useful if the site moves to its own domain.
