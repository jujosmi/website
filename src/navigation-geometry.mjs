export function destinationLabelRadius({ controlWidth, textWidth, textHeight, bearing, gap = 10, tiltX = 15 }) {
  const radians = bearing * Math.PI / 180;
  const projectedPointScale = Math.hypot(Math.sin(radians), Math.cos(radians) * Math.cos(tiltX * Math.PI / 180));
  const pointRadius = controlWidth * (145 / 320) * projectedPointScale;
  const radialTextExtent = Math.abs(Math.cos(radians)) * textHeight / 2 + Math.abs(Math.sin(radians)) * textWidth / 2;
  return pointRadius + gap + radialTextExtent;
}

export function destinationEdgeGap({ labelRadius, pointRadius, textWidth, textHeight, bearing }) {
  const radians = bearing * Math.PI / 180;
  const radialTextExtent = Math.abs(Math.cos(radians)) * textHeight / 2 + Math.abs(Math.sin(radians)) * textWidth / 2;
  return labelRadius - pointRadius - radialTextExtent;
}