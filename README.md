# FORM Architecture

An editorial portfolio for a fictional architecture studio in Paris. The site has nine static pages, including a filterable project index and five directly addressable project details.

[![FORM home page with a full-width navy wordmark, architectural photographs and a floor plan](docs/media/readme-cover.webp)](docs/screenshots/home-desktop.webp)

[Live site](https://apollogens.github.io/FORM-Architecture/) · [Interface](#interface) · [Engineering](#engineering) · [Verification](#verification-and-performance) · [Local development](#local-development)

## Interface

| Projects | Civic Gallery |
| --- | --- |
| [![Desktop project index with a category rail and cobalt featured-work panel](docs/screenshots/projects-desktop.webp)](docs/screenshots/projects-desktop.webp) | [![Civic Gallery detail page with project metadata, a concrete interior and a floor plan](docs/screenshots/civic-gallery-desktop.webp)](docs/screenshots/civic-gallery-desktop.webp) |

| Mobile navigation | Mobile contact |
| :---: | :---: |
| <a href="docs/screenshots/navigation-mobile.webp"><img src="docs/screenshots/navigation-mobile.webp" width="230" alt="Projects on mobile with the primary navigation open"></a> | <a href="docs/screenshots/contact-mobile.webp"><img src="docs/screenshots/contact-mobile.webp" width="230" alt="Mobile Contact page with native contact links and the Paris map"></a> |

[About on desktop](docs/screenshots/about-desktop.webp)

### Browser walkthrough

[![Play the 26-second FORM walkthrough, from desktop project filtering to mobile navigation](docs/media/demo-thumbnail.webp)](docs/media/form-walkthrough.mp4?raw=true)

The recording follows Home → Projects → Interiors → Civic Gallery → About → Contact, then opens the mobile menu and returns to Projects. [Watch or download the MP4](docs/media/form-walkthrough.mp4?raw=true)

## Engineering

FORM uses semantic HTML, native CSS, and vanilla JavaScript ES modules. Node.js serves files locally, ESLint checks the code, and Playwright verifies browser behavior. The deployable artifact is `public/` and the site has zero npm runtime dependencies.

| Problem | Implementation and rationale | Verified outcome |
| --- | --- | --- |
| Keep the editorial layout coherent at different widths | CSS Grid changes from four to eight to twelve tracks. Home uses subgrid to align captions, with Flexbox for navigation and wrapping caption links. BEM classes and CSS custom properties keep component styling and shared tokens identifiable. `clamp()` and container units scale typography, including the live CSS masthead. | Audited both browser engines across eight widths and compared the desktop layouts with the five approved references. |
| Filter projects without rebuilding the catalog or moving the reader's focus | Project cards are HTML. Event handlers read category attributes, set `hidden` on cards, update counts and `aria-pressed`, and announce results through a status region. Reserved filter space keeps the list steady during module loading. | Verified category counts, result order, and retained focus. Delayed-filter CLS fell from 0.085 to 0 at 390 px and from 0.100 to 0 at 1332 px. |
| Keep navigation usable during slow or failed JavaScript | The underlying links are native HTML. The mobile disclosure updates `aria-expanded`, handles Escape, and restores focus. A failed or stalled module exposes the native links, and a late module leaves them available. | Tested keyboard traversal, breakpoint changes, module failure, and the complete catalog and navigation with JavaScript disabled. |
| Deliver clear images without overfetching on mobile | Responsive WebP candidates let the browser select a suitable file. Explicit dimensions reserve image space, and below-the-fold previews load lazily. | Median Projects transfer dropped from 475.1 to 262.4 KiB in the audited mobile profile. |

Skip links, named landmarks, visible focus, image descriptions, and reduced-motion styles support keyboard and assistive-technology use. Contact uses native email and phone links and a locally hosted, attributed map.

## Verification and performance

| Check | Result |
| --- | --- |
| Browser suite | 25 Chromium tests and 25 WebKit tests, with route checks at 320, 768, and 1440 CSS pixels |
| Static deployment | Nine directory routes and explicit `index.html` URLs verified in both engines under a repository subpath, with and without JavaScript |
| Laboratory LCP | Page medians ranged from 0.71 to 1.36 s. Garden Walk improved from 1.67 to 0.97 s. |
| Laboratory CLS | Initial-load CLS was 0 on all nine routes in the audited runs. |

Performance figures are from three cold local Chromium runs per route at 390 × 844 CSS pixels and DPR 2, using network and CPU throttling. Field metrics and physical iOS Safari testing remain pending. [Audit methodology and route-level measurements](docs/quality-audit.md)

## My role and development process

I defined the product concept and visual direction, selected the architectural references, and set the technical requirements and quality criteria. I organized the work into specification-driven phases, directed the AI-assisted implementation, reviewed visual iterations and verification results, and approved progression between phases. AI assisted with code, tests, documentation, and the image generation and restoration documented in the asset records.

The [specification](docs/spec.md) defines acceptance, the [implementation plan](docs/plan.md) records decisions, and the [task checklist](docs/tasks.md) records review and verification. [Approved visual references](docs/references/README.md)

## Local development

Use Node.js 24 or another version supported by `package.json`.

```sh
npm ci
npx playwright install chromium webkit
npm run verify
npm run dev
```

Open `http://127.0.0.1:4173/`. On Linux CI, Playwright can install the browser system dependencies with `npx playwright install --with-deps chromium webkit`. To keep the browser cache inside the checkout, export `PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright/browsers"` before installing and running the tests.

## Deployment and credits

Serve `public/` from any static host that serves directory indexes. FORM runs on GitHub Pages. The workflow verifies pushes and pull requests, and publication is a separate manual run from the default branch. [Release notes and publishing steps](docs/release-notes.md)

The studio, figures, and contact details are fictional. Some crops retain their original resolution, and the local map pin identifies Place des Vosges, a public landmark. Canonical URLs and the sitemap depend on the final hostname. Manrope uses the SIL Open Font License 1.1, and the map uses OpenStreetMap data under ODbL. [Font license](public/fonts/manrope-OFL.txt) · [Home imagery](docs/home-assets.md) · [Project imagery](docs/project-assets.md) · [Studio imagery and map](docs/studio-assets.md)
