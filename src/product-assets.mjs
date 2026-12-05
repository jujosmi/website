const IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp", "svg"]);
export function productAssetPath(value, projectId, kind) {
  if (typeof value !== "string" || !/^[a-z0-9-]+$/.test(projectId) || !["logo", "screen"].includes(kind)) return "";
  const pattern = new RegExp("^/assets/products/" + projectId + "-" + kind + "\\.(png|jpe?g|webp|svg)$", "i");
  const match = value.match(pattern);
  return match && IMAGE_EXTENSIONS.has(match[1].toLowerCase()) ? value : "";
}
export function configuredProductAssets(projects) {
  const assets = [];
  for (const project of projects) {
    for (const kind of ["logo", "screenshot"]) {
      const value = project.assets && project.assets[kind];
      if (value == null || value === "") continue;
      const assetKind = kind === "screenshot" ? "screen" : "logo";
      const accepted = productAssetPath(value, project.id, assetKind);
      if (!accepted) throw new Error("Invalid " + kind + " path configured for " + project.id);
      assets.push(accepted.slice(1));
    }
  }
  return [...new Set(assets)].sort();
}