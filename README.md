# Tiago Martins Pinto Portfolio

Compact GitHub Pages portfolio for:

```text
https://www.tiagomartinspinto.com/
```

The site presents an artistic-research practice across art, technology, education, creative coding, exhibitions, participatory work, and media systems. Project content lives in local data files and project media lives in the repository.

## Stack

- HTML
- CSS
- vanilla JavaScript
- no backend
- no build pipeline: one dependency-free Node script regenerates the static HTML from the data (see below)
- no analytics or tracking

## Project Structure

```text
index.html
styles.css
script.js
background.js
data/projects.js
data/site.js
projects/[project-slug]/index.html   (generated)
privacy/index.html                   (generated)
sitemap.xml                          (generated)
robots.txt                           (generated)
tools/build-pages.mjs
tools/check-publish.mjs
assets/favicon.ico
assets/projects/[project-slug]/
PROJECT_DIRECTION.md
DESIGN.md
```

`PROJECT_DIRECTION.md` records the portfolio's durable identity and decision-making
principles. Read it before substantial content, design, interaction, or architectural
changes. `DESIGN.md` records how that identity is expressed visually: tokens, typography,
layout, components, media treatment, motion, and guardrails. Operational notes and working
records are kept locally, outside this public repository.

## Working On The Site

Edit `data/projects.js` and `data/site.js` directly in a text editor and add any new media under `assets/projects/[slug]/`. Then regenerate the static HTML and check it before committing:

```sh
node tools/build-pages.mjs          # rewrite generated files from data/
node tools/build-pages.mjs --check  # exit 1 if anything is out of date
```

The data files remain the single source of content. The script (Node only, no packages) writes:

- the regions of `index.html` between `<!-- build:NAME -->` markers: head metadata, the project index rows, Recent and upcoming, and the footer, so the homepage reads completely without JavaScript (script.js renders the same markup at runtime);
- `projects/[slug]/index.html`: one static page per published project, with its own title, description (`shortDescription`), canonical URL, Open Graph data and JSON-LD;
- `privacy/index.html`: the Privacy and copyright page, from `SITE.privacyPage`, linked once from the footer;
- `sitemap.xml`: the homepage, every project page and the privacy page;
- `robots.txt`: crawling preferences, including image opt-outs for projects with `noImageIndex`.

Every generated page carries the same Content Security Policy and `no-referrer` policy, as meta tags (GitHub Pages cannot set headers). Everything is same-origin: no inline scripts, no inline styles except the homepage's `<noscript>` block (allowed by a hash the script computes), and no frames, so the unused YouTube, Vimeo and SoundCloud embed code in `script.js` would need `frame-src` before any embed is added.

Never edit generated files by hand. Projects with `draft: true` get no page and no sitemap entry, but a draft flag is not a privacy safeguard: anything committed to this public repository is public.

## Project Data

Project content lives in:

```text
data/projects.js
```

Each project record includes:

- `title`
- `year`
- `projectType`
- `role`
- `categories`
- `tags`
- `shortDescription`
- `fullDescription`
- `media`
- `links`
- optional `thumbnailPosition`
- optional `thumbnailZoom`
- optional `placeholder`
- optional `noImageIndex: true`: asks search engines not to index this project's images (`noimageindex` on its page and a `robots.txt` rule for its media folder). The robots.txt rule applies to the image files themselves, so it also covers the homepage's inline view and lightbox, which load the same files; the homepage has no images in its static HTML. A preference only: search engines that honour it stop crawling and indexing those images, but the files remain public and already indexed copies may take time to drop out. Currently set for Eating Together and Flying Duets.
- optional `shareImage`: the `src` of one of the project's own images, approved for link previews (Open Graph, X and structured data). Without it, the project page uses the site's Generative Grid image. Approve an image only if it is clearly Tiago's own work and shows no identifiable participants, minors, attendees or bystanders.

Allowed `categories` values (ids, with labels from `PROJECT_CATEGORY_LABELS` in the same file, in lens order):

- `learning` (Learning)
- `research` (Research)
- `technology` (Technology)
- `exhibitions` (Exhibitions & Performance)
- `moving image` (Moving Image)
- `community` (Community)

Every category is a homepage lens. Lenses highlight matching rows and never hide projects.

### Mixed Media

The public gallery supports mixed project media:

```js
{
  type: "image",
  src: "assets/projects/project-name/image.jpg",
  thumbnail: "assets/projects/project-name/image-thumb.jpg",
  alt: "Description of image",
  width: 1600,
  height: 1000,
  caption: "Optional caption",
  credit: "Optional credit, shown on its own line"
}
```

For an image, `thumbnail` is optional and points at a smaller, same-aspect-ratio version used only for the gallery thumbnails inside an open project (the homepage index shows no images). The full `src` is still used in the project detail view and the lightbox. `width` and `height` describe the full `src`. The first media item of each project carries a downscaled `*-thumb.jpg` (max 640px on the long edge) so galleries stay light; these can be generated with the built-in `sips` tool and add no dependencies.

```js
{
  type: "video",
  provider: "youtube",
  source: "https://www.youtube.com/watch?v=VIDEO_ID",
  thumbnail: "assets/projects/project-name/video-thumb.jpg",
  caption: "Performance documentation excerpt"
}
```

```js
{
  type: "video",
  provider: "vimeo",
  source: "https://vimeo.com/123456789",
  thumbnail: "assets/projects/project-name/video-thumb.jpg",
  caption: "Full documentation"
}
```

```js
{
  type: "video",
  provider: "file",
  source: "assets/projects/project-name/video.mp4",
  thumbnail: "assets/projects/project-name/video-thumb.jpg",
  caption: "Local video excerpt"
}
```

```js
{
  type: "audio",
  provider: "soundcloud",
  source: "https://soundcloud.com/...",
  caption: "Sound work"
}
```

```js
{
  type: "audio",
  provider: "file",
  source: "assets/projects/project-name/audio.mp3",
  caption: "Audio excerpt"
}
```

Images should stay local under `assets/projects/[slug]/`. Use YouTube or Vimeo for larger video files when possible, and local files for small or archival media. Keep repository size reasonable.

For a video, the optional `poster` is the full frame shown in the player before playback; if it is missing, `thumbnail` is used. Use both when the gallery needs a tighter square crop than the player poster (as for the Chladni videos).

Video and audio thumbnails are never borrowed from another project image or nearby gallery image. Video thumbnails can come only from the media item's own `thumbnail` field, or from the video's own YouTube ID when `provider: "youtube"` has no explicit thumbnail. Vimeo, local-file, and direct-URL videos do not get guessed thumbnails; without an explicit thumbnail they show a neutral `video` placeholder. Audio without an explicit thumbnail shows a neutral `audio` placeholder.

Gallery thumbnails may crop for compact browsing. In the project detail view, selected image media is shown inside a stable contained frame, and clicking the feature image or its small expand control opens a minimal full-image view (the image lightbox). The full view is uncropped and closes with Esc, the close button, or a backdrop click.

Draft projects can stay in `data/projects.js` with `draft: true`. They remain in the file but the public portfolio hides them and public filters ignore them.

### Thumbnail Crop Metadata

The optional project fields:

```js
thumbnailPosition
thumbnailZoom
```

framed a project's first image as a square card thumbnail in the earlier image grid. The current text-only index does not use them; they are kept in the data so that framing is not lost.

### Card Placeholder Patterns

The current text-only index does not show these patterns. A project with no media
(`media: []`) opens as a text-only entry with no image well. The patterns and the
`placeholder` fields of THIS 'N' THAT, BQG and Sagrada Família are kept so they can be
reused; they were decorative only and never project documentation.

Patterns are 640 × 667 SVGs (the card's 0.96 ratio), generated deterministically from the
project slug by `tools/generate-placeholders.mjs`, which needs only Node and no packages:

```sh
node tools/generate-placeholders.mjs            # regenerate the current three
node tools/generate-placeholders.mjs some-slug  # make one for another project
```

Never use photographs, AI imagery, icons, or text as placeholders, and remove a project's
`placeholder` once it has real media.

## Site Data

Site-wide text and links live in:

```text
data/site.js
```

This file stores document metadata, social preview metadata, header text, contact email, an optional introduction (`intro`, currently empty, so no intro is shown), the Recent and upcoming list (`notes`), footer links, about text, location text, and Aalto role links. The About Me lines are an artistic statement: keep them verbatim. Upcoming items in `notes` must be reworded or removed once they have taken place. `title` and `description` are the homepage `<title>` and meta description; `siteName` is used in project page titles. `privacyPage` holds the wording of the Privacy and copyright page: keep every statement in it factual and update it, and its `updated` month, whenever hosting, contact or data handling changes. Layout structure, CSS, project-detail behavior, and project-index behavior remain code-only.

## GitHub Pages Deployment

This repository deploys directly from the `main` branch of:

```text
https://github.com/tiagomartinspinto/myportfolio.git
```

GitHub Pages serves the site at the custom domain set in `CNAME`:

```text
https://www.tiagomartinspinto.com/
```

The default `https://tiagomartinspinto.github.io/myportfolio/` address redirects to the custom domain. No build pipeline runs on GitHub. Run `node tools/build-pages.mjs` locally before committing; pushing the committed static files to `main` is enough. `robots.txt` asks crawlers to skip the repository's Markdown files and `tools/`, but GitHub Pages still serves them: keep anything private out of the repository entirely.

## Before Publishing

GitHub Pages serves every committed file, and robots.txt, draft flags and unlinked files hide nothing. Before publishing:

- strip metadata from new images and videos (EXIF, XMP, IPTC, comments, device and location data) while keeping their pixels and streams unchanged, and keep originals privately, outside the repository;
- run the publish guard, `tools/check-publish.mjs` (Node only, no packages). It fails on unexpected kinds of file (an allowlist), embedded media metadata, credentials or local paths in text files, and generated files that do not match the data. It cannot judge consent, credits or private content: those stay outside the repository by decision.

```sh
node tools/check-publish.mjs             # the working copy, including files not yet added
node tools/check-publish.mjs --staged    # exactly what the next commit would record (the Git index)
node tools/check-publish.mjs --ref main  # exactly what a commit or branch publishes, read from Git
```

Run `--ref main` after merging and before every push to `main`; it does not depend on any hook.

### Activating the guard on each Mac

The hooks are tracked in `.githooks/`, so both Macs get the same checks, but Git does not run tracked hooks until each clone opts in. Once per clone, in the repository folder:

```sh
git config core.hooksPath .githooks
```

Check it with `git config core.hooksPath` (it should print `.githooks`). From then on `pre-commit` checks exactly the staged tree the commit would record (partially staged files included, the working directory ignored), and `pre-push` checks every commit the push introduces, not only each branch tip, exactly as stored in Git. A file added and removed again within the pushed commits, or a commit made with `--no-verify`, is therefore still caught before it reaches GitHub. Commits already on the remote (reachable from its refs as last fetched) are not checked again; if the remote's current state is not known locally, the push is refused until you fetch. Hooks can still be bypassed (`git push --no-verify`) or missing in a fresh clone, so treat them as a safety net and keep running the commands above by hand.

## Status Notes

Current-state notes, follow-up work and any privacy, consent or audit records are kept outside this public repository. Never commit them here.
