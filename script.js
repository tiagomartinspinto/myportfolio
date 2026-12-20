import { PROJECTS, PROJECT_DISPLAY_FILTERS, PROJECT_CATEGORY_LABELS } from "./data/projects.js";
import { SITE } from "./data/site.js";

const state = {
  activeLens: "all",
  hasRenderedProjects: false,
  lastTrigger: null,
  lightboxTrigger: null,
  openProjectSlug: null,
  openProjectMode: null,
  // True only while the currently-open project's history entry was pushed by
  // an in-page navigation this session controlled (an interactive open, or a
  // hashchange/popstate reconciliation) rather than by landing on a project
  // hash directly (initial load or reload). Only in that case is it safe for
  // an explicit Close to consume the entry with `history.back()`; otherwise
  // Close must fall back to the existing silent hash-clearing behavior so it
  // can never navigate the visitor off the portfolio.
  projectHashPushedLocally: false,
  // The page's scroll position before the visitor opened the current project
  // from a closed archive (or, after switching, the equivalent position for
  // the new row). Null when the project arrived by deep link or Back/Forward.
  returnScrollY: null,
  // Where revealRow() eased the page to, so Close can undo that scroll when
  // the visitor has not scrolled since.
  revealScrollY: null,
  // False until the initial route is applied: a deep link lands instantly,
  // later Back/Forward reveals ease into place.
  hasSettledInitialRoute: false,
  visibleCount: 0
};

const elements = {
  filterBar: document.querySelector("#project-filters"),
  projectStatus: document.querySelector("#project-status"),
  loading: document.querySelector("#project-loading"),
  projectGrid: document.querySelector("#project-grid"),
  loadMoreButton: document.querySelector("#load-more-projects"),
  inlineDetail: document.querySelector("#project-inline"),
  inlineClose: document.querySelector("#project-inline-close"),
  inlineCloseEnd: document.querySelector("#project-inline-close-end"),
  lightbox: document.querySelector("#image-lightbox"),
  lightboxClose: document.querySelector("#image-lightbox-close"),
  lightboxImage: document.querySelector("#image-lightbox-image"),
  lightboxCaption: document.querySelector("#image-lightbox-caption")
};

const inlineElements = {
  media: document.querySelector("#project-inline-media"),
  featureMedia: document.querySelector("#project-inline-feature-media"),
  gallery: document.querySelector("#project-inline-gallery"),
  title: document.querySelector("#project-inline-title"),
  role: document.querySelector("#project-inline-role"),
  type: document.querySelector("#project-inline-type"),
  description: document.querySelector("#project-inline-description"),
  links: document.querySelector("#project-inline-links")
};

const shellElements = {
  brand: document.querySelector("#site-brand"),
  mark: document.querySelector("#site-mark"),
  contact: document.querySelector("#site-contact"),
  intro: document.querySelector("#site-intro"),
  notes: document.querySelector("#notes"),
  notesTitle: document.querySelector("#site-notes-title"),
  notesList: document.querySelector("#site-notes-list"),
  footerSocialLinks: document.querySelector("#footer-social-links"),
  footerAboutTitle: document.querySelector("#footer-about-title"),
  footerAboutText: document.querySelector("#footer-about-text"),
  footerLocation: document.querySelector("#footer-location"),
  footerRoleLinks: document.querySelector("#footer-role-links")
};

const publishedProjects = PROJECTS.filter((project) => project.draft !== true);
// Every category is a lens; lenses highlight matches and never hide projects.
const PROJECT_LENSES = PROJECT_DISPLAY_FILTERS;
const PROJECT_HASH_KEY = "project=";
const PROJECT_HASH_PREFIX = `#${PROJECT_HASH_KEY}`;

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const compactGridQuery = window.matchMedia("(max-width: 1100px)");

const CATEGORY_LABELS = {
  all: "All",
  ...PROJECT_CATEGORY_LABELS
};

const labelForCategory = (category) =>
  CATEGORY_LABELS[category] || category;

const matchesLens = (project, lens) =>
  lens === "all" || project.categories.includes(lens);

const getVisibleProjects = () =>
  publishedProjects;

const getInitialProjectCount = () => publishedProjects.length;

const getProjectRevealCount = () => (compactGridQuery.matches ? 3 : 4);

const resetVisibleCount = () => {
  state.visibleCount = getInitialProjectCount();
};

const isExternalUrl = (value) => /^https?:\/\//i.test(value);

const absoluteUrl = (value) => {
  if (!value) {
    return "";
  }

  if (isExternalUrl(value)) {
    return value;
  }

  return new URL(value, SITE.canonicalUrl).href;
};

const setMetaContent = (selector, value) => {
  const element = document.querySelector(selector);
  if (element && value) {
    element.setAttribute("content", value);
  }
};

const renderNotes = (notes) => {
  const items = Array.isArray(notes?.items) ? notes.items : [];
  if (!shellElements.notes || !items.length) {
    return;
  }

  if (notes.title) {
    shellElements.notesTitle.textContent = notes.title;
  }
  shellElements.notesList.replaceChildren(
    ...items.map((note) => {
      const item = document.createElement("li");
      const date = document.createElement("span");
      date.className = "site-notes__date";
      date.textContent = note.date;
      const text = document.createElement("span");
      text.className = "site-notes__text";
      text.textContent = note.text;
      if (note.url) {
        const anchor = document.createElement("a");
        anchor.href = note.url;
        anchor.textContent = note.linkLabel || "Link";
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
        text.append(" ", anchor);
      }
      item.append(date, text);
      return item;
    })
  );
  shellElements.notes.hidden = false;
};

const renderLinkList = (container, links = []) => {
  const fragment = document.createDocumentFragment();

  links.forEach((link) => {
    const item = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.textContent = link.label;
    if (!link.url.startsWith("mailto:")) {
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
    }
    item.append(anchor);
    fragment.append(item);
  });

  container.replaceChildren(fragment);
};

const renderSiteShell = () => {
  document.title = SITE.title;
  setMetaContent("meta[name='description']", SITE.description);
  setMetaContent("meta[property='og:title']", SITE.ogTitle);
  setMetaContent("meta[property='og:description']", SITE.ogDescription);
  setMetaContent("meta[property='og:url']", SITE.canonicalUrl);
  setMetaContent("meta[property='og:image']", absoluteUrl(SITE.socialImage));
  setMetaContent("meta[property='og:image:alt']", SITE.socialImageAlt);
  setMetaContent("meta[name='twitter:title']", SITE.ogTitle);
  setMetaContent("meta[name='twitter:description']", SITE.ogDescription);
  setMetaContent("meta[name='twitter:image']", absoluteUrl(SITE.socialImage));
  setMetaContent("meta[name='twitter:image:alt']", SITE.socialImageAlt);
  document.querySelector("link[rel='canonical']")?.setAttribute("href", SITE.canonicalUrl);

  shellElements.brand.textContent = SITE.header.name;
  shellElements.mark.textContent = SITE.header.mark;
  shellElements.contact.textContent = SITE.header.contactLabel;
  shellElements.contact.href = `mailto:${SITE.header.contactEmail}`;
  if (shellElements.intro) {
    const intro = (SITE.intro || "").trim();
    shellElements.intro.textContent = intro;
    shellElements.intro.hidden = intro === "";
  }
  renderNotes(SITE.notes);
  shellElements.footerAboutTitle.textContent = SITE.footer.aboutTitle;
  shellElements.footerAboutText.replaceChildren(
    ...SITE.footer.aboutLines.flatMap((line, index) => {
      const nodes = [document.createTextNode(line)];
      if (index < SITE.footer.aboutLines.length - 1) {
        nodes.push(document.createElement("br"));
      }
      return nodes;
    })
  );
  shellElements.footerLocation.textContent = SITE.footer.location;
  renderLinkList(shellElements.footerSocialLinks, SITE.footer.socialLinks);
  renderLinkList(shellElements.footerRoleLinks, SITE.footer.roleLinks);
};

const normalizeMediaItem = (item) => {
  if (!item || typeof item !== "object") {
    return null;
  }

  const type = item.type || "image";
  return {
    ...item,
    type,
    source: item.source || item.src || ""
  };
};

const getProjectMedia = (project) => {
  if (Array.isArray(project.media) && project.media.length) {
    return project.media.map(normalizeMediaItem).filter(Boolean);
  }

  return (project.images || []).map((image) => normalizeMediaItem({ type: "image", ...image })).filter(Boolean);
};

const getThumbnailSource = (item) => {
  const media = normalizeMediaItem(item);
  if (!media) {
    return null;
  }

  if (media.type === "image") {
    return media.thumbnail || media.src || media.source;
  }

  if (media.thumbnail) {
    return media.thumbnail;
  }

  if (media.type === "video" && media.provider?.toLowerCase() === "youtube") {
    const id = getYouTubeId(media.source);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }

  return null;
};

const getMediaTypeLabel = (item) => {
  const media = normalizeMediaItem(item);
  return media?.type || "media";
};

const getYouTubeId = (source) => {
  try {
    const url = new URL(source);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }
    if (url.searchParams.get("v")) {
      return url.searchParams.get("v");
    }
    const parts = url.pathname.split("/").filter(Boolean);
    const embedIndex = parts.findIndex((part) => part === "embed" || part === "shorts");
    return embedIndex >= 0 ? parts[embedIndex + 1] || "" : "";
  } catch {
    return "";
  }
};

const getVimeoId = (source) => {
  try {
    const url = new URL(source);
    return url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part)) || "";
  } catch {
    return "";
  }
};

const createMediaFigureContent = (item, projectTitle) => {
  const media = normalizeMediaItem(item);
  const source = media?.source || "";

  if (!media || !source) {
    const empty = document.createElement("div");
    empty.className = "media-placeholder";
    empty.textContent = "Media unavailable";
    return empty;
  }

  if (media.type === "image") {
    const image = document.createElement("img");
    image.src = source;
    image.alt = media.alt || `${projectTitle} image`;
    if (media.width) {
      image.width = media.width;
    }
    if (media.height) {
      image.height = media.height;
    }
    image.loading = "eager";
    image.decoding = "async";
    return image;
  }

  if (media.type === "video") {
    if (media.provider === "youtube") {
      const id = getYouTubeId(source);
      if (id) {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${id}`;
        iframe.title = media.caption || `${projectTitle} video`;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        return iframe;
      }
    }

    if (media.provider === "vimeo") {
      const id = getVimeoId(source);
      if (id) {
        const iframe = document.createElement("iframe");
        iframe.src = `https://player.vimeo.com/video/${id}`;
        iframe.title = media.caption || `${projectTitle} video`;
        iframe.loading = "lazy";
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;
        return iframe;
      }
    }

    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    // Allow inline playback on iOS Safari instead of forcing fullscreen.
    video.playsInline = true;
    video.src = source;
    video.setAttribute("aria-label", media.caption || `${projectTitle} video`);
    // `poster` is the full video frame; `thumbnail` may be a tighter crop
    // made for the square gallery thumbs.
    if (media.poster || media.thumbnail) {
      video.poster = media.poster || media.thumbnail;
    }
    return video;
  }

  if (media.type === "audio") {
    if (media.provider === "soundcloud") {
      const iframe = document.createElement("iframe");
      iframe.src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(source)}`;
      iframe.title = media.caption || `${projectTitle} audio`;
      iframe.loading = "lazy";
      iframe.allow = "autoplay";
      return iframe;
    }

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = source;
    return audio;
  }

  const link = document.createElement("a");
  link.href = source;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = media.caption || "Open media";
  return link;
};

const getCaptionText = (item) =>
  [item?.caption, item?.credit].filter(Boolean).join(" ");

const createMediaCaption = (item) => {
  if (!item?.caption && !item?.credit) {
    return null;
  }

  const caption = document.createElement("figcaption");
  caption.className = "project-detail__caption";
  if (item.caption) {
    caption.append(item.caption);
  }
  if (item.credit) {
    const credit = document.createElement("span");
    credit.className = "project-detail__credit";
    credit.textContent = item.credit;
    caption.append(credit);
  }
  return caption;
};

const createFilterButton = (filter) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-pill";
  button.dataset.filter = filter;
  button.textContent = labelForCategory(filter);
  button.setAttribute("aria-pressed", String(filter === state.activeLens));

  button.addEventListener("click", () => {
    setLens(filter);
  });

  return button;
};

const renderFilters = () => {
  elements.filterBar.replaceChildren(...PROJECT_LENSES.map(createFilterButton));
};

const markImageLoaded = (image) => {
  const setLoaded = () => image.classList.add("is-loaded");

  if (image.complete && image.naturalWidth > 0) {
    setLoaded();
    return;
  }

  image.addEventListener("load", setLoaded, { once: true });
  image.addEventListener("error", setLoaded, { once: true });
};

const isFullyExpanded = (totalProjects) => state.visibleCount >= totalProjects;

const updateLoadMoreButton = (totalProjects) => {
  const initialCount = getInitialProjectCount();
  const hasExpandableProjects = totalProjects > initialCount;
  const hasMore = state.visibleCount < totalProjects;
  const expanded = hasExpandableProjects && isFullyExpanded(totalProjects);

  elements.loadMoreButton.hidden = !hasExpandableProjects;
  elements.loadMoreButton.textContent = expanded ? "−" : "+";
  elements.loadMoreButton.setAttribute("aria-label", expanded ? "Show fewer projects" : "Load more projects");
  elements.loadMoreButton.title = expanded ? "Show fewer projects" : "Load more projects";
};

const announceProjectCount = (shown, total) => {
  if (state.activeLens === "all") {
    elements.projectStatus.textContent = `${shown} projects in chronological order.`;
    return;
  }

  const matching = publishedProjects.filter((project) => matchesLens(project, state.activeLens)).length;
  elements.projectStatus.textContent =
    `${matching} of ${total} projects relate to ${labelForCategory(state.activeLens)}. All projects remain available.`;
};

const applyLensToCard = (card, project) => {
  const lensIsActive = state.activeLens !== "all";
  const isMatch = matchesLens(project, state.activeLens);

  card.classList.toggle("is-lens-match", lensIsActive && isMatch);
  card.querySelectorAll("[data-category]").forEach((category) => {
    category.classList.toggle("is-active", category.dataset.category === state.activeLens);
  });
};

const closeImageLightbox = ({ restoreFocus = true } = {}) => {
  if (!restoreFocus) {
    state.lightboxTrigger = null;
  }

  if (elements.lightbox.open) {
    elements.lightbox.close();
  }
};

const openImageLightbox = (media, projectTitle, trigger) => {
  const source = media?.source || media?.src;
  if (!source) {
    return;
  }

  state.lightboxTrigger = trigger || document.activeElement;
  elements.lightboxImage.src = source;
  elements.lightboxImage.alt = media.alt || `${projectTitle} image`;
  if (media.width) {
    elements.lightboxImage.width = media.width;
  } else {
    elements.lightboxImage.removeAttribute("width");
  }
  if (media.height) {
    elements.lightboxImage.height = media.height;
  } else {
    elements.lightboxImage.removeAttribute("height");
  }
  elements.lightboxCaption.textContent = getCaptionText(media);
  elements.lightboxCaption.hidden = !getCaptionText(media);
  elements.lightbox.showModal();
  elements.lightboxClose.focus();
};

const createImageOpenButton = (media, projectTitle, image) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "project-detail__image-open";
  button.setAttribute("aria-label", "View image larger");
  button.title = "View image larger";

  const label = document.createElement("span");
  label.className = "project-detail__larger-label";
  label.textContent = "⤢";

  button.append(image, label);
  button.addEventListener("click", () => openImageLightbox(media, projectTitle, button));
  return button;
};

const renderProjects = () => {
  const visibleProjects = getVisibleProjects();
  const projectsToRender = visibleProjects.slice(0, state.visibleCount);
  const fragment = document.createDocumentFragment();

  projectsToRender.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.projectSlug = project.slug;
    card.style.setProperty("--card-index", String(index));
    if (!state.hasRenderedProjects) {
      card.classList.add("is-entering");
    }

    const anchor = document.createElement("a");
    anchor.className = "project-card__button";
    // A real URL (the project's static page, also linked in the pre-rendered
    // HTML) for crawlers, new tabs and no-JS visitors; a plain click opens the
    // project inline and records it as #project=<slug>.
    anchor.href = `projects/${encodeURIComponent(project.slug)}/`;
    anchor.setAttribute("aria-controls", "project-inline");
    anchor.setAttribute("aria-expanded", "false");
    anchor.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      // The row toggles: its +/- indicator promises that activating an open
      // project's row collapses it, exactly as Close or Escape would.
      if (state.openProjectSlug === project.slug && state.openProjectMode === "inline") {
        closeProject();
        return;
      }
      openProject(project, anchor);
    });

    const body = document.createElement("div");
    body.className = "project-card__body";
    const title = document.createElement("h3");
    title.id = `project-title-${project.slug}`;
    title.textContent = project.title;
    const metadata = document.createElement("p");
    metadata.id = `project-meta-${project.slug}`;
    metadata.className = "project-card__meta";
    const year = document.createElement("span");
    year.textContent = project.year;
    year.className = "project-card__year";
    const categories = document.createElement("span");
    categories.className = "project-card__categories";
    project.categories.forEach((category) => {
      const categoryElement = document.createElement("span");
      categoryElement.className = "project-card__meta-category";
      categoryElement.dataset.category = category;
      categoryElement.textContent = labelForCategory(category);
      categories.append(categoryElement);
    });
    metadata.append(year, categories);
    // Index row: title, year and categories only. Images, descriptions and
    // galleries stay inside the expanded project.
    body.append(title, metadata);

    // The accessible name is the row's whole visible text (title, year,
    // categories), so speech input can target what is on screen.
    anchor.setAttribute("aria-labelledby", `${title.id} ${metadata.id}`);
    anchor.append(body);
    card.append(anchor);
    applyLensToCard(card, project);
    fragment.append(card);
  });

  elements.projectGrid.replaceChildren(fragment);
  state.hasRenderedProjects = true;
  elements.loading.hidden = true;
  updateLoadMoreButton(visibleProjects.length);
  announceProjectCount(projectsToRender.length, visibleProjects.length);
};

const updateFeatureMedia = (item, projectTitle, featureTarget) => {
  const media = normalizeMediaItem(item);
  const content = createMediaFigureContent(media, projectTitle);
  const caption = createMediaCaption(media);
  const frame = document.createElement("div");
  frame.className = "project-detail__media-frame";
  frame.dataset.mediaType = media?.type || "unknown";
  if (media?.type === "image" && content instanceof HTMLImageElement) {
    frame.append(createImageOpenButton(media, projectTitle, content));
  } else {
    frame.append(content);
  }
  featureTarget.replaceChildren(...[frame, caption].filter(Boolean));
};

const renderGallery = (project, galleryTarget, featureTarget) => {
  const mediaItems = getProjectMedia(project);

  if (mediaItems.length <= 1) {
    galleryTarget.replaceChildren();
    galleryTarget.hidden = true;
    return;
  }

  galleryTarget.hidden = false;
  const fragment = document.createDocumentFragment();

  mediaItems.forEach((item, index) => {
    const thumbnailSource = getThumbnailSource(item);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-thumb";
    button.dataset.mediaType = item.type || "media";
    button.setAttribute("aria-label", `Show ${item.type || "media"} ${index + 1} for ${project.title}`);
    button.setAttribute("aria-pressed", String(index === 0));

    if (thumbnailSource) {
      const image = document.createElement("img");
      image.src = thumbnailSource;
      image.alt = item.alt || item.caption || `${project.title} media ${index + 1}`;
      if (item.width) {
        image.width = item.width;
      }
      if (item.height) {
        image.height = item.height;
      }
      image.loading = "lazy";
      image.decoding = "async";
      image.sizes = "160px";
      button.append(image);
    } else {
      const label = document.createElement("span");
      label.className = "gallery-thumb__label";
      label.textContent = getMediaTypeLabel(item);
      button.append(label);
    }

    button.addEventListener("click", () => {
      updateFeatureMedia(item, project.title, featureTarget);
      galleryTarget.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.setAttribute("aria-pressed", String(thumb === button));
      });
    });

    fragment.append(button);
  });

  galleryTarget.replaceChildren(fragment);
};

const renderProjectDetail = (project) => {
  // A project without media gets a text-only entry: no empty image well.
  const projectMedia = getProjectMedia(project);
  const hasMedia = projectMedia.length > 0;
  elements.inlineDetail.classList.toggle("is-text-only", !hasMedia);
  inlineElements.media.hidden = !hasMedia;
  if (hasMedia) {
    updateFeatureMedia(projectMedia[0], project.title, inlineElements.featureMedia);
  } else {
    inlineElements.featureMedia.replaceChildren();
  }
  renderGallery(project, inlineElements.gallery, inlineElements.featureMedia);

  // Title, year and categories are already on the project's row directly
  // above; the heading stays for assistive technology only.
  inlineElements.title.textContent = project.title;
  inlineElements.role.textContent = project.role;
  inlineElements.type.textContent = project.projectType;

  inlineElements.description.replaceChildren(
    ...project.fullDescription.map((paragraph) => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      return element;
    })
  );

  const linksFragment = document.createDocumentFragment();
  project.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.textContent = link.label;
    if (link.url.startsWith("mailto:")) {
      anchor.target = "_self";
    } else {
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
    }
    linksFragment.append(anchor);
  });
  inlineElements.links.replaceChildren(linksFragment);
  inlineElements.links.hidden = project.links.length === 0;
};

// Distinguishes three cases explicitly rather than collapsing them into one
// empty-string result: a hash outside our namespace ("none"), a hash inside
// our namespace that decoded to a slug ("valid" — which may or may not match
// a real project), and a hash inside our namespace that failed to decode
// ("malformed", e.g. bad percent-encoding like "#project=%E").
const parseProjectHash = () => {
  if (!location.hash.startsWith(PROJECT_HASH_PREFIX)) {
    return { kind: "none" };
  }

  const encoded = location.hash.slice(PROJECT_HASH_PREFIX.length);
  try {
    return { kind: "valid", slug: decodeURIComponent(encoded) };
  } catch {
    return { kind: "malformed" };
  }
};

const findProjectBySlug = (slug) =>
  publishedProjects.find((project) => project.slug === slug) || null;

const clearProjectHashSilently = () => {
  history.replaceState(null, "", location.pathname + location.search);
};

const resetInlinePresentation = () => {
  elements.projectGrid.classList.remove("has-inline-detail");
  elements.projectGrid.querySelectorAll(".project-card.is-selected").forEach((card) => {
    card.classList.remove("is-selected");
    card.querySelector("[aria-expanded]")?.setAttribute("aria-expanded", "false");
  });
  elements.inlineDetail.hidden = true;
  elements.projectGrid.after(elements.inlineDetail);
};

const getGridColumnCount = () => {
  const columns = getComputedStyle(elements.projectGrid).gridTemplateColumns.split(" ").filter(Boolean);
  return Math.max(1, columns.length);
};

// The detail spans the full grid width. Placing it after the last card of the
// selected card's row keeps that row complete, with the remaining cards
// continuing below the detail. DOM order follows the visual order, so Tab
// order and the layout agree.
const getRowEndCard = (card) => {
  const cards = [...elements.projectGrid.querySelectorAll(":scope > .project-card")];
  const index = cards.indexOf(card);
  if (index === -1) {
    return card;
  }

  const columns = getGridColumnCount();
  const rowEnd = Math.min(cards.length - 1, Math.floor(index / columns) * columns + columns - 1);
  return cards[rowEnd];
};

const placeInlineDetail = (card) => {
  const rowEndCard = getRowEndCard(card);
  if (elements.inlineDetail.previousElementSibling === rowEndCard) {
    return;
  }

  // Moving the detail would drop focus held inside it; put it back.
  const focused = elements.inlineDetail.contains(document.activeElement) ? document.activeElement : null;
  rowEndCard.after(elements.inlineDetail);
  focused?.focus({ preventScroll: true });
};

let inlinePlacementFrame = 0;
window.addEventListener("resize", () => {
  if (state.openProjectMode !== "inline" || inlinePlacementFrame) {
    return;
  }

  inlinePlacementFrame = requestAnimationFrame(() => {
    inlinePlacementFrame = 0;
    const card = elements.projectGrid.querySelector(".project-card.is-selected");
    if (card && !elements.inlineDetail.hidden) {
      placeInlineDetail(card);
    }
  });
});

// Scroll positions around opening, switching and closing are managed here, so
// native same-document scroll restoration (which would replay stale offsets
// on Back/Forward between project states) is switched off.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// `html` scrolls smoothly by default; layout compensation must not animate.
const scrollInstantly = (top) => {
  window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
};

const ROW_REVEAL_OFFSET = 24;

const isRowVisible = (card) => {
  const { top, bottom } = card.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

// Brings a row near the top of the viewport when it sits too low for its
// entry to be seen (or is off screen). A row already comfortably in view is
// left exactly where it is.
const revealRow = (card, { smooth = true } = {}) => {
  const { top } = card.getBoundingClientRect();
  if (top >= 0 && top <= window.innerHeight * 0.6) {
    return;
  }

  const target = Math.min(
    Math.max(0, window.scrollY + top - ROW_REVEAL_OFFSET),
    document.documentElement.scrollHeight - window.innerHeight
  );
  state.revealScrollY = target;
  window.scrollTo({
    top: target,
    behavior: smooth && !reducedMotionQuery.matches ? "smooth" : "instant"
  });
};

// The entry's short fade only runs when it goes from hidden to shown;
// restart it when one project replaces another in place.
const restartEntryReveal = () => {
  elements.inlineDetail.style.animation = "none";
  void elements.inlineDetail.offsetWidth;
  elements.inlineDetail.style.animation = "";
};

// A discreet second Close at the end of the entry, only when the entry is
// taller than the viewport (its top Close would then be scrolled away).
const updateEndClose = () => {
  if (elements.inlineDetail.hidden) {
    return;
  }
  const contentHeight = elements.inlineDetail.offsetHeight
    - (elements.inlineCloseEnd.hidden ? 0 : elements.inlineCloseEnd.offsetHeight);
  elements.inlineCloseEnd.hidden = contentHeight <= window.innerHeight;
};

if ("ResizeObserver" in window) {
  new ResizeObserver(updateEndClose).observe(elements.inlineDetail);
}
window.addEventListener("resize", updateEndClose);

const presentInlineProject = (project, trigger) => {
  if (trigger || state.openProjectMode !== "inline") {
    state.lastTrigger = trigger || document.activeElement;
  }

  const card = elements.projectGrid.querySelector(`[data-project-slug="${project.slug}"]`);
  const projectLink = card?.querySelector(".project-card__button");
  const wasOpen = state.openProjectMode === "inline";
  state.revealScrollY = null;
  // Where the activated row sits on screen before anything changes, so it can
  // stay exactly there while a previously open entry above it collapses.
  const anchorTop = card ? card.getBoundingClientRect().top : null;
  if (trigger && !wasOpen) {
    state.returnScrollY = window.scrollY;
  }

  state.openProjectSlug = project.slug;
  state.openProjectMode = "inline";

  renderProjectDetail(project);
  resetInlinePresentation();

  card?.classList.add("is-selected");
  projectLink?.setAttribute("aria-expanded", "true");
  if (card) {
    placeInlineDetail(card);
  }
  elements.projectGrid.classList.add("has-inline-detail");
  elements.inlineDetail.hidden = false;
  elements.inlineCloseEnd.hidden = true;
  updateEndClose();
  if (wasOpen) {
    restartEntryReveal();
  }
  elements.projectStatus.textContent = `${project.title} details opened in the project field.`;

  if (trigger) {
    // Interactive open (a project row activated in-page): the trigger already
    // has focus and the project unfolds in place, so keyboard focus is
    // deliberately left alone. The row is held where it was activated, then
    // eased up only if it sits too low for its entry to be seen.
    if (card && anchorTop !== null) {
      const drift = card.getBoundingClientRect().top - anchorTop;
      if (Math.abs(drift) >= 1) {
        scrollInstantly(window.scrollY + drift);
      }
      if (wasOpen) {
        // After a switch, the equivalent "before opening" position for the
        // new row: nothing above it is expanded any more.
        state.returnScrollY = window.scrollY;
      }
      revealRow(card);
    }
    return;
  }

  // Direct/deep-link open (initial load landing on a project hash, or a
  // hashchange/popstate reconciling to one) has no in-page trigger to
  // preserve focus on. Land focus on the project's own row (expanded, with
  // the entry directly below it) and bring it into view. The visually hidden
  // heading (tabindex="-1") remains the fallback if the row is not rendered.
  state.returnScrollY = null;
  if (projectLink) {
    projectLink.focus({ preventScroll: true });
    revealRow(card, { smooth: state.hasSettledInitialRoute });
  } else {
    inlineElements.title.focus();
  }
};

// Path A (explicit user action: Close button, Escape) owns history mutation.
// Path B (URL/location synchronization reconciling the open project to
// whatever the address bar currently shows — Back/Forward, invalid-hash
// normalization, or a hash outside our namespace) must be able to close the
// project detail without ever touching history itself. `updateHistory` makes
// that distinction explicit at every call site instead of inferring it from
// whatever the hash currently happens to be.
const dismissProject = ({ updateHistory, restoreFocus = true }) => {
  // Closing already-closed UI happens legitimately: `history.back()` below,
  // when it consumes a locally-pushed entry, lands back on a hashless entry
  // and fires its own popstate, which reconciles here a second time after
  // this function has already finished tearing everything down. Without this
  // guard that second pass would repeat the teardown and, since
  // `lastTrigger`/the push flag are already cleared, do so with stale state.
  if (!updateHistory && state.openProjectSlug === null && state.openProjectMode === null) {
    return;
  }

  const trigger = state.lastTrigger;
  const wasPushedLocally = state.projectHashPushedLocally;
  const returnScrollY = state.returnScrollY;
  const card = elements.projectGrid.querySelector(".project-card.is-selected");
  // A row still on screen stays exactly where it is as its entry folds away;
  // a visitor who has scrolled down into a long entry returns to where they
  // were before opening it.
  const rowTop = card && isRowVisible(card) ? card.getBoundingClientRect().top : null;
  const undoReveal = returnScrollY !== null && state.revealScrollY !== null
    && Math.abs(window.scrollY - state.revealScrollY) < 2;
  state.revealScrollY = null;
  state.lastTrigger = null;
  state.openProjectSlug = null;
  state.openProjectMode = null;
  state.projectHashPushedLocally = false;
  state.returnScrollY = null;
  closeImageLightbox({ restoreFocus: false });
  resetInlinePresentation();
  if (card) {
    if (undoReveal) {
      // The page was only moved by the open itself: ease it back.
      window.scrollTo({ top: returnScrollY, behavior: reducedMotionQuery.matches ? "instant" : "smooth" });
    } else if (rowTop !== null) {
      scrollInstantly(window.scrollY + card.getBoundingClientRect().top - rowTop);
    } else if (returnScrollY !== null) {
      scrollInstantly(returnScrollY);
    } else {
      scrollInstantly(window.scrollY + card.getBoundingClientRect().top - ROW_REVEAL_OFFSET);
    }
  }
  if (updateHistory && location.hash.startsWith(PROJECT_HASH_PREFIX)) {
    // Prefer consuming the entry opening pushed, so Back lands on whatever
    // meaningfully preceded it instead of a second, duplicate closed state.
    // Only safe when this session did the pushing (see `projectHashPushedLocally`)
    // — otherwise (a direct deep link, or a reload while deep-linked) there is
    // no guarantee a previous entry belongs to this site at all.
    if (wasPushedLocally) {
      history.back();
    } else {
      clearProjectHashSilently();
    }
  }
  announceProjectCount(publishedProjects.length, publishedProjects.length);
  // A project opened from a direct/deep link has no in-page trigger (the
  // remembered element is the page body), so focus returns to its own row,
  // where the deep-link open placed it, instead of falling to the body.
  const focusTarget =
    trigger instanceof HTMLElement && trigger.isConnected && trigger !== document.body
      ? trigger
      : card?.querySelector(".project-card__button");
  if (restoreFocus && focusTarget) {
    focusTarget.focus({ preventScroll: true });
  }
};

const openProject = (project, trigger) => {
  // Captured before presentInlineProject() mutates it: switching directly
  // from one open project to another (both visible in the same grid) is a
  // real path, not just closed -> open.
  const previousSlug = state.openProjectSlug;
  presentInlineProject(project, trigger);
  const targetHash = PROJECT_HASH_KEY + project.slug;
  if (location.hash === `#${targetHash}`) {
    return;
  }

  if (previousSlug && previousSlug !== project.slug) {
    // Switching directly between two open projects must replace the hash in
    // place. Pushing a second entry here would leave the first project's
    // entry sitting in history as a dead middle step between the pre-open
    // page and this one — the same failure `dismissProject` already guards
    // against on Close, but on the open side.
    history.replaceState(null, "", location.pathname + location.search + `#${targetHash}`);
    return;
  }

  // This push is what a subsequent explicit Close needs to consume with
  // `history.back()` rather than replace in place; record it before the
  // hashchange it triggers reconciles below and no-ops on an already-open
  // match.
  state.projectHashPushedLocally = true;
  location.hash = targetHash;
};

const closeProject = () => {
  dismissProject({ updateHistory: true });
};

// The single reconciliation function driving both hashchange and popstate.
// It only ever reads the current location and never pushes/replaces history
// itself, except to clean up our own invalid namespaced hashes (case 2).
//
// `event` is only used to tell apart the initial, direct call made once at
// startup (`event` undefined — the page loaded straight onto whatever hash is
// in the address bar, via a deep link or a reload) from every later call,
// which is always a real hashchange/popstate firing in an already-running
// page. Only in the latter case is the entry immediately behind the one we
// are about to open guaranteed to be a same-session portfolio state, so only
// there is it safe to mark the project as locally pushed for `closeProject`.
const syncProjectWithLocation = (event) => {
  const parsed = parseProjectHash();

  if (parsed.kind === "none") {
    // Case 3: outside our namespace (e.g. "#top", or no hash at all). Any
    // open project UI is stale and should close, but the hash itself — and
    // native browser anchor behavior — must be left completely untouched.
    dismissProject({ updateHistory: false });
    return;
  }

  const project = parsed.kind === "valid" ? findProjectBySlug(parsed.slug) : null;

  if (!project) {
    // Case 2: inside our namespace but invalid — unknown slug, draft slug,
    // or malformed percent-encoding. This is ours to normalize away.
    dismissProject({ updateHistory: false });
    clearProjectHashSilently();
    return;
  }

  // Case 1: a valid, published project.
  if (state.openProjectSlug === parsed.slug && state.openProjectMode) {
    return;
  }

  // Reopening via a real hashchange/popstate (Forward back into a pushed
  // entry, or a hash typed straight into the address bar) still guarantees a
  // same-session entry sits immediately behind this one. Only the initial,
  // event-less call — landing on this hash with no prior in-page navigation —
  // cannot make that guarantee.
  state.projectHashPushedLocally = Boolean(event);
  presentInlineProject(project);
};

const setLens = (lens) => {
  state.activeLens = lens;

  elements.filterBar.querySelectorAll(".filter-pill").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === lens);
    button.setAttribute("aria-pressed", String(button.dataset.filter === lens));
  });

  elements.projectGrid.querySelectorAll(".project-card").forEach((card) => {
    const project = findProjectBySlug(card.dataset.projectSlug);
    if (project) {
      applyLensToCard(card, project);
    }
  });
  announceProjectCount(publishedProjects.length, publishedProjects.length);
};

const toggleProjectCount = () => {
  const visibleProjects = getVisibleProjects();
  const shouldCollapse = isFullyExpanded(visibleProjects.length);

  state.visibleCount = shouldCollapse
    ? getInitialProjectCount()
    : Math.min(visibleProjects.length, state.visibleCount + getProjectRevealCount());

  renderProjects();

  if (shouldCollapse) {
    document.querySelector("#work")?.scrollIntoView({
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
      block: "start"
    });
  }
};

elements.loadMoreButton.addEventListener("click", toggleProjectCount);

elements.inlineClose.addEventListener("click", closeProject);
elements.inlineCloseEnd.addEventListener("click", closeProject);

elements.lightboxClose.addEventListener("click", () => closeImageLightbox());

elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox || event.target.classList.contains("image-lightbox__figure")) {
    closeImageLightbox();
  }
});

elements.lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeImageLightbox();
});

elements.lightbox.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeImageLightbox();
  }
});

elements.lightbox.addEventListener("close", () => {
  elements.lightboxImage.removeAttribute("src");
  elements.lightboxCaption.textContent = "";
  const trigger = state.lightboxTrigger;
  state.lightboxTrigger = null;
  if (trigger instanceof HTMLElement) {
    trigger.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key !== "Escape" ||
    state.openProjectMode !== "inline" ||
    (event.target instanceof Element && event.target.closest("#image-lightbox"))
  ) {
    return;
  }

  event.preventDefault();
  closeProject();
});

renderSiteShell();
renderFilters();
resetVisibleCount();
renderProjects();
setLens("all");

window.addEventListener("hashchange", syncProjectWithLocation);
window.addEventListener("popstate", syncProjectWithLocation);
syncProjectWithLocation();
state.hasSettledInitialRoute = true;

const markPageReady = () => {
  document.body.classList.remove("is-building");
  document.body.classList.add("is-ready");
};

// Reveal on the next frame, but never depend on it: background tabs may not
// run animation frames, so a timer guarantees the content becomes visible.
if (reducedMotionQuery.matches || document.visibilityState === "hidden") {
  markPageReady();
} else {
  window.requestAnimationFrame(markPageReady);
  window.setTimeout(markPageReady, 400);
}
