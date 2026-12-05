import { SECTION_IDS } from "./compass-model.mjs";

export function sectionPresentation(section) {
  const activeSection = SECTION_IDS.includes(section) ? section : "home";
  return Object.freeze({
    section: activeSection,
    showArrival: activeSection === "home",
    panel: activeSection,
  });
}
