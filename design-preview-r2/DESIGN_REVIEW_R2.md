# Jujosmi Labs — R2 Design Review

## Design summary

R2 is one historically referenced homepage, not a refinement of the three rejected concepts. It uses NVIDIA 2004's compact company masthead, metallic strip navigation, left directory, large central showcase, and lower news/module bands as its structural base. Sound Blaster's layered blue technical promotion informs the featured graphic frame; Apple's silver controls and spacing keep that presentation legible; Creative's category rail and varied product entries inform the project directory.

The page uses the verified Jujosmi detailed wordmark and a newly authored local SVG showing an audio waveform flowing into a five-fret chart study. The diagram is marked “Project Illustration” and does not depict a working product or public release. The public CloneHeroAI state remains **In Development**.

## Content and routes

- Main navigation points to the existing local pages: Home, Projects, Guitar AI, Development Log, About, and Contact.
- CloneHeroAI is the featured project and links to its existing overview.
- Market Lens links to the external `https://trade.jujosmi.com` destination already present in the local project directory. Its current content and availability were not independently checked.
- KESTREL is labeled **Research** and routes to the existing Projects page because the local site has no dedicated KESTREL detail page.
- Parts Finder, JVVE, FALCONE, and Jujosmi Gear are omitted: the authoritative site repository has no public descriptions or routes for these projects.
- The footer uses the verified contact mailto route `jude@jujosmi.com`.

## Responsive and accessibility review

The layout scales from a centered wide desktop frame to a tablet single-column composition and a stacked mobile page. At desktop, the directory sits left of the feature and project content. Below 900px it moves below the primary content; below 680px the main navigation becomes an explicit menu button. The button updates `aria-expanded`, controls the navigation by ID, closes when a link is selected, and closes on Escape while returning focus to the button. The document uses semantic landmarks, a skip link, visible keyboard focus, useful image alternative text, and reduced-motion rules. No external font or runtime dependency is used.

Visual/browser checks at the requested viewport sizes:

| Viewport | Result |
| --- | --- |
| 1440 × 900 | Two-column desktop page; no horizontal overflow; no console warnings or errors. |
| 1920 × 1080 | Two-column desktop page; no horizontal overflow; no console warnings or errors. |
| 768 × 1024 | Single-column page layout; no horizontal overflow. |
| 390 × 844 | Stacked mobile layout; menu toggle visible; no horizontal overflow. |

At 390px, opening the navigation sets `aria-expanded=true`. Escape closes it and returns keyboard focus to the toggle. Browser screenshot captures were visually reviewed at desktop, tablet, and mobile sizes. The browser screenshot interface did not expose a local file export, so separate screenshot files are not included.

## Static link and asset validation

A local HTML/link and referenced-asset scan found **0 broken local links or assets** in the preview. The browser loaded the local hero illustration and logo; runtime console logs at both desktop sizes contained no warnings or errors. External Market Lens availability is outside this local validation.

## Not implemented

- Production site pages and styles were not edited.
- No fake product screenshot, live telemetry, release date, performance claim, user metric, or unreleased download was added.
- The reference archive screenshots are linked in `REFERENCE_STUDY.md` for study only; no archive art, logos, or slogans are included in the preview.
- No backend, authentication, server behavior, or domain configuration is included.

## Founder review

This isolated preview is for visual direction review only. Production integration is intentionally left for a later founder decision.
