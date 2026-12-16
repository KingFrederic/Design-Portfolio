import { projects } from "./content/projects.js";
import { galleryCategories, galleryItems } from "./content/gallery.js";

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
})[character]);

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu({ returnFocus = false } = {}) {
  if (!menuButton || !siteNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("is-open");
  if (returnFocus) menuButton.focus({ preventScroll: true });
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
    siteNav.classList.toggle("is-open", willOpen);
  });
  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("click", (event) => {
    if (siteNav.classList.contains("is-open") && !siteNav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) closeMenu({ returnFocus: true });
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

function projectCardMarkup(project) {
  const partnerLogos = (project.partners || []).map((partner) => `<span class="project-partner-mark partner-${escapeHTML(partner.id)}"><img src="${escapeHTML(partner.logo)}" alt="${escapeHTML(partner.logoAlt || `${partner.name} logo`)}" loading="lazy" /></span>`).join("");
  const partnerStrip = partnerLogos
    ? `<div class="project-partner-strip" role="group" aria-label="Organization marks referenced for ${escapeHTML(project.title)}">${partnerLogos}</div>`
    : "";
  const artwork = project.coverImage
    ? `<div class="project-art project-art-image project-art-image-${escapeHTML(project.id)}" aria-hidden="true">${project.coverImageMobile ? `<picture><source media="(max-width: 680px)" srcset="${escapeHTML(project.coverImageMobile)}" /><img src="${escapeHTML(project.coverImage)}" alt="" loading="lazy" decoding="async" /></picture>` : `<img src="${escapeHTML(project.coverImage)}" alt="" loading="lazy" decoding="async" />`}</div>`
    : `<div class="project-art project-art-${escapeHTML(project.id)}" aria-hidden="true">
      <span class="project-art-index">${escapeHTML(project.number)} <i>/ ${String(projects.length).padStart(2, "0")}</i></span>
      <span class="project-art-kicker">${escapeHTML(project.artTop)}</span>
      <span class="project-art-wordmark">${escapeHTML(project.artTitle)}</span>
      <span class="project-art-note">${escapeHTML(project.artNote)}</span>
      <span class="project-art-footer">${escapeHTML(project.artBottom)}</span>
      <span class="project-art-shape"></span>
    </div>`;
  return `<a class="project-card reveal" href="${escapeHTML(project.href)}" aria-label="Open ${escapeHTML(project.title)} project page">
    ${artwork}
    <div class="project-card-info">
      ${partnerStrip}
      <div class="project-card-meta"><span>${escapeHTML(project.year)}</span><span>${escapeHTML(project.label)}</span></div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.summary)}</p>
      <span class="project-card-link">View project <b aria-hidden="true">↗</b></span>
    </div>
  </a>`;
}

const projectGrid = document.querySelector("#project-grid");
if (projectGrid) {
  projectGrid.innerHTML = projects.map(projectCardMarkup).join("");
}

function imageCategoryNumber(item) {
  const siblings = galleryItems.filter((candidate) => candidate.categoryId === item.categoryId);
  return String(siblings.indexOf(item) + 1).padStart(2, "0");
}

function galleryItemTitle(item) {
  const isOpaqueTitle = /^(?:[a-f0-9]{32}(?:\s+\d+)?|Image\s+\d+)$/i.test(item.title);
  return isOpaqueTitle ? `Archive sample ${imageCategoryNumber(item)}` : item.title;
}

function renderHomeGallery() {
  const root = document.querySelector("#home-gallery");
  if (!root) return;
  const featuredTitles = [
    "Your Move · Strategy Over Power",
    "Afro Club Fridays · 20 December 2024",
    "Escape · You Were Made for More",
    "RMD · King, Master, Warrior",
    "JULY · The Hidden Icon",
  ];
  const selections = featuredTitles.map((title) => galleryItems.find((item) => item.title === title)).filter(Boolean);
  root.innerHTML = selections.map((item, index) => `<a class="home-work-card home-work-card-${index + 1}" href="/works.html" aria-label="View ${escapeHTML(galleryItemTitle(item))} in the Works gallery">
    <span class="home-work-image"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" decoding="async" /><span class="home-work-open" aria-hidden="true">↗</span></span>
    <span class="home-work-caption"><span>${escapeHTML(item.categoryLabel)}</span><strong>${escapeHTML(galleryItemTitle(item))}</strong></span>
  </a>`).join("");
  observeReveals(root.querySelectorAll(".home-work-card"));
}

const filtersRoot = document.querySelector("#gallery-filters");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryCount = document.querySelector("#gallery-count");
let activeGalleryFilter = "all";
let activeGalleryIndex = 0;
let lastGalleryTrigger = null;

function shownGalleryItems() {
  return activeGalleryFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.categoryId === activeGalleryFilter);
}

function renderGalleryFilters() {
  if (!filtersRoot) return;
  filtersRoot.innerHTML = galleryCategories.map(({ id, label }) => {
    const count = id === "all" ? galleryItems.length : galleryItems.filter((item) => item.categoryId === id).length;
    return `<button class="gallery-filter${id === activeGalleryFilter ? " is-active" : ""}" type="button" data-gallery-filter="${escapeHTML(id)}" aria-pressed="${id === activeGalleryFilter}">${escapeHTML(label)} <span>${String(count).padStart(2, "0")}</span></button>`;
  }).join("");
}

function renderGallery() {
  if (!galleryGrid) return;
  const shown = shownGalleryItems();
  galleryGrid.innerHTML = shown.map((item) => {
    const itemIndex = galleryItems.indexOf(item);
    const title = galleryItemTitle(item);
    return `<figure class="gallery-card reveal">
      <button class="gallery-open" type="button" data-gallery-item="${itemIndex}" aria-label="Open ${escapeHTML(title)}">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" decoding="async" />
        <span class="gallery-open-label" aria-hidden="true">View larger <b>↗</b></span>
      </button>
      <figcaption><span>${escapeHTML(item.categoryLabel)}</span><strong>${escapeHTML(title)}</strong></figcaption>
    </figure>`;
  }).join("");
  if (galleryCount) galleryCount.textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "SAMPLE" : "SAMPLES"}`;
  observeReveals(galleryGrid.querySelectorAll(".gallery-card"));
}

const lightbox = document.querySelector("#work-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxCategory = document.querySelector("#lightbox-category");
const lightboxPosition = document.querySelector("#lightbox-position");
const lightboxClose = document.querySelector(".lightbox-close");

function showLightboxItem(index) {
  const item = galleryItems[index];
  if (!item || !lightbox) return;
  activeGalleryIndex = index;
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxCategory.textContent = item.categoryLabel;
  lightboxTitle.textContent = galleryItemTitle(item);
  const visible = shownGalleryItems();
  const position = visible.findIndex((candidate) => galleryItems.indexOf(candidate) === activeGalleryIndex) + 1;
  lightboxPosition.textContent = `${String(position).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`;
}

function openLightbox(index, trigger) {
  if (!lightbox) return;
  lastGalleryTrigger = trigger;
  showLightboxItem(index);
  if (!lightbox.open) lightbox.showModal();
  lightboxClose?.focus({ preventScroll: true });
}

function moveLightbox(direction) {
  const visible = shownGalleryItems();
  const currentIndex = visible.findIndex((item) => galleryItems.indexOf(item) === activeGalleryIndex);
  const nextIndex = (currentIndex + direction + visible.length) % visible.length;
  showLightboxItem(galleryItems.indexOf(visible[nextIndex]));
}

if (filtersRoot) {
  filtersRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-filter]");
    if (!button) return;
    activeGalleryFilter = button.dataset.galleryFilter;
    renderGalleryFilters();
    renderGallery();
  });
}
if (galleryGrid) {
  galleryGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-item]");
    if (button) openLightbox(Number(button.dataset.galleryItem), button);
  });
}
if (lightbox) {
  lightboxClose?.addEventListener("click", () => lightbox.close());
  document.querySelector("#lightbox-prev")?.addEventListener("click", () => moveLightbox(-1));
  document.querySelector("#lightbox-next")?.addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });
  lightbox.addEventListener("close", () => {
    lightboxImage?.removeAttribute("src");
    lastGalleryTrigger?.focus?.({ preventScroll: true });
  });
}

function announce(message) {
  const feedback = document.querySelector(".toast");
  if (feedback) {
    feedback.textContent = message;
    feedback.classList.add("is-visible");
    window.setTimeout(() => feedback.classList.remove("is-visible"), 2200);
  }
  document.querySelectorAll(".copy-feedback").forEach((node) => { node.textContent = message; });
}

document.querySelectorAll(".copy-email").forEach((button) => {
  button.addEventListener("click", async () => {
    const email = button.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      announce("Email address copied.");
    } catch {
      window.location.href = `mailto:${email}`;
      announce("Opening your email app.");
    }
  });
});

const progressBar = document.querySelector("#scroll-progress-bar");
let progressFrame = 0;
function updateScrollProgress() {
  if (!progressBar || progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = 0;
  });
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

let revealObserver = null;
function observeReveals(elements) {
  if (!revealObserver) return;
  elements.forEach((element) => {
    if (element.classList.contains("is-observed")) return;
    element.classList.add("is-observed");
    revealObserver.observe(element);
  });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("has-motion");
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  observeReveals(document.querySelectorAll(".reveal"));
}

if (projectGrid) observeReveals(projectGrid.querySelectorAll(".project-card"));
renderHomeGallery();
renderGalleryFilters();
renderGallery();
