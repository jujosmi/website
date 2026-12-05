export const SECTION_ORDER = Object.freeze(["projects", "contact", "home", "about"]);

// Clockwise bearings of each section in the initial compass: N, E, S, W.
export const CARDINAL_BEARING = Object.freeze({
  projects: 0,
  contact: 90,
  home: 180,
  about: 270,
});

export const SECTION_IDS = Object.freeze(["home", "projects", "about", "contact"]);

export function normalizeDegrees(value) {
  return ((value % 360) + 360) % 360;
}

export function orientationFor(section) {
  if (!(section in CARDINAL_BEARING)) throw new RangeError(`Unknown section: ${section}`);
  return normalizeDegrees(180 - CARDINAL_BEARING[section]);
}

export function shortestTurn(current, destination) {
  const delta = normalizeDegrees(destination - current + 180) - 180;
  // Resolve the 180° tie clockwise every time for a consistent convention.
  return current + (delta === -180 ? 180 : delta);
}

export function nextOrientation(current, section) {
  return shortestTurn(current, orientationFor(section));
}

export function sectionFromHash(hash = "") {
  const candidate = hash.replace(/^#/, "").toLowerCase();
  return SECTION_IDS.includes(candidate) ? candidate : "home";
}

export function motionDuration(reducedMotion, degrees) {
  if (reducedMotion || degrees === 0) return 0;
  return Math.round(450 + (Math.abs(degrees) / 180) * 250);
}

export function rotatePoint(bearing, orientation) {
  return normalizeDegrees(bearing + orientation);
}
