import { archiveItems, categories, projects } from "./content/projects.js";

const filtersRoot = document.querySelector("#filters");
const projectList = document.querySelector("#project-list");
const projectCount = document.querySelector("#project-count");
const archiveTrack = document.querySelector("#archive-track");
const caseDialog = document.querySelector("#case-dialog");
const caseContent = document.querySelector("#case-content");
const closeCase = document.querySelector(".case-close");
const toast = document.querySelector(".toast");
let lastFocus = null;
let toastTimer;
let activeFilter = "all";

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
  const artwork = project.artwork
    ? `<span class="project-card-art"><img src="${escapeHTML(project.artwork)}" alt="${escapeHTML(project.artworkAlt)}" loading="lazy" /><span>SUPPLIED PUBLICATION · CREDIT DOCUMENTED</span></span>`
    : `<span class="project-card-record"><span>PROJECT RECORD</span><strong>${escapeHTML(project.evidence)}</strong></span>`;
  return `<button class="project-card${project.artwork ? " project-card-featured" : ""}" type="button" data-project="${escapeHTML(project.id)}" data-categories="${escapeHTML(project.categoryIds.join(" "))}" aria-label="Open source record for ${escapeHTML(project.title)}">
    <span class="project-card-top"><span>${escapeHTML(project.number)} / ${escapeHTML(project.date)}</span><span>${categoriesText}</span></span>
    ${artwork}
    <span class="project-card-copy"><span class="project-card-title">${escapeHTML(project.title)}</span><span class="project-card-descriptor">${escapeHTML(project.descriptor)}</span><span class="project-card-context">${escapeHTML(project.context)}</span><span class="project-card-bottom"><span>View context &amp; source notes</span><span aria-hidden="true">↗</span></span></span>
  </button>`;
}

function renderProjects() {
  const shown = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.categoryIds.includes(activeFilter));
  projectList.innerHTML = shown.map(cardMarkup).join("");
  projectCount.textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "PROJECT RECORD" : "PROJECT RECORDS"}`;
  projectList.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => openCase(card.dataset.project, true));
  });
}

function renderArchive() {
  archiveTrack.innerHTML = archiveItems.map((item) => `
    <figure class="archive-item">
      <a class="archive-image-link" href="${escapeHTML(item.image)}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHTML(item.title)} image">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" />
        <span class="image-open" aria-hidden="true">↗</span>
      </a>
      <figcaption>
        <span class="archive-source">${escapeHTML(item.source)}</span>
        <strong>${escapeHTML(item.title)}</strong>
        <span>${escapeHTML(item.note)}</span>
        <a class="archive-folder-link" href="${escapeHTML(item.link)}" target="_blank" rel="noreferrer">Open source folder ↗</a>
      </figcaption>
    </figure>`).join("");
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
    : `<div class="case-artwork-missing"><span>PROJECT ARTWORK</span><strong>Not matched to this project in the supplied local archive.</strong><p>Source imagery remains in its original folder or linked portfolio page; it is not substituted with an unrelated sample.</p></div>`;
  const sources = project.sources.map((source) => `<a href="${escapeHTML(source.href)}" target="_blank" rel="noreferrer">${escapeHTML(source.label)} <span aria-hidden="true">↗</span></a>`).join("");
  return `<header class="case-header"><div><p class="case-kicker">${escapeHTML(project.number)} / ${escapeHTML(project.date)} <span>·</span> ${escapeHTML(project.categoryLabels.join(" · "))}</p><h1 class="case-title" id="case-title">${escapeHTML(project.title)}</h1><p class="case-descriptor">${escapeHTML(project.descriptor)}</p></div><span class="case-evidence">${escapeHTML(project.evidence)}</span></header>
    ${image}
    <div class="case-facts">${facts.map(([label, text]) => `<section class="case-fact"><h2>${escapeHTML(label)}</h2><p>${escapeHTML(text)}</p></section>`).join("")}</div>
    <section class="case-sources"><h2>Sources &amp; credit</h2><div>${sources}</div></section>
    <p class="case-contact-note">Source record only. No unverified attribution or design-performance claim is implied.</p>`;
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

filtersRoot.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
});

document.querySelectorAll("[data-archive-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const first = archiveTrack.querySelector(".archive-item");
    const distance = first?.getBoundingClientRect().width ?? 360;
    archiveTrack.scrollBy({
      left: (distance + 20) * Number(button.dataset.archiveStep),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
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

document.querySelector("#year").textContent = new Date().getFullYear();
renderFilters();
renderProjects();
renderArchive();
