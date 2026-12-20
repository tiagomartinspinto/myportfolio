# Design System

This document records how the portfolio's identity (see `PROJECT_DIRECTION.md`) shows up
visually and spatially: tokens, type roles, layout, components, media treatment, motion,
and the guardrails that keep them from drifting. It describes the implemented system in
`styles.css` and `background.js`; when this file and the stylesheet disagree, the
stylesheet is the evidence and this file should be corrected. Exact values record the
current state rather than requirements: they may change deliberately as long as the
principles hold. Interaction and focus behaviour belongs in `PROJECT_DIRECTION.md` /
`PROJECT_STATUS.md` and is only referenced here where it has a visual consequence.

## 1. Tokens

Only values that the implementation actually uses as a system. Values marked
`(literal)` are not CSS variables today.

```yaml
colors:                      # :root custom properties
  background:    "#0a0a0a"   # page field; also <meta name="theme-color">
  surface:       "#111111"   # media frames, empty image wells
  surface-soft:  "#151515"   # gallery thumbnail wells
  detail-field:  "#0d0d0d"   # (literal) inline project-detail background
  border:        "#333333"   # routine hairlines
  border-strong: "#4a4a4a"   # inline project-detail outline
  text:          "#d7d7d7"   # names, headings, hover/active text
  muted:         "#a3a3a3"   # prose, links, secondary shell text
  faint:         "#8f8f8f"   # labels, metadata, inactive controls
  accent:        "#86d9a3"   # identity mark + archive-level state only

typography:
  sans: '"Helvetica Neue", Helvetica, Arial, sans-serif'
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace'
  mono-weight: 400            # only weight shipped (self-hosted woff2)
  sans-weights: [400, 500]    # 500 for project titles only
  shell-size: 14px            # 13px at ≤760px
  shell-tracking: 0.08em
  body-line-height: 1.45
  underline-offset: 0.18em

layout:
  max-width: 1080px
  gutter: 16px                # each side; 10px at ≤760px
  grid-columns: [4, 3, 2, 1]  # >1100 / ≤1100 / ≤760 / ≤520
  grid-gap: "16px 14px"       # row col; "16px 12px" at ≤760px
  breakpoints: [1100px, 760px, 520px, 480px]

radius:
  grid-media: 4px             # project-card image frame only
  everything-else: 0

motion:
  quick: 160ms                # image load fade, enlarge hint
  state: 180ms                # borders, title/category colour, detail reveal
  colour-reveal: 360ms        # grayscale → colour
  entry: 420ms                # shell and card build
  card-stagger: "42ms × index + 180ms"
  background-fade: 800ms
  easing: ease
```

## 2. Visual Position

A dark, flat, quiet field on which documentation of the work is the brightest and most
colourful thing. The interface is thin: hairline borders, small monospace labels, no
fills behind controls, no shadows used for elevation. Density is compact — four columns
of near-square images at desktop with short captions — so the breadth of the practice
reads at a glance.

- **Two voices.** Monospace (mostly uppercase, tracked) speaks for the interface and for
  metadata; the sans speaks for names and prose. The division signals "system" versus
  "record" without any other ornament.
- **One accent.** A single soft green marks identity (the `:-]` mark) and archive-level
  state (active lens, lens matches, selected project). Everything else is grey.
- **Grayscale as rest state.** Archive thumbnails wait in grayscale and take on colour
  when they are relevant — hovered, focused, matched by a lens, or selected. Colour is
  therefore information, and the work's own colour is never competing with UI colour.
- **Computational atmosphere, not a theme.** A sparse particle-and-line field drifts
  briefly, then rests, behind everything at very low opacity, with a faint radial lift
  at the top of the page. It suggests a sketch running in the background; it never
  carries content and should be easy to ignore.
- **Negative space is structural, not generous.** Space separates groups; it is not used
  to make things feel "premium". Sections are close together; the page is short.

**Authored elements to protect.** These small, specific gestures make the site a personal
environment rather than a competent template, and are exactly what generic cleanup would
remove:

- the `:-]` mark in the header, in the accent colour;
- the informal "Message me!" contact label;
- the footer About text set in short broken lines, like a small poem;
- the Processing-like particle background;
- lenses as overlapping, non-exclusive views that re-colour matches instead of filtering;
- grayscale thumbnails that take on colour through state;
- the project unfolding inline within the archive rather than in a separate view;
- the `::` loading glyph.

The overall tone is quiet and precise, with these touches keeping it slightly playful.

## 3. Colour Roles

| Token | Use for | Do not use for |
|---|---|---|
| `background` | page field, lightbox reference tone | component fills |
| `surface` | wells behind media (card image, detail frame) and placeholders | panels, cards, buttons |
| `surface-soft` | gallery thumbnail wells | any text-bearing surface |
| `detail-field` `#0d0d0d` | the inline project detail only — one step off the page | other containers |
| `border` | card image frame, detail media frame, caption rule, gallery thumbs, header/footer rules | emphasis |
| `border-strong` | the inline project-detail outline | routine dividers |
| `text` | card and detail titles, footer heading, hover/active state of grey controls, active gallery thumb | long prose |
| `muted` | description prose, `dd` values, card one-liners, links, brand, contact, captions | labels that should recede |
| `faint` | `dt` labels, category/tag text, card metadata, inactive lens controls, loading, placeholders | prose; text on `surface` where legibility matters |
| `accent` | site mark; active lens (text + underline); lens-match border and matching category; selected card border + title | hover states, links, decoration, detail-internal state, backgrounds |

Translucent literals (not tokenized today):

- **Derived from tokens** — lens-match border `rgba(134,217,163,0.72)` and inset
  `…0.18` are `accent` at reduced strength; the enlarge-hint chip
  `rgba(13,13,13,0.72)` is `detail-field` at reduced strength. Candidates for
  tokenization, not inconsistencies.
- **Legitimate one-offs** — focus outline `rgba(255,255,255,0.42)`; selection
  `rgba(255,255,255,0.16)`; page glow `rgba(255,255,255,0.025)`; lightbox
  `rgba(0,0,0,0.92)` over a `0.88` backdrop; canvas particles `rgba(205,205,205,0.22)`
  and lines `rgba(190,190,190,≤0.055)`. All neutral white/black at fixed alpha.

Measured contrast on `#0a0a0a`: text 13.8:1, muted 7.9:1, faint 6.1:1, accent 11.8:1.
On `surface` (`#111`) muted is 7.5:1 and faint 5.8:1. Keep the order text > muted >
faint; raise or lower them together rather than collapsing the hierarchy.

## 4. Typography

The scale is deliberately small: one shell size, one body size, one display role.
Weight is almost flat (mono 400; sans 400/500). No bold, no italics in the UI.

| Role | Family | Size / line-height | Case / tracking | Colour |
|---|---|---|---|---|
| Brand name | mono | shell | UPPER / 0.08em | muted |
| Site mark `:-]` | mono | shell | 0.08em | accent |
| Contact link | mono | shell | UPPER / 0.08em | muted → text |
| Lens controls | mono | shell | UPPER / 0.08em | faint → text; active accent + underline |
| Card title | sans 500 | 1rem / 1.1 | sentence | text (accent when selected) |
| Card metadata (year, categories) | mono | 11px / 1.35 (10px ≤480) | as authored / 0.03em | faint (matching category accent) |
| Card one-liner | sans | 0.92rem | sentence, up to two lines then ellipsis (full text ≤760) | muted |
| Detail title | sans 500 | clamp(1.55rem, 2.4vw, 2.35rem) / 1.02; ≤760 clamp(1.32rem, 7vw, 1.8rem) / 1.05 | as authored | text |
| Meta labels `dt` | mono | shell | UPPER / 0.08em | faint |
| Meta values `dd`, description | sans | 16px / 1.45 | sentence | muted |
| Categories in detail | mono | shell | UPPER / 0.08em | faint |
| Project links | sans | 16px | underlined | muted → text |
| Captions (detail, lightbox) | mono | 12px / 1.4 | sentence | muted |
| Footer heading | mono | shell | UPPER / 0.05em | text |
| Footer text / links | mono | shell / 1.35 | sentence / 0.02em; links underlined | muted → text |
| Loading `::`, placeholders | mono | shell | 0.08em | faint |

Rules: uppercase tracked mono = interface labels and navigation; sentence-case mono =
data values and small print (card metadata, captions, footer); sans = anything a person
reads as content (project names, roles, descriptions). The largest type on the page is a
project title inside an open detail — there is no page-level hero heading (the `h1` is
visually hidden).

## 5. Spacing and Geometry

No formal scale exists; values sit on an even-pixel ladder
`2 · 4 · 6 · 8 · 10 · 14 · 16 · 18 · 22 · 24` with occasional fine adjustments (3, 7, 11).
Three bands recur:

- **Inside components (2–10px):** card body gap 6 / top 8; meta row gaps 2/7; `dt`→`dd`
  3; meta, description and media gaps 10; tag gaps 8/10; gallery gap 8; caption padding
  10/12.
- **Between component parts (12–18px):** detail padding 14; detail columns 16; copy stack
  14 (11 ≤760); lens row gap 8/16 and 18 below; grid gaps 16/14.
- **Between regions (22–44px):** main padding 24 top / 44 bottom (18/30 ≤760); footer
  22/28 (18/24 ≤760); footer column gap 22 (18 ≤760).

At ≤760px values shrink by a few pixels each rather than by a ratio. Keep new spacing on
the ladder and in the right band instead of introducing a new scale.

Geometry: rectangles with 1px lines. The only radius is 4px on grid image frames
(clipped with `clip-path` so zoomed thumbnails respect it in WebKit). Detail frame,
gallery thumbs, detail container, and lightbox are square.

Control sizes: close controls 28×28; lens and contact controls grow to ≥24px tall at
≤760px without changing text size; project links grow to 36px tall at ≤760px; gallery
thumbs are ≥88px square on mobile.

## 6. Layout

**Shell.** One centred column, `min(100% − 2×gutter, 1080px)`. Header rule spans the
viewport; everything else, including the footer rule, sits inside the column.

**Header.** Three-part grid `1fr auto 1fr`: brand left, mark centred, contact right,
~54px tall. All three are shell-size mono — no element dominates. At ≤760px it becomes
two rows: brand + mark, then contact left-aligned.

**Archive.** Lens controls, then the grid: 4 / 3 / 2 / 1 columns. Every card is image
(fixed 0.96 aspect) + title + metadata + one line, so rows align without masonry.
Order is newest first, exactly as authored in `data/projects.js`; lenses never reorder,
hide, or regroup cards.

**Inline project detail.** Inserted after the last card of the selected card's row and
spanning the full grid (`grid-column: 1 / -1`), so the row stays complete, the selected
card stays visible directly above, and the remaining cards continue below. Placement
follows the current column count and is recalculated on resize; DOM order matches the
visual order. The detail has no kicker above the title: Year and Type are in the
metadata list. Internal
layout is media left (`1.08fr`) / copy right (`minmax(230px, 0.92fr)`), stacking to one
column at ≤1100px. Close sits top-right above the content. One detail at a time; the
archive continues below it in normal flow.

**Recent and upcoming.** There is no introduction text: the lens controls and archive sit
directly below the header (`SITE.intro` is empty, which hides `#site-intro`). After the
archive, a "Recent and upcoming" list (mono, shell size, date column then text, stacking
at ≤760px) holds a few selected items. It stays secondary to the work, short, and is not
a CV.

**Footer.** Three equal columns — links (left-aligned), about (centred), location + roles
(right-aligned) — collapsing to one left-aligned column at ≤760px. Same mono voice as the
header; it is reference material, never a second landing section.

## 7. Components

- **Lens controls** — bare text buttons, no fill, no border. Inactive `faint`; hover
  `text`; active `accent` with an accent underline. Not pills, despite the legacy
  `filter-pill` class name in JS.
- **Project card** — no card surface. The image frame is the only boxed element
  (`surface` well, 1px `border`, 4px radius); text sits directly on the page.
  Hover/focus: image turns colour (opacity 0.94). The whole card is one link.
- **Lens-match state** — image in colour, frame border accent at 72% plus a faint accent
  inset, and the matching category word turns accent. Non-matches stay unchanged, not
  dimmed.
- **Selected state** — image in colour, frame border `accent` plus a 1px accent inset
  (reads as a 2px line), title turns accent. Strongest state in the archive.
- **Inline detail** — `detail-field` background, 1px `border-strong`, 14px padding. The
  only bordered container in the page, one step lighter than the field.
- **Close controls** — `×` glyph, 28×28, no chrome, muted → text.
- **Feature media** — `surface` frame with 1px `border`; caption below separated by a
  `border` rule. Images carry a small `⤢` enlarge hint bottom-right, hidden until
  hover/focus (always faintly visible on hover-less devices).
- **Gallery** — 4-column square thumbs on `surface-soft` with 1px `border`; the active
  thumb uses a `text`-coloured double line (not accent). At ≤760px it becomes a single
  horizontally scrolling row.
- **Metadata list** — `dt` mono label above `dd` sans value. Values currently keep the
  browser's default inline-start indent (≈40px), which reads as a hanging label/value
  layout; treat that as the present appearance and change it only deliberately.
- **Categories/tags** — plain uppercase mono words separated by gaps. Never chips,
  badges, or outlined pills.
- **Links** — underlined at 0.18em offset, muted → text on hover. External links are
  plain text; no icons.
- **Loading** — a centred `::` in faint mono, blinking in two hard steps.
- **Media placeholder** — the media type or project title in faint mono, centred in the
  empty well. No illustration or icon. A project with no media shows its title the same way
  inside the detail's media frame.
- **Card placeholder pattern** — the one exception: a project with no media may fill its
  grid card well with a code-generated pattern (`assets/placeholders/`, made by
  `tools/generate-placeholders.mjs`): a static, seeded echo of the background field, with
  faint white points and hairlines on `surface`, monochrome and quieter than any project
  image. Card only, decorative (empty alt), never in the detail, gallery or lightbox, and
  never presented as documentation. No photographs, AI imagery, icons or text.
- **Credits** — a media item's `credit` appears on its own line under the caption, in
  `faint`, and in the lightbox caption.
- **Image lightbox** — near-black full-viewport sheet, image contained at up to 96vw ×
  92vh, mono caption below, `×` fixed top-right. No frame around the image.
- **Focus-visible** — 2px outline, white at 42%, 2px offset, on every interactive
  element; no glow, no colour change required.

## 8. Image and Media Language

The work carries the visual weight; interface chrome must never become the brightest,
most colourful, or largest element in the viewport.

**Grid images.** Near-square (0.96) crop via `object-fit: cover`, framed as in §7.
Default grayscale; colour on hover, focus, lens match, and selection (360ms). Per-project
`thumbnailPosition` / `thumbnailZoom` adjust framing without editing files — use them
rather than re-cropping assets. Dedicated thumbnails keep the grid light.

**Detail media.** The archive may crop thumbnails for scanning; the detail always shows the
complete work. Media sits in a stable frame (height capped at 56vh) and is contained
inside it, never cropped, so letterboxing on `surface` is expected and correct. The frame
is 16:10, becoming 4:3 at ≤760px so square and portrait work stays legible at phone width
while wide media keeps its full width. The frame does not resize per image, so switching
gallery items does not move the caption or gallery. Always in colour. The first media
item is the feature; others appear as gallery thumbs that swap the feature in place. Video uses native controls (inline on
iOS, metadata preload, no autoplay); YouTube/Vimeo embed at 16:9. Captions are short,
factual, mono.

**Lightbox.** For inspecting a still image at full size — the only place an image is
shown larger than the detail allows. Use it for images only, not as a second project
viewer. It sits above the open detail and leaves it intact.

## 9. Depth and Surfaces

Hierarchy comes from, in order: position and size, type voice, brightness of text
(`text` → `muted` → `faint`), hairline borders, and finally a one-step surface change.
There are no drop shadows. `box-shadow` appears only as a 1px **inset** that doubles a
border for lens-match, selected, and active-gallery states. The only gradients are the
barely visible radial lift behind the page and nothing else. The only overlay is the
lightbox. Everything else is flat and opaque.

## 10. Motion

| Kind | What | Values |
|---|---|---|
| Atmospheric | background particle field; canvas fade-in | drifts for 4.8s, then holds still; speed ≤0.12px/frame, 42 particles (28 ≤760); 800ms fade |
| Entry / reveal | shell rises 6px and fades in (intro +80ms, lenses +120ms, footer +420ms); cards rise 8px, staggered; detail rises 4px | 420ms; 42ms stagger + 180ms; 180ms |
| State | grayscale→colour; border/inset; title and category colour; enlarge hint | 360ms; 180ms; 180ms; 160ms |
| Waiting | loading `::` blink | 1.4s, `steps(2)` |

All motion uses `ease`, travels ≤8px, and runs once (except the loading
blink). Under `prefers-reduced-motion` the background is drawn once, statically,
at 55% opacity; entry animations, transitions, and smooth scrolling are removed, and
states switch instantly — so every state must be legible without its transition.

Motion must not become spectacle, delay access to a project, choreograph scrolling,
carry meaning on its own, or loop to attract attention.

## 11. Responsive Behaviour

| Breakpoint | Changes |
|---|---|
| >1100px | 4-column grid; detail media and copy side by side |
| ≤1100px | 3 columns; detail stacks to one column |
| ≤760px | 2 columns, col gap 12; gutter 10; shell text 13px; header in two rows; card one-liners wrap; detail title uses mobile clamp; detail media frame 4:3; gallery becomes a scroll row; link and control targets grow (24/36px); footer single left-aligned column; tighter main/footer padding; background uses 28 particles |
| ≤520px | 1 column |
| ≤480px | card metadata 10px |
| `hover: none` | enlarge hint stays faintly visible |

No horizontal page scroll at any width; the gallery row is the only horizontal scroller.

## 12. Accessibility in the Visual System

- Every interactive element shows the shared focus outline; do not suppress it or replace
  it with a colour-only change.
- Keep text tokens at or above their current contrast; new small text belongs on
  `background` or `detail-field`, not on `surface`.
- Controls reach ≥24px at narrow widths by growing their box, not their type.
- Lens and selected states are expressed through colour **and** a changed border **and**
  text colour; none depends on motion or on colour reveal alone.
- Visible media and its `alt` describe the same thing; captions are supplementary, not a
  substitute for alt text.
- Lens controls, header, and footer must stay readable and unclipped at 390px.

## 13. Guardrails

**Do**

- Keep project media the most prominent, most colourful element on screen.
- Keep the near-black field and flat, opaque surfaces; add hierarchy with type voice,
  text brightness, and hairlines before adding a surface.
- Reserve the green for the mark and archive-level state (lens, match, selected).
- Use mono for interface and metadata, sans for names and prose.
- Keep grayscale as the archive's rest state and colour as a meaningful signal.
- Keep cards borderless except for the image frame, and keep them uniform.
- Keep the selected card visually linked to its expanded detail (accent frame + title
  above a full-width detail).
- Keep categories as plain words; keep links as underlined text.
- Put new spacing on the existing ladder and new breakpoints on the existing set.

**Don't**

- Add card backgrounds, drop shadows, glass/blur, glows, or gradients.
- Introduce a second accent, colour-coded categories, or accent-coloured hovers.
- Turn categories, tags, or roles into pills or badges; add icons to links or labels.
- Add hero typography, taglines, or a large intro block above the archive.
- Add rounded corners to containers, controls, or detail media.
- Leave colour on archive thumbnails by default, or dim non-matching cards.
- Crop detail media to fill its frame, or autoplay any media.
- Put decorative UI (illustrations, icons, animated flourishes) where project images go;
  the code-generated card placeholder pattern (§7) is the only exception.
- Push the monospace/computational feel into a terminal pastiche (prompts, cursors,
  scanlines, green-on-black text).
- Add scroll-triggered, looping, or bouncy animation.

## 14. Before Calling a UI Change Done

1. Is project media still the dominant visual in every state you touched?
2. Is the accent used only for identity or archive-level state — and nowhere new?
3. Could the hierarchy you added be achieved with type voice, `text`/`muted`/`faint`, or
   a hairline instead of a new surface?
4. Is every new text role clearly mono (interface/meta) or sans (content)?
5. Does the grid still read at 4/3/2/1 columns with the same card anatomy and density?
6. Does the selected card still visibly connect to the open detail?
7. Do new values fall on the spacing ladder and existing breakpoints?
8. Is anything newly rounded, shadowed, filled, or pill-shaped? If so, remove it.
9. With reduced motion on, is every state still clear?
10. At 390px: no horizontal scroll, controls ≥24px, nothing clipped?
11. Is the focus outline visible on every new interactive element, and small text still
    ≥4.5:1 on its actual background?
12. Does it introduce a convention the portfolio doesn't already use? If yes, justify it
    against `PROJECT_DIRECTION.md` before keeping it.
