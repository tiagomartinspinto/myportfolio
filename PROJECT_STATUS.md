# Project Status

## Current State

Static GitHub Pages portfolio for an artistic-research practice. All published projects
(`PROJECTS.length`, currently 18) render in a single chronological archive; opening a project expands its documentation
inline within the archive rather than in a separate modal. Durable identity and
interaction principles are recorded in `PROJECT_DIRECTION.md`; this file is the current
operational handoff.

## Portfolio Alignment (closed 20 December 2026)

Aligned the site with the approved LinkedIn records and published it from `main`:
privacy fixes (Off the Lab withdrawn name and EMMA link, outdated CV removed; BQG and
Sagrada Família without participant photographs; Flying Duets with only a distant wide
photograph and no external project link), verified corrections to dates, roles and
credits, new ARTS AI Playground and THIS 'N' THAT entries, Sattuma's 2026 open-source
work, a "Recent and upcoming" list, image credits, higher
text contrast, two-line card summaries, the detail panel placed after the full row,
Generative Grid as the PVA thumbnail and social image, and image/video optimisation.

Open items (not blocking): FinnCERES photo credits (source page not yet identified);
THIS 'N' THAT stills; five research.aalto.fi links to verify by hand (bot check). Photo
credits are added only where verified. Private consent and source records are kept
outside this public repository.

Maintenance: reword or remove the 2027 items in `SITE.notes` after March and May 2027.

## Archive Index Refinement (closed, published 20 December 2026)

The image grid became a text-only project index (title, year, categories), with each
project opening unboxed directly beneath its row and projects without media opening as
text-only entries. Targeted editorial corrections were made to eight projects' copy and
a few captions and labels elsewhere. Card summaries (`shortDescription`), thumbnail
framing fields and placeholder patterns remain in the data but are not displayed.

## History Privacy Cleanup (20 December 2026)

The public Git history was rewritten with `git filter-repo --sensitive-data-removal` and
force-pushed. Every commit was cleaned of the material withdrawn on privacy grounds: the
outdated CV, participant photographs and videos from earlier community and youth projects
(including the removed Tulevaisuus media), two Off the Lab performance photographs, and
the name of the performer who asked to be removed. Off the Lab now shows a crop of the
wheeled figure in which no person is identifiable. Commit messages, authors and dates are
unchanged; commit IDs changed. A private pre-cleanup backup is kept outside this
repository.

Verified before the push: no removed path, file content or name remains in any commit;
the current site differs from the pre-cleanup version only in the Off the Lab figure
image.

Remaining exposure: GitHub keeps old commits reachable through the read-only refs of
pull requests #1–#4 and cached commit views until GitHub Support removes them; any clone
or fork made before the cleanup still holds the old history. Never push old refs or a
pre-cleanup clone back to this repository; re-clone instead.

## Established Architecture

- **Static, dependency-free.** Vanilla HTML/CSS/JS, no build step, no framework, no
  backend. Deployed directly from `main` via GitHub Pages.
- **Content/data structure.** Project content lives in `data/projects.js`
  (`PROJECTS.length` gives the current count — never hard-code it); site-wide text and
  links live in `data/site.js`. Media lives under `assets/projects/[slug]/`. Layout,
  rendering, and behavior stay code-only in `index.html`, `styles.css`, `script.js`,
  `background.js`.
- **Search metadata.** `index.html` carries static JSON-LD (`WebSite` and `Person`)
  that repeats the description, roles, location, and profile links from `data/site.js`;
  update both together. `robots.txt` and `sitemap.xml` (home page only) sit at the root.
- **Deep-link format.** `#project=<slug>` opens a project directly; ordinary page anchors
  (e.g. `#top`) are left untouched by the project-hash logic.
- **Inline project-detail model.** A single `#project-inline` region (in
  `index.html`/`script.js`) renders whichever project is open and is placed directly after
  the selected row of the one-column index (`placeInlineDetail`). Only one project is open
  at a time; opening another closes the previous one. The region is a plain
  `<section>` — no `role="dialog"`, no `aria-modal`, no focus trap — so normal Tab order
  continues through and past it into the rest of the index. `renderProjectDetail` renders
  media, Role/Type, description and links into it (title, year and categories stay on the
  row; the region heading is visually hidden); a project without media gets a text-only
  entry (`is-text-only`, no media column); shared CSS classes are named
  `.project-detail__*` (media, feature, gallery, copy, caption, image-open,
  larger-label, media-frame).
- **History model.** `openProject`/`dismissProject`/`syncProjectWithLocation` own all
  hash and `history` mutation. Interactive open pushes a new entry; switching directly
  between two open projects replaces the hash in place (no dead middle entry); explicit
  Close consumes a locally-pushed entry with `history.back()` when safe, and otherwise
  silently clears the hash (direct deep links / reloads never navigate off-site).
  `hashchange`/`popstate` reconcile through the same `syncProjectWithLocation` path used
  at initial load.
- **Deep-link focus/orientation.** An interactive open (row activated in-page) leaves
  keyboard focus on the trigger. A direct/deep-link open (initial load, or a
  hashchange/popstate with no in-page trigger) focuses the project's own row link
  (expanded, entry directly below) and brings it into view (`revealRow`); the hidden
  heading (`tabindex="-1"`) is the fallback.
- **Scroll model.** `history.scrollRestoration` is `manual`; script.js owns scroll around
  projects. Opening or switching holds the activated row where it was (instant
  compensation when an entry above collapses), then eases it up only if it sits in the
  lower 40% of the viewport. Close keeps a visible row in place, undoes the open's own
  eased scroll if the visitor has not scrolled since, and otherwise returns to the
  position before opening (`returnScrollY`). Entries taller than the viewport get a
  second Close at the end (`#project-inline-close-end`, toggled by a ResizeObserver).
- **Relational lenses.** Four category filters (All, Learning, Research, Moving image)
  mark matching rows (`is-lens-match`, accent category word) without hiding non-matching projects. Lens
  state persists correctly while a project is open.
- **Lightbox model.** `#image-lightbox` is a separate, genuine `<dialog>` (backdrop,
  `showModal()`, its own Escape/close/backdrop-click handling) for full-size images. It is
  independent of the project-detail region: opening it does not close the open project,
  and Escape closes the lightbox first, the project second.
- **Responsive index.** One row per project: title | year | categories, stacking under the
  title at ≤760px. The project-detail media/text layout is 2-column down to ≤1100px, then
  stacks to 1 column.

## Established Design/Interaction Decisions

- Projects remain visible as one archive; category lenses reveal relationships without
  removing non-matches.
- The homepage is a text-only index (title, year, categories); no thumbnails,
  placeholders or summaries.
- Project detail expands inline in the archive; it is not a modal, has no backdrop, and
  does not trap focus.
- Only one project detail is open at a time. Each row ends in a quiet `+`/`−` indicator,
  and activating an open row collapses it (same path as Close).
- `#project=<slug>` deep links and Back/Forward participate meaningfully in project state.
- Explicit Close/Escape restore appropriate state and focus.
- The image lightbox remains a separate, genuinely modal interaction.
- Project-detail media is contained, never cropped, in a stable frame capped at 56vh
  (16:10; 4:3 at ≤760px); only gallery thumbnails crop.
- The background field moves for 4.8s after first becoming visible, then holds still, so
  it needs no pause control.

See `PROJECT_DIRECTION.md` for the full durable rationale.

## Verification Status

Browser-verified (local static server, headless Chrome) after the modal-removal /
class-rename / deep-link-focus / breakpoint cleanup pass:

- All 16 published projects: open, correct detail/hash/`aria-expanded`/selected state,
  media, description, links (present or correctly hidden), Close, focus restoration —
  zero console errors across all 16 open/close cycles.
- Responsive spot checks (PVA, FinnCERES, Chladni Particle Assembly, BQG, Viagem de Volta,
  Prossigo) at 1440/1024/760/600/390px: no overflow, correct stacking at the new
  breakpoint, no regression at any width.
- History: open→Close, open→Back→Forward, direct deep link, reload while deep-linked,
  Escape, switch A→B→Close, switch A→B→Back — all correct, no dead history entries.
- Deep-link focus/orientation verified at index 0 (PVA), a middle project, index 12
  (BQG), and index 15 (Prossigo) at 1440 and 390px: heading focused and visible, no
  top-of-page stranding, no excessive animated scrolling.
- Lens matching/non-matching states verified while a project is open.
- Lightbox: opens independently of the open project; first Escape closes the lightbox,
  second Escape closes the project; focus restoration correct at each step.
- Keyboard: Tab from the detail's Close button flows through its own controls and onward
  into the next project card (confirmed not trapped); keyboard (Enter) interactive open
  leaves focus on the trigger, not the heading.
- `git diff --check`, JS syntax checks, HTML duplicate-ID check, and all 108 local media
  references verified present; no dead `project-dialog` selectors or markup remain.

## Known Limitations / Remaining Work

- None currently tracked.

## Manual Tests Worth Repeating

- Open each of the 16 projects, confirm single inline node + selected card + correct hash
  + `aria-expanded`, then Close.
- Direct deep link to a near-top, middle, and deep project at a desktop and a mobile
  width; confirm the heading is focused and visible without excessive scrolling.
- Open a project, open its image lightbox, Escape twice (lightbox closes, then project),
  confirm focus lands back correctly each time.
- Switch directly between two open projects (A → B), then Close, then separately test
  A → B → Back, confirming no dead history entries either way.
- Resize an open project's detail across 1440 → 1024 → 760 → 390px and confirm no
  horizontal overflow and correct stacking.

## Recent Implementation State

The relational-archive redesign (inline project detail, relational lenses, deep-link/
history model, and the responsive-grid/breakpoint adjustment) was deployed at commit
`4e2e24b`; production verification then found no known blocking or follow-up defects.

The latest deployment is `2b29822`, which adds `DESIGN.md` and fixes project-detail
media containment. On 2026-11-30, local and remote `main` were synchronized and the live
HTML, CSS, scripts, and data files matched the repository (no browser retest).
