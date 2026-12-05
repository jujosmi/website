export function shouldBeCompact(currentlyCompact, scrollY, mainTop) {
  const enterThreshold = mainTop + 180;
  const exitThreshold = mainTop + 100;
  return currentlyCompact ? scrollY > exitThreshold : scrollY > enterThreshold;
}

export function dockProgress(scrollY, mainTop, { reducedMotion = false, compact = false, startOffset = 80, distance = 240 } = {}) {
  if (reducedMotion) return compact ? 1 : 0;
  const raw = (scrollY - (mainTop + startOffset)) / Math.max(1, distance);
  return Math.max(0, Math.min(1, raw));
}

export function dockEmblemTransform(stageHeight, controlSize, progress, { stickyTop = 12, targetY = 32, targetSize = 52 } = {}) {
  const amount = Math.max(0, Math.min(1, progress));
  const base = Math.max(1, controlSize);
  const scale = 1 + ((targetSize / base) - 1) * amount;
  const scaleOffset = base * (1 - scale) / 2;
  return { scale, x: -scaleOffset, y: (targetY - stickyTop - stageHeight / 2) * amount - scaleOffset };
}

export function compactExpansionScrollTarget(isCompact, isExpanding) {
  return isCompact && isExpanding ? 0 : null;
}
