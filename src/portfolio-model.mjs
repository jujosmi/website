const PRIMARY_TIERS = new Set(["featured", "initiative"]);
const RESEARCH_TIERS = new Set(["research", "concept"]);

export function groupPortfolio(projects) {
  return Object.freeze({
    featured: projects.filter((project) => project.tier === "featured"),
    primary: projects.filter((project) => project.tier === "initiative"),
    research: projects.filter((project) => RESEARCH_TIERS.has(project.tier)),
  });
}

export function portfolioCountLabel(groups) {
  const primaryCount = groups.featured.length + groups.primary.length;
  return String(primaryCount).padStart(2, "0") + " PRODUCTS";
}