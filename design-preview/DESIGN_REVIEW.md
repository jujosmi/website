# Jujosmi Labs — Homepage Concept Review

**Sprint:** Website Redesign R1  
**Purpose:** Compare three local homepage directions before any production integration.  
**Recommendation:** Concept A, *Jujosmi Control Center*, is the strongest foundation. It carries the early-computing brief most clearly while keeping the company, featured work, directory, and engineering notes visible in one composed first page. The founder should make the final selection.

## Concept summary

| Concept | Direction | Visual distinction |
| --- | --- | --- |
| A — Jujosmi Control Center | Early-2000s desktop software control center | Graphite title bars, blue-silver beveled navigation, numbered window panels, project index, featured-project side column, and a lab-notes desk. |
| B — Technology Manufacturer Portal | 2003–2005 software/hardware manufacturer | Brighter metallic masthead, wide landscape-art feature, editorial product modules, and a commercial catalog hierarchy. |
| C — Engineering Workstation | Maintained engineering utility | Dark navy workspace, fixed directory rail, compact project status strip, featured system panel, and technical notes. |

## Comparison

Ratings are directional design judgments for this sprint, not user-research results.

| Criterion | Concept A | Concept B | Concept C |
| --- | --- | --- | --- |
| Authenticity of 2000s aesthetic | High — familiar beveled controls and application window framing without copying a specific OS | High — metallic masthead, restrained gloss, and product-portal composition | Medium-high — desktop engineering tools and compact system labels, with a newer dark-workspace interpretation |
| Modern usability | High — clear landmarks, familiar navigation, direct project links | High — editorial hierarchy and obvious product actions | High — persistent directory and concise status cues; denser than A/B |
| Brand identity | High — logo, lab language, and a restrained four-point star signature | High — large wordmark and product-story framing | High — strong wordmark in the rail and repeated lab conventions |
| Readability | High — light work surface with clear section and panel contrast | High — generous light surfaces and larger project descriptions | Medium-high — readable dark contrast, with smaller metadata and denser panels |
| Mobile experience | High — modules stack; tab navigation becomes a three-column control grid | High — hero and product cards stack into a compact editorial page | High — directory becomes a compact top navigation; workspace panels stack |
| Presentation of Jujosmi projects | High — visible project directory plus featured CloneHeroAI and research links | High — strongest featured artwork and product-card treatment | High — clearest at-a-glance status index and project taxonomy |
| Ease of future maintenance | High — one static page and shared stylesheet; links follow current site routes | High — same simple static structure; product cards are easy to extend | High — same static structure; directory rows and status styles are reusable |
| Distinctive visual identity | High — software control center tailored to Jujosmi's current content | High — polished product portal, the most commercial direction | High — engineering utility with a recognizable lab workbench layout |

## Verified content and links

The preview copy follows the local website source at `C:\Users\mores\Documents\GitHub\website`:

- Main local routes: `index.html`, `projects.html`, `cloneheroai.html`, `devblog.html`, `about.html`, and `contact.html`.
- CloneHeroAI is labeled **In Development**. The existing download page states that there is no public download yet; none of these home concepts advertise a download.
- The project directory describes KESTREL as machine-learning research for market analysis and strategy testing. The preview labels it **Research** and routes its details to the existing project directory because no separate KESTREL page exists.
- The local project directory links to Market Lens at `https://trade.jujosmi.com`; the previews retain this external route. The web viewer could not access the production domain during this sprint, so the destination's current availability/content is not independently verified here.
- The contact route is the existing `contact.html` page; that page currently lists `jude@jujosmi.com`.
- The Jujosmi logo and existing `rocky-hero.png` artwork are reused. Concept B uses the existing hero artwork; the other concepts keep the layout focused on interface modules.
- Jujosmi Parts Finder, JVVE, FALCONE, and Jujosmi Gear were not added as public product cards. The supplied brief lists these as potentially relevant initiatives, but the authoritative local website has no public descriptions or routes for them.

## Placeholder and scope notes

- There are no disabled buttons or fake forms in the concepts. KESTREL's detail action points to the existing project directory, which is the only current local destination for it.
- Small “build”, “note”, and project index numbers are interface organization labels, not release versions or telemetry. Status chips repeat development states already described by the local website.
- Navigation links to the existing website are relative to the preview folder (`../...`) so the prototypes work in place beneath the website root. The concept selector and review link remain within `design-preview/`.
- The prototypes are standalone static HTML/CSS and do not modify the site's existing homepage, styles, routes, backend, or deployment setup.

## Recommendation and next review

Start from Concept A if the founder wants a distinctive control-panel identity with an immediately legible project directory. Concept B is the better basis if the priority is presenting individual projects like products. Concept C is strongest if the preferred identity is an engineering workspace with status at a glance. No concept has been integrated into production; selection remains with the founder.

## Visual review status

The requested 1440 × 900 desktop and 390 × 844 mobile screenshots were not captured. The available browser tool rejected local `file://` navigation under its URL policy; its response prohibited using another browser route to reach the same page. The HTML and CSS include responsive breakpoints for these sizes, but I could not confirm their rendered appearance or inspect the page for visual overflow in a browser during this sprint.
