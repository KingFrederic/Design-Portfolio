import { categories, projects } from "./content/projects.js";
import { galleryCategories, galleryItems } from "./content/gallery.js";

const filtersRoot = document.querySelector("#filters");
const projectList = document.querySelector("#project-list");
const projectCount = document.querySelector("#project-count");
const galleryFiltersRoot = document.querySelector("#gallery-filters");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryCount = document.querySelector("#gallery-count");
const caseDialog = document.querySelector("#case-dialog");
const caseContent = document.querySelector("#case-content");
const closeCase = document.querySelector(".case-close");
const toast = document.querySelector(".toast");
const lightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxCategory = document.querySelector("#lightbox-category");
const lightboxPosition = document.querySelector("#lightbox-position");
let activeGalleryItem = 0;
let lastFocus = null;
let toastTimer;
let activeFilter = "all";
let activeGalleryFilter = "all";

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

function renderFilters() {
  filtersRoot.innerHTML = categories.map(({ id, label }) => {
    const count = id === "all"
      ? projects.length
      : projects.filter((project) => project.categoryIds.includes(id)).length;
    return `<button class="filter-button${id === activeFilter ? " is-active" : ""}" type="button" data-filter="${escapeHTML(id)}" aria-pressed="${id === activeFilter}">${escapeHTML(label)} <span>${String(count).padStart(2, "0")}</span></button>`;
  }).join("");
}

function cardMarkup(project) {
  const categoriesText = project.categoryLabels.map(escapeHTML).join(" · ");
  const roleExcerpt = project.role.split(".")[0].trim();
  return `<button class="project-card" type="button" data-project="${escapeHTML(project.id)}" data-categories="${escapeHTML(project.categoryIds.join(" "))}" aria-label="Read project notes for ${escapeHTML(project.title)}">
    <span class="project-card-top"><span>${escapeHTML(project.number)} / ${escapeHTML(project.date)}</span><span>${categoriesText}</span></span>
    <span class="project-card-body">
      <span class="project-card-title">${escapeHTML(project.title)}</span>
      <span class="project-card-descriptor">${escapeHTML(project.descriptor)}</span>
      <span class="project-card-context">${escapeHTML(project.context)}</span>
      <span class="project-card-role"><span>ROLE IN THE SOURCE</span><strong>${escapeHTML(roleExcerpt)}.</strong></span>
    </span>
    <span class="project-card-bottom"><span>Read context &amp; source notes</span><span aria-hidden="true">↗</span></span>
  </button>`;
}

function renderProjects() {
  const shown = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.categoryIds.includes(activeFilter));
  projectList.innerHTML = shown.map(cardMarkup).join("");
  projectCount.textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "PROJECT RECORD" : "PROJECT RECORDS"}`;
  observeReveals(projectList.querySelectorAll(".project-card"));
  projectList.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => openCase(card.dataset.project, true));
  });
}

function renderGalleryFilters() {
  galleryFiltersRoot.innerHTML = galleryCategories.map(({ id, label }) => {
    const count = id === "all"
      ? galleryItems.length
      : galleryItems.filter((item) => item.categoryId === id).length;
    return `<button class="gallery-filter${id === activeGalleryFilter ? " is-active" : ""}" type="button" data-gallery-filter="${escapeHTML(id)}" aria-pressed="${id === activeGalleryFilter}">${escapeHTML(label)} <span>${String(count).padStart(2, "0")}</span></button>`;
  }).join("");
}

function renderGallery() {
  const shown = activeGalleryFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.categoryId === activeGalleryFilter);
  galleryGrid.innerHTML = shown.map((item) => {
    const itemIndex = galleryItems.indexOf(item);
    return `
      <figure class="gallery-card">
        <div class="gallery-image-frame"><button class="gallery-open" type="button" data-gallery-item="${itemIndex}" aria-label="View ${escapeHTML(item.title)} larger"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" decoding="async" /></button></div>
        <figcaption><span>${escapeHTML(item.categoryLabel)}</span><strong>${escapeHTML(item.title)}</strong></figcaption>
      </figure>`;
  }).join("");
  galleryCount.textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "IMAGE" : "IMAGES"}`;
  observeReveals(galleryGrid.querySelectorAll(".gallery-card"));
}

function projectMarkup(project) {
  const facts = [
    ["Context & goal", project.context + " " + project.goal],
    ["My role", project.role],
    ["Process & decisions", project.process],
    ["Final outcome", project.outcome],
    ["Takeaway", project.takeaway],
  ];
  const image = project.artwork
    ? `<figure class="case-artwork"><img src="${escapeHTML(project.artwork)}" alt="${escapeHTML(project.artworkAlt)}" /><figcaption>${escapeHTML(project.evidence)}</figcaption></figure>`
    : `<div class="case-artwork-missing"><span>PROJECT ARTWORK</span><strong>Not matched to this project in the supplied local archive.</strong><p>No external artwork is embedded or linked here, and no unrelated archive sample is substituted.</p></div>`;
  const sources = project.sources.map((source) => `<span>${escapeHTML(source)}</span>`).join("");
  return `<header class="case-header"><div><p class="case-kicker">${escapeHTML(project.number)} / ${escapeHTML(project.date)} <span>·</span> ${escapeHTML(project.categoryLabels.join(" · "))}</p><h1 class="case-title" id="case-title">${escapeHTML(project.title)}</h1><p class="case-descriptor">${escapeHTML(project.descriptor)}</p></div><span class="case-evidence">${escapeHTML(project.evidence)}</span></header>
    ${image}
    <div class="case-facts">${facts.map(([label, text]) => `<section class="case-fact"><h2>${escapeHTML(label)}</h2><p>${escapeHTML(text)}</p></section>`).join("")}</div>
    <section class="case-sources"><h2>Sources &amp; credit</h2><div>${sources}</div></section>
    <div class="case-next-step"><div><span>KEEP EXPLORING</span><strong>See the full supplied portfolios.</strong></div><a href="/portfolio-a.html">Portfolio A <span aria-hidden="true">↗</span></a><a href="/portfolio-b.html">Portfolio B <span aria-hidden="true">↗</span></a></div>
    <p class="case-contact-note">Source record only. No unverified attribution or design-performance claim is implied. <a href="mailto:fredericidowu@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20project">Ask Frederic about this project ↗</a></p>`;
}

function openCase(id, pushState = false, focus = true) {
  const project = projects.find((item) => item.id === id);
  if (!project) return;
  lastFocus = document.activeElement;
  caseContent.innerHTML = projectMarkup(project);
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.scrollTop = 0;
  if (pushState) history.pushState({ case: id }, "", `?case=${encodeURIComponent(id)}`);
  if (focus) closeCase.focus({ preventScroll: true });
}

function closeCaseDialog(updateUrl = true) {
  if (!caseDialog.open) return;
  caseDialog.close();
  if (updateUrl && new URLSearchParams(location.search).has("case")) {
    history.replaceState({}, "", location.pathname + location.hash);
  }
  lastFocus?.focus?.({ preventScroll: true });
}

function announce(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function visibleGalleryItems() {
  return activeGalleryFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.categoryId === activeGalleryFilter);
}

function showGalleryItem(item) {
  if (!item) return;
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxCategory.textContent = item.categoryLabel;
  const visible = visibleGalleryItems();
  const position = visible.findIndex((candidate) => galleryItems.indexOf(candidate) === activeGalleryItem) + 1;
  lightboxPosition.textContent = `${String(position).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`;
}

function moveGalleryItem(direction) {
  const visible = visibleGalleryItems();
  const current = visible.findIndex((item) => galleryItems.indexOf(item) === activeGalleryItem);
  const next = (current + direction + visible.length) % visible.length;
  activeGalleryItem = galleryItems.indexOf(visible[next]);
  showGalleryItem(visible[next]);
}

function openGalleryItem(index, trigger) {
  const item = galleryItems[index];
  if (!item) return;
  activeGalleryItem = index;
  lastFocus = trigger;
  showGalleryItem(item);
  lightbox.showModal();
  lightbox.querySelector(".lightbox-close").focus({ preventScroll: true });
}

function observeReveals(elements) {
  if (!revealObserver) return;
  elements.forEach((element) => {
    element.classList.add("reveal-target");
    revealObserver.observe(element);
  });
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" })
  : null;
if (revealObserver && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("has-reveal");
}

filtersRoot.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
});

galleryFiltersRoot.addEventListener("click", (event) => {
  const button = event.target.closest("[data-gallery-filter]");
  if (!button) return;
  activeGalleryFilter = button.dataset.galleryFilter;
  renderGalleryFilters();
  renderGallery();
});

galleryGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-gallery-item]");
  if (trigger) openGalleryItem(Number(trigger.dataset.galleryItem), trigger);
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector("#lightbox-prev").addEventListener("click", () => moveGalleryItem(-1));
document.querySelector("#lightbox-next").addEventListener("click", () => moveGalleryItem(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveGalleryItem(-1);
  if (event.key === "ArrowRight") moveGalleryItem(1);
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  lastFocus?.focus?.({ preventScroll: true });
});

closeCase.addEventListener("click", () => closeCaseDialog());
caseDialog.addEventListener("click", (event) => {
  if (event.target === caseDialog) closeCaseDialog();
});
caseDialog.addEventListener("close", () => {
  if (new URLSearchParams(location.search).has("case")) {
    history.replaceState({}, "", location.pathname + location.hash);
  }
});
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("case");
  if (id && projects.some((project) => project.id === id)) {
    openCase(id, false, false);
  } else if (caseDialog.open) {
    closeCaseDialog(false);
  }
});

const initialProject = new URLSearchParams(location.search).get("case");
if (initialProject) openCase(initialProject, false, false);

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  mobileNav.hidden = expanded;
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector(".copy-email").addEventListener("click", async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    announce("Email address copied.");
  } catch {
    location.href = `mailto:${email}`;
    announce("Opening your email app.");
  }
});

const progressBar = document.querySelector("#scroll-progress-bar");
let progressFrame = 0;
function updateScrollProgress() {
  if (progressFrame) return;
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

const sectionLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const sectionObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeHref = `#${entry.target.id}`;
      sectionLinks.forEach((link) => {
        if (link.getAttribute("href") === activeHref) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-34% 0px -56% 0px", threshold: 0 })
  : null;
sectionObserver?.observe(document.querySelector("#portfolio"));
sectionObserver?.observe(document.querySelector("#work"));
sectionObserver?.observe(document.querySelector("#archive"));
sectionObserver?.observe(document.querySelector("#about"));
sectionObserver?.observe(document.querySelector("#contact"));

observeReveals(document.querySelectorAll(".portfolio-card"));
document.querySelector("#year").textContent = new Date().getFullYear();
renderFilters();
renderProjects();
renderGalleryFilters();
renderGallery();
