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
- no build step
- no analytics or tracking

## Project Structure

```text
index.html
styles.css
script.js
background.js
data/projects.js
data/site.js
assets/favicon.ico
assets/projects/[project-slug]/
PROJECT_DIRECTION.md
DESIGN.md
PROJECT_STATUS.md
```

`PROJECT_DIRECTION.md` records the portfolio's durable identity and decision-making
principles. Read it before substantial content, design, interaction, or architectural
changes. `DESIGN.md` records how that identity is expressed visually: tokens, typography,
layout, components, media treatment, motion, and guardrails. `PROJECT_STATUS.md` is the
shorter operational handoff for current state and follow-up work.

## Working On The Site

Edit `data/projects.js` and `data/site.js` directly in a text editor, add any new media under `assets/projects/[slug]/`, then commit and push to `main`. There is no local server or build step required.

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

Allowed `categories` values:

- `learning`
- `community`
- `research`
- `exhibitions`
- `web`
- `moving image`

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

For an image, `thumbnail` is optional and points at a smaller, same-aspect-ratio version used only for the grid and gallery thumbnails. The full `src` is still used in the project detail view and the lightbox. `width` and `height` describe the full `src`. The first media item of each project carries a downscaled `*-thumb.jpg` (max 640px on the long edge) so the grid stays light; these can be generated with the built-in `sips` tool and add no dependencies.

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

The public project grid reads:

```js
thumbnailPosition
thumbnailZoom
```

on a project's first image media item. These settings control how that image is framed as a square grid thumbnail. They are metadata only; the original image file is untouched.

### Card Placeholder Patterns

A project with no media (`media: []`) may set `placeholder` to a code-generated pattern
under `assets/placeholders/`. It fills only the grid card's image well, as a decorative
image with empty alt text; it is never shown in the project detail, the gallery, or the
lightbox, and it is not project documentation. The detail of such a project still shows
its title in an empty frame. Currently used by THIS 'N' THAT, BQG, and Sagrada Família.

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

This file stores document metadata, social preview metadata, header text, contact email, an optional introduction (`intro`, currently empty, so no intro is shown), the Recent and upcoming list (`notes`), footer links, about text, location text, and Aalto role links. The About Me lines are an artistic statement: keep them verbatim. Upcoming items in `notes` must be reworded or removed once they have taken place. Layout structure, CSS, project-detail behavior, and project-grid behavior remain code-only.

## GitHub Pages Deployment

This repository deploys directly from the `main` branch of:

```text
https://github.com/tiagomartinspinto/myportfolio.git
```

GitHub Pages serves the site at the custom domain set in `CNAME`:

```text
https://www.tiagomartinspinto.com/
```

The default `https://tiagomartinspinto.github.io/myportfolio/` address redirects to the custom domain. No build pipeline is required. Pushing committed static files to `main` is enough.

## Status Handoff

`PROJECT_STATUS.md` tracks current state and next tests. Update it whenever substantial content, design, or deployment work is completed.
