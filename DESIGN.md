# Design System

This document records how the portfolio's identity (see `PROJECT_DIRECTION.md`) shows up
visually and spatially: tokens, type roles, layout, components, media treatment, motion,
and the guardrails that keep them from drifting. It describes the implemented system in
`styles.css` and `background.js`; when this file and the stylesheet disagree, the
stylesheet is the evidence and this file should be corrected. Exact values record the
current state rather than requirements: they may change deliberately as long as the
principles hold. Interaction and focus behaviour belongs in `PROJECT_DIRECTION.md` and is only referenced
here where it has a visual consequence.

## 1. Tokens

Only values that the implementation actually uses as a system. Values marked
`(literal)` are not CSS variables today.

```yaml
colors:                      # :root custom properties
  background:    "#0a0a0a"   # page field; also <meta name="theme-color">
  surface:       "#111111"   # media frames
  surface-soft:  "#151515"   # gallery thumbnail wells
  border:        "#333333"   # routine hairlines, index row separators
  border-strong: "#4a4a4a"   # (defined, currently unused)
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
  index-row: "title 1fr | year 16ch | categories"  # one column; stacks ≤760
  index-row-min-height: 44px
  breakpoints: [1100px, 760px, 480px]

radius:
  everything: 0

motion:
  quick: 160ms                # image load fade, enlarge hint
  state: 180ms                # title/category colour, detail reveal
  entry: 420ms                # shell and row build
  row-stagger: "42ms × index + 180ms"
  background-fade: 800ms
  easing: ease
```

## 2. Visual Position

A dark, flat, quiet field on which documentation of the work is the brightest and most
colourful thing. The interface is thin: hairline borders, small monospace labels, no
fills behind controls, no shadows used for elevation. The homepage is a compact
typographic index, one row per project, so the breadth of the practice reads at a glance;
images appear only inside an opened project.

- **Two voices.** Monospace (mostly uppercase, tracked) speaks for the interface and for
  metadata; the sans speaks for names and prose. The division signals "system" versus
  "record" without any other ornament.
- **One accent.** A single soft green marks identity (the `:-]` mark) and archive-level
  state (active lens, lens matches, selected project). Everything else is grey.
- **Text first, work on opening.** The index carries no thumbnails, placeholders or
  summaries. Documentation, always in colour, appears only in the opened entry, so the
  work's own colour never competes with UI colour.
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
- the project unfolding directly beneath its own row rather than in a separate view;
- the `::` loading glyph.

The overall tone is quiet and precise, with these touches keeping it slightly playful.

## 3. Colour Roles

| Token | Use for | Do not use for |
|---|---|---|
| `background` | page field, lightbox reference tone | component fills |
| `surface` | wells behind detail media | panels, cards, buttons |
| `surface-soft` | gallery thumbnail wells | any text-bearing surface |
| `border` | index row separators, end of an open entry, detail media frame, caption rule, gallery thumbs, header/footer rules | emphasis |
| `text` | index titles, footer heading, hover/active state of grey controls, active gallery thumb | long prose |
| `muted` | description prose, `dd` values, links, brand, contact, captions | labels that should recede |
| `faint` | `dt` labels, index year and categories, inactive lens controls, loading | prose; text on `surface` where legibility matters |
| `accent` | site mark; active lens (text + underline); matching category word; selected row title | hover states, links, decoration, detail-internal state, backgrounds |

Translucent literals (not tokenized today):

- **Derived** — the enlarge-hint chip `rgba(13,13,13,0.72)`. A candidate for
  tokenization, not an inconsistency.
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
| Index title | sans 500 | 1rem / 1.1 | as authored | text (underlined on hover/focus; accent when selected) |
| Index year, categories | mono | 11px / 1.35 (10px ≤480) | as authored / 0.03em | faint (matching category accent) |
| Meta labels `dt` (Role, Type) | mono | shell | UPPER / 0.08em | faint |
| Meta values `dd`, description | sans | 16px / 1.45 | sentence | muted |
| Project links | sans | 16px | underlined | muted → text |
| Captions (detail, lightbox) | mono | 12px / 1.4 | sentence | muted |
| Footer heading | mono | shell | UPPER / 0.05em | text |
| Footer text / links | mono | shell / 1.35 | sentence / 0.02em; links underlined | muted → text |
| Loading `::`, placeholders | mono | shell | 0.08em | faint |

Rules: uppercase tracked mono = interface labels and navigation; sentence-case mono =
data values and small print (index metadata, captions, footer); sans = anything a person
reads as content (project names, roles, descriptions). There is no display type: the
project title appears once, on its row, and the open entry's heading is visually hidden
(it labels the region for assistive technology). The page `h1` is visually hidden too.

## 5. Spacing and Geometry

No formal scale exists; values sit on an even-pixel ladder
`2 · 4 · 6 · 8 · 10 · 14 · 16 · 18 · 22 · 24` with occasional fine adjustments (3, 7, 11).
Three bands recur:

- **Inside components (2–10px):** index row gaps 4/24 (year→categories 16); meta row gaps
  2/7; `dt`→`dd` 3; meta, description and media gaps 10; gallery gap 8; caption padding
  10/12.
- **Between component parts (12–28px):** index row padding 12 (11 ≤760); detail columns
  16; copy stack 14 (11 ≤760); lens row gap 8/16 and 18 below; open entry 4 above, 28
  below.
- **Between regions (22–44px):** main padding 24 top / 44 bottom (18/30 ≤760); footer
  22/28 (18/24 ≤760); footer column gap 22 (18 ≤760).

At ≤760px values shrink by a few pixels each rather than by a ratio. Keep new spacing on
the ladder and in the right band instead of introducing a new scale.

Geometry: rectangles and 1px horizontal lines. No radius anywhere: detail frame, gallery
thumbs and lightbox are square, and the open entry has no container at all.

Control sizes: index rows ≥44px tall (≈57px on phones); close controls 28×28; lens and contact controls grow to ≥24px tall at
≤760px without changing text size; project links grow to 36px tall at ≤760px; gallery
thumbs are ≥88px square on mobile.

## 6. Layout

**Shell.** One centred column, `min(100% − 2×gutter, 1080px)`. Header rule spans the
viewport; everything else, including the footer rule, sits inside the column.

**Header.** Three-part grid `1fr auto 1fr`: brand left, mark centred, contact right,
~54px tall. All three are shell-size mono — no element dominates. At ≤760px it becomes
two rows: brand + mark, then contact left-aligned.

**Archive.** Lens controls (All plus the six categories; they wrap onto further lines on
narrow screens), then the project index: one full-width row per project with the title
(sans) on the left and the year and categories (mono, faint) in two aligned columns on the
right (`minmax(0, 53ch)`, wide enough for three categories on one line), rows separated by
`border` hairlines. At ≤760px year and categories
move under the title. No thumbnails, placeholders, summaries or numbering. Order is newest
first, exactly as authored in `data/projects.js`; lenses never reorder, hide, or regroup
rows. The last row has no hairline, so it does not double the divider below.

**Inline project detail.** Opens directly beneath its own row (the index is one column,
so `placeInlineDetail` always lands after the selected row; DOM order matches the visual
order). It is unboxed: no background or outline, 4px above and 28px below, closed off by
a hairline; the selected row drops its own hairline so row and entry read as one. Title,
year and categories are not repeated inside it. With media, the layout is media left
(`1.08fr`) / copy (Role, Type, description, links) right (`minmax(230px, 0.92fr)`),
stacking to one column at ≤1100px. Without media it is a single text column of at most
68ch, with no empty image well. Close sits in the top-right corner (above the content at
≤1100px). One detail at a time; the index continues below it in normal flow.

**Static project pages and no-JS rendering.** `tools/build-pages.mjs` pre-renders the
homepage rows, notes and footer, so the page reads completely without JavaScript (lens
controls, loading indicator and +/- indicators are hidden then; rows link to the project
pages). With JavaScript the pre-rendered rows stay unseen until script.js has replaced
them, so the visible page is unchanged. Each `projects/<slug>/` page reuses the same
parts: header, an "All projects" link in the lens position, the project's row as a
heading (title accent, as when selected), its entry with every media item stacked in the
media column (no gallery or lightbox), and the footer. No new visual language.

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
- **Index row** — no surface; the whole row is one link. Hover/focus: the title is
  underlined (1px, 0.18em offset); focus also shows the shared outline around the row.
  At the row's right edge a mono `+` (faint; text on hover/focus) becomes an accent `−`
  while the project is open. It is decorative (generated content with empty alt text);
  `aria-expanded` carries the state. Activating an open row collapses it, like Close.
- **Lens-match state** — the matching category word turns accent. Non-matches stay
  unchanged, not dimmed.
- **Selected state** — the title turns accent and the row's hairline gives way to its open
  entry. Strongest state in the archive.
- **Inline detail** — no container; see §6.
- **Close controls** — `×` glyph, 28×28, no chrome, muted → text. Entries taller than the
  viewport also end in a right-aligned mono `CLOSE` (faint → text, 44px tall).
- **Feature media** — `surface` frame with 1px `border`; caption below separated by a
  `border` rule. Images carry a small `⤢` enlarge hint bottom-right, hidden until
  hover/focus (always faintly visible on hover-less devices).
- **Gallery** — 4-column square thumbs on `surface-soft` with 1px `border`; the active
  thumb uses a `text`-coloured double line (not accent). At ≤760px it becomes a single
  horizontally scrolling row.
- **Metadata list** — `dt` mono label above `dd` sans value. Values currently keep the
  browser's default inline-start indent (≈40px), which reads as a hanging label/value
  layout; treat that as the present appearance and change it only deliberately.
- **Categories** — plain mono words on the index row. Never chips, badges, or outlined
  pills, and not repeated inside the open entry.
- **Links** — underlined at 0.18em offset, muted → text on hover. External links are
  plain text; no icons.
- **Loading** — a centred `::` in faint mono, blinking in two hard steps.
- **Media unavailable** — if a media item cannot be shown, "Media unavailable" in faint
  mono, centred in the frame; a video or audio gallery item without a thumbnail shows its
  media type the same way. No illustration or icon. A project with no media has no frame.
- **Card placeholder pattern** — not shown in the index layout. The code-generated
  patterns (`assets/placeholders/`, `tools/generate-placeholders.mjs`) and the projects'
  `placeholder` fields are kept but not rendered.
- **Credits** — a media item's `credit` appears on its own line under the caption, in
  `faint`, and in the lightbox caption.
- **Image lightbox** — near-black full-viewport sheet, image contained at up to 96vw ×
  92vh, mono caption below, `×` fixed top-right. No frame around the image.
- **Focus-visible** — 2px outline, white at 42%, 2px offset, on every interactive
  element; no glow, no colour change required.

## 8. Image and Media Language

The work carries the visual weight; interface chrome must never become the brightest,
most colourful, or largest element in the viewport.

**Index.** No images. Dedicated `*-thumb` files are used only for gallery thumbnails;
`thumbnailPosition` / `thumbnailZoom` are kept in the data but not used by the index.

**Detail media.** Gallery thumbnails may crop; the detail always shows the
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
border for the active gallery thumb. The only gradients are the
barely visible radial lift behind the page and nothing else. The only overlay is the
lightbox. Everything else is flat and opaque.

## 10. Motion

| Kind | What | Values |
|---|---|---|
| Atmospheric | background particle field; canvas fade-in | drifts for 4.8s, then holds still; speed ≤0.12px/frame, 42 particles (28 ≤760); 800ms fade |
| Entry / reveal | shell rises 6px and fades in (lenses +120ms, footer +420ms); index rows rise 8px, staggered; detail rises 4px | 420ms; 42ms stagger + 180ms; 180ms |
| State | title and category colour; enlarge hint | 180ms; 160ms |
| Navigation | a row low on screen eases up to show its entry; Close eases back only that scroll | browser smooth scroll |
| Waiting | loading `::` blink | 1.4s, `steps(2)` |

All motion uses `ease`, travels ≤8px, and runs once (except the loading
blink). Under `prefers-reduced-motion` the background is drawn once, statically,
at 55% opacity; entry animations, transitions, and smooth scrolling are removed, and
states switch instantly — so every state must be legible without its transition.

Motion must not become spectacle, delay access to a project, choreograph scrolling,
carry meaning on its own, or loop to attract attention. Scroll compensation (holding
an activated row in place while another entry collapses, restoring the position on
Close) is instant, never animated.

## 11. Responsive Behaviour

| Breakpoint | Changes |
|---|---|
| >1100px | index row: title, year and categories in three columns; detail media and copy side by side; close in the corner |
| ≤1100px | detail stacks to one column; close above the content |
| ≤760px | index row stacks (title, then year and categories); gutter 10; shell text 13px; header in two rows; detail media frame 4:3; gallery becomes a scroll row; link and control targets grow (24/36px); footer single left-aligned column; tighter main/footer padding; background uses 28 particles |
| ≤480px | index metadata 10px |
| `hover: none` | enlarge hint stays faintly visible |

No horizontal page scroll at any width; the gallery row is the only horizontal scroller.

## 12. Accessibility in the Visual System

- Every interactive element shows the shared focus outline; do not suppress it or replace
  it with a colour-only change.
- Keep text tokens at or above their current contrast; new small text belongs on
  `background`, not on `surface`.
- Controls reach ≥24px at narrow widths by growing their box, not their type.
- The selected state is expressed through title colour **and** the open entry directly
  below; the lens state through the accent category word **and** the status announcement
  (the full list stays in place). None depends on motion.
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
- Keep the index text-only and uniform: title, year, categories, one hairline per row.
- Keep the selected row visually linked to its entry (accent title, no hairline between
  them, entry directly below).
- Keep categories as plain words; keep links as underlined text.
- Put new spacing on the existing ladder and new breakpoints on the existing set.

**Don't**

- Add thumbnails, summaries, numbering or badges to the index; add row or entry
  backgrounds, drop shadows, glass/blur, glows, or gradients.
- Introduce a second accent, colour-coded categories, or accent-coloured hovers.
- Turn categories, tags, or roles into pills or badges; add icons to links or labels.
- Add hero typography, taglines, or a large intro block above the archive.
- Add rounded corners to containers, controls, or detail media.
- Dim non-matching rows.
- Crop detail media to fill its frame, or autoplay any media.
- Put decorative UI (illustrations, icons, animated flourishes, placeholder images) where
  project images go, or show an empty image well for a project without media.
- Push the monospace/computational feel into a terminal pastiche (prompts, cursors,
  scanlines, green-on-black text).
- Add scroll-triggered, looping, or bouncy animation.

## 14. Before Calling a UI Change Done

1. Is project media still the dominant visual in every state you touched?
2. Is the accent used only for identity or archive-level state — and nowhere new?
3. Could the hierarchy you added be achieved with type voice, `text`/`muted`/`faint`, or
   a hairline instead of a new surface?
4. Is every new text role clearly mono (interface/meta) or sans (content)?
5. Does the index still read as one uniform text row per project at every width?
6. Does the selected row still visibly connect to its open entry?
7. Do new values fall on the spacing ladder and existing breakpoints?
8. Is anything newly rounded, shadowed, filled, or pill-shaped? If so, remove it.
9. With reduced motion on, is every state still clear?
10. At 390px: no horizontal scroll, controls ≥24px, nothing clipped?
11. Is the focus outline visible on every new interactive element, and small text still
    ≥4.5:1 on its actual background?
12. Does it introduce a convention the portfolio doesn't already use? If yes, justify it
    against `PROJECT_DIRECTION.md` before keeping it.
