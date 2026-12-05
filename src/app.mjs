import { CARDINAL_BEARING, nextOrientation, motionDuration, sectionFromHash, normalizeDegrees } from "./compass-model.mjs";
import { sectionPresentation } from "./section-presentation.mjs";
import { shouldBeCompact, dockProgress, dockEmblemTransform, compactExpansionScrollTarget } from "./compact-model.mjs";
import { initiatives } from "./projects.js";
import { productAssetPath } from "./product-assets.mjs";
import { groupPortfolio, portfolioCountLabel } from "./portfolio-model.mjs";
import { destinationLabelRadius } from "./navigation-geometry.mjs";

const stage = document.querySelector("#compass-stage");
const siteMain = document.querySelector("#site-main");
const arrival = document.querySelector(".arrival");
const emblem = document.querySelector("#compass-emblem");
const control = document.querySelector("#emblem-control");
const navLinks = [...document.querySelectorAll(".destination")];
const panels = [...document.querySelectorAll("[data-panel]")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let activeSection = "home";
let orientation = 0;
let expanded = false;
let previousScrollY = window.scrollY;
let turnTimeout;
let documentMainTop = siteMain.getBoundingClientRect().top + window.scrollY;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function externalLinkAttributes(project, label) {
  if (!project.externalUrl) return "";
  return ` href="${escapeHtml(project.externalUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}"`;
}
function renderProductVisual(project, number, conceptLabel, initials, name) {
  const logo = productAssetPath(project.assets?.logo, project.id, "logo");
  const screenshot = productAssetPath(project.assets?.screenshot, project.id, "screen");
  if (!logo && !screenshot) {
    const visualLabel = `${name} provisional identity study; not a product screenshot`;
    return `<div class="product-mark product-mark--${escapeHtml(project.id)}" role="img" aria-label="${escapeHtml(visualLabel)}"><span class="product-mark-label">${conceptLabel ? "RESEARCH STUDY" : "PROVISIONAL IDENTITY STUDY"}</span><span class="product-mark-glyph" aria-hidden="true">${initials}</span><span class="product-mark-coordinate" aria-hidden="true">${number} / ${escapeHtml(project.id.toUpperCase())}</span><span class="product-mark-line" aria-hidden="true"></span></div>`;
  }
  const logoMarkup = logo ? `<img class="product-logo-asset" src="${logo}" alt="${escapeHtml(name)} logo">` : "";
  const screenshotMarkup = screenshot ? `<img class="product-screen-asset" src="${screenshot}" alt="${escapeHtml(name)} product interface screenshot">` : "";
  return `<div class="product-media" aria-label="${escapeHtml(name)} approved product assets">${logoMarkup}${screenshotMarkup}</div>`;
}
function renderProject(project, index, featured = false) {
  const name = escapeHtml(project.name);
  const id = escapeHtml(project.id);
  const category = escapeHtml(project.category);
  const status = escapeHtml(project.status);
  const number = String(index + 1).padStart(2, "0");
  const initials = project.id === "falcone" ? "F" : project.id === "trade" ? "JT" : "JP";
  const conceptLabel = project.tier === "research" || project.tier === "concept";
  const linked = Boolean(project.externalUrl);
  const element = linked ? "a" : "article";
  const linkAttributes = externalLinkAttributes(project, `Explore ${project.name} on its website (opens in a new tab)`);
  const linkedClass = linked ? " project-entry--external" : "";
  return `<${element} class="project-entry ${featured ? "project-featured" : project.tier === "initiative" ? "project-primary" : "project-secondary"}${linkedClass}" data-tier="${escapeHtml(project.tier)}" data-product="${id}"${linkAttributes}>
    <div class="project-entry-top"><span class="project-index-number">${number}</span><span class="project-category">${category}</span></div>
    <div class="product-card-main">
      ${renderProductVisual(project, number, conceptLabel, initials, name)}
      <div class="project-description"><p class="product-category-label">${category}</p><h3>${name}${linked ? '<span class="external-link-arrow" aria-hidden="true">↗</span>' : ""}</h3>${project.tagline ? `<p class="product-tagline">${escapeHtml(project.tagline)}</p>` : ""}${project.positioning ? `<p class="product-positioning">${escapeHtml(project.positioning)}</p>` : ""}<p>${escapeHtml(project.description)}</p>${project.domainNote ? `<p class="domain-note">${escapeHtml(project.domainNote)}</p>` : ""}${linked ? `<span class="external-link-label">Explore ${name} <span class="external-link-arrow" aria-hidden="true">↗</span></span>` : ""}</div>
      ${featured ? `<span class="project-index" aria-hidden="true">${number}</span>` : ""}
    </div>
    <div class="project-entry-bottom"><span>${status}</span></div>
  </${element}>`;
}
function renderInitiativeStrip() {
  const products = initiatives.filter((project) => project.id === "trade" || project.id === "parts");
  document.querySelector("#initiative-list").innerHTML = products.map((project, index) => {
    const external = Boolean(project.externalUrl);
    const href = external ? externalLinkAttributes(project, `Explore ${project.name} on its website (opens in a new tab)`) : ' href="#projects" data-jump="projects"';
    return `<a${href}><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(project.name)}${external ? '<span class="external-link-arrow" aria-hidden="true">↗</span>' : ""}</strong><small>${escapeHtml(project.category)}.</small></a>`;
  }).join("");
}
function renderHomeFeature() {
  const featured = initiatives.find((project) => project.id === "falcone");
  if (!featured) return;
  document.querySelector("#home-falcone-name").textContent = featured.name;
  document.querySelector("#home-falcone-tagline").textContent = featured.tagline;
  document.querySelector("#home-falcone-positioning").textContent = featured.homePositioning;
  document.querySelector("#home-falcone-caveat").textContent = featured.homeStatus;
}
function renderPortfolio() {
  const groups = groupPortfolio(initiatives);
  document.querySelector("#portfolio-featured").innerHTML = groups.featured.map((project, index) => renderProject(project, index, true)).join("");
  document.querySelector("#portfolio-primary").innerHTML = groups.primary.map((project, index) => renderProject(project, index + groups.featured.length)).join("");
  document.querySelector("#portfolio-count").textContent = portfolioCountLabel(groups);
}

function layoutDestinations() {
  const stageWidth = stage.clientWidth;
  const stageHeight = stage.clientHeight;
  const dockLabelY = 66;
  navLinks.forEach((link) => {
    const positionBearing = normalizeDegrees(CARDINAL_BEARING[link.dataset.section] + orientation);
    const labelRadius = destinationLabelRadius({ controlWidth: control.clientWidth, textWidth: link.offsetWidth, textHeight: link.offsetHeight, bearing: positionBearing });
    link.style.setProperty("--label-radius", labelRadius + "px");
    const radians = positionBearing * Math.PI / 180;
    const naturalX = stageWidth / 2 + Math.sin(radians) * labelRadius;
    const naturalY = stageHeight / 2 - Math.cos(radians) * labelRadius;
    link.style.setProperty("--dock-delta-x", (stageWidth / 2 - naturalX) + "px");
    link.style.setProperty("--dock-delta-y", (dockLabelY - naturalY) + "px");
    const counterRotation = -positionBearing;
    link.style.transform = "translate(-50%, -50%) rotate(" + positionBearing + "deg) translateY(calc(var(--label-radius) * -1)) rotate(" + counterRotation + "deg)";
  });
}

function updateDockVisuals(compact) {
  const progress = dockProgress(window.scrollY, documentMainTop, { reducedMotion: reducedMotion.matches, compact });
  stage.style.setProperty("--dock-progress", progress.toFixed(4));
  const docked = progress >= 0.995;
  stage.classList.toggle("is-docked", docked);
  const transform = dockEmblemTransform(stage.clientHeight, control.clientWidth || 52, progress);
  stage.style.setProperty("--dock-emblem-x", transform.x + "px");
  stage.style.setProperty("--dock-emblem-shift", transform.y + "px");
  stage.style.setProperty("--dock-emblem-scale", String(transform.scale));
  navLinks.forEach((link) => {
    const dx = Number.parseFloat(link.style.getPropertyValue("--dock-delta-x")) || 0;
    const dy = Number.parseFloat(link.style.getPropertyValue("--dock-delta-y")) || 0;
    link.style.setProperty("--dock-offset-x", (dx * progress) + "px");
    link.style.setProperty("--dock-offset-y", (dy * progress) + "px");
    const isCurrent = link.dataset.section === activeSection;
    link.style.setProperty("--dock-inactive-opacity", String(1 - progress));
    link.style.opacity = isCurrent ? "1" : String(1 - progress);
    const interactive = expanded || !docked || isCurrent;
    link.style.pointerEvents = interactive ? "auto" : "none";
    link.tabIndex = interactive ? 0 : -1;
  });
}
function setExpanded(value) {
  expanded = Boolean(value);
  stage.classList.toggle("is-expanded", expanded);
  control.setAttribute("aria-expanded", String(expanded));
  control.setAttribute("aria-label", expanded ? "Collapse the compass navigation" : "Expand the compass navigation");
  navLinks.forEach((link) => {
    const hiddenAtDock = stage.classList.contains("is-docked") && !expanded && link.dataset.section !== activeSection;
    link.tabIndex = hiddenAtDock ? -1 : 0;
    link.style.pointerEvents = hiddenAtDock ? "none" : "auto";
  });
}

function toggleCompassExpansion() {
  const isExpanding = !expanded;
  setExpanded(isExpanding);
  const target = compactExpansionScrollTarget(stage.classList.contains("is-compact"), isExpanding);
  if (target !== null) window.scrollTo({ top: target, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

function updateCompactState() {
  const compact = shouldBeCompact(stage.classList.contains("is-compact"), window.scrollY, documentMainTop);
  stage.classList.toggle("is-compact", compact);
  siteMain.classList.toggle("has-compact-compass", compact);
  if (expanded && !compact) setExpanded(false);
  if (expanded && window.scrollY > previousScrollY + 6) setExpanded(false);
  updateDockVisuals(compact);
  previousScrollY = window.scrollY;
}

function applySection(section, { writeHistory = false } = {}) {
  const presentation = sectionPresentation(section);
  section = presentation.section;
  const previousSection = activeSection;
  const next = nextOrientation(orientation, section);
  const hasTurn = next !== orientation;
  const duration = motionDuration(reducedMotion.matches, next - orientation);
  orientation = next;
  activeSection = section;
  siteMain.dataset.activeSection = section;
  arrival.hidden = !presentation.showArrival;
  window.clearTimeout(turnTimeout);
  stage.classList.remove("is-turning");
  if (duration > 0 && hasTurn) {
    stage.classList.add("is-turning");
    turnTimeout = window.setTimeout(() => stage.classList.remove("is-turning"), duration + 60);
  }

  stage.style.setProperty("--turn-duration", duration + "ms");
  stage.style.setProperty("--orientation", orientation + "deg");
  emblem.style.transform = "rotateZ(" + orientation + "deg) rotateX(15deg)";
  layoutDestinations();
  navLinks.forEach((link) => {
    if (link.dataset.section === section) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  panels.forEach((panel) => {
    const selected = panel.dataset.panel === presentation.panel;
    panel.hidden = !selected;
    panel.setAttribute("aria-hidden", String(!selected));
  });
  document.title = section[0].toUpperCase() + section.slice(1) + " — Jujosmi Labs";
  document.querySelector("#section-status").textContent = section[0].toUpperCase() + section.slice(1) + " section selected";
  if (writeHistory && location.hash !== "#" + section) history.pushState({ section }, "", "#" + section);
  if (section !== previousSection || !stage.classList.contains("is-compact")) setExpanded(false);
  updateCompactState();
}

function selectSection(section, { returnToTop = false } = {}) {
  if (section === activeSection && stage.classList.contains("is-compact")) {
    toggleCompassExpansion();
    return;
  }
  setExpanded(false);
  applySection(section, { writeHistory: true });
  if (returnToTop) window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

renderHomeFeature();
renderInitiativeStrip();
renderPortfolio();
document.querySelector("#year").textContent = String(new Date().getFullYear());
applySection(sectionFromHash(location.hash));

navLinks.forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  selectSection(link.dataset.section, { returnToTop: true });
}));
document.querySelectorAll("[data-jump]").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  selectSection(link.dataset.jump);
  document.querySelector("#compass-stage").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
}));
document.querySelectorAll(".brandmark, .footer-brand").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  selectSection("home");
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
}));
control.addEventListener("click", toggleCompassExpansion);
window.addEventListener("scroll", updateCompactState, { passive: true });
window.addEventListener("resize", () => { documentMainTop = siteMain.getBoundingClientRect().top + window.scrollY; layoutDestinations(); updateCompactState(); }, { passive: true });
window.addEventListener("popstate", () => applySection(sectionFromHash(location.hash)));
window.addEventListener("hashchange", () => applySection(sectionFromHash(location.hash)));
reducedMotion.addEventListener?.("change", () => { stage.style.setProperty("--turn-duration", reducedMotion.matches ? "0ms" : "700ms"); updateCompactState(); });




