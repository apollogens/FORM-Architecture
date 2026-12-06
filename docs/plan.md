# FORM implementation plan

[Specification](spec.md) defines behavior and acceptance. [Tasks](tasks.md) defines phase boundaries and task dependencies. Follow the [phase workflow](../AGENTS.md#phase-workflow) for approval, autonomous execution, and verification.

## Static architecture

- Serve `public/` as the document root. Use semantic HTML5 with `index.html`, `projects/index.html`, `projects/<slug>/index.html`, `about/index.html`, and `contact/index.html` when their tasks land. Use relative links and asset paths so hosting under a subpath works without rewrites.
- Keep shared header and footer markup consistent across the HTML files. Use native CSS custom properties for shared colors, typography, spacing, and layout. Name component classes with BEM (`block`, `block__element`, `block--modifier`) and use `data-*` attributes as JavaScript hooks.
- Use Vanilla JavaScript ES modules for progressive enhancement. Render content and links as HTML. Reveal the category controls only after initialization succeeds. Filtering hides nonmatching entries without creating the catalog in JavaScript.
- Keep styles, scripts, media, and fonts in the existing `public/styles/`, `public/scripts/`, `public/images/`, and `public/fonts/` directories. Use appropriately sized, compressed photography with responsive sources where useful, explicit dimensions, and lazy loading below the fold. Use approved, licensed media and fonts. If custom fonts are selected, self-host WOFF2 with a fallback and `font-display: swap`.

## Approved art direction

Use oversized sans-serif typography, warm off-white backgrounds, deep navy text, and cobalt accents. Pair asymmetrical editorial grids with architectural photography, drawings, generous whitespace, thin rules, and restrained motion. Avoid generic AI aesthetics and excessive cards.

The [reference index](references/README.md) contains the five original files, dimensions, and surface-specific acceptance criteria. These files stay under `docs/references/`, outside the `public/` deployment root. Apply the mandatory [visual fidelity protocol](../AGENTS.md) to each UI task.

## Design foundations

- Use warm off-white `#f7f5f3`, navy `#081638`, cobalt `#233dcc`, and rule gray-blue `#737e9d`. These are flat colors refined from the supplied images. Use navy for text and cobalt for links or emphasis. The default focus outline uses the foreground color of the focused element.
- Use Manrope for English text, with `system-ui` and `sans-serif` fallbacks. Body, secondary heading, and display sizes scale with `clamp()` from 1–1.125 rem, 1.5–2.75 rem, and 2.5–7.5 rem respectively. Use weights 400, 700, and 800 for these roles. The tighter display style captures the reference hierarchy. The reference wordmark’s extra-wide proportions remain a page design decision.
- Anchor layouts to `.editorial-grid`. Start with 4 tracks, increase to 8 at 48 rem and 12 at 64 rem. Cap the grid at 100 rem with fluid inline gutters (1–3.5 rem) and column gaps (0.75–1.5 rem). Children span the whole grid by default. Page compositions assign narrower spans when needed.
- Keep motion to brief state changes (150 ms, ease-out). The shared duration is zero when reduced motion is requested.

Manrope was designed by Mikhail Sharanda. `public/fonts/manrope-latin.woff2` is the unmodified Latin variable WOFF2 (normal, weights 200–800) served by Google Fonts at revision `v23`. The SIL Open Font License 1.1 and copyright notice accompany the file in `public/fonts/manrope-OFL.txt`. The browser loads the local copy. [Manrope project description](https://github.com/google/fonts/blob/main/ofl/manrope/DESCRIPTION.en_us.html) · [Distributed WOFF2](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2) · [License source](https://github.com/google/fonts/blob/fb629caaa15ad25c051089c98f09cf6c8e30a86b/ofl/manrope/OFL.txt)

## Shared layout

- Copy the semantic `.site-header`, `main#main-content`, and `.site-footer` from `public/index.html` when adding a page. Use `.editorial-grid` and the shared header and footer stylesheets. The footer's inner grid repeats the parent track count to keep the rule and columns inside the page gutters. Align the skip link to the main landmark and set `aria-current="page"` on the matching primary and footer links.
- At 48 rem and wider, place the compact studio lockup on the left and the primary links on the right. Home uses its own studio descriptor. At narrower widths, a native button discloses a single navigation list in the page flow. JavaScript sets `aria-expanded`, closes on Escape, and keeps focus reachable across the breakpoint. The default HTML displays the list when JavaScript is unavailable, the module fails, or enhancement takes longer than two seconds. The late module leaves the native links available for that page visit.
- Home, Projects, About, and Contact are reachable in every header and footer. The current top-level link uses `aria-current="page"`. The Projects link uses `aria-current="location"` on detail pages. All destinations use relative URLs for nested static deployment.
- The footer uses an editorial top rule, a large studio lockup, copyright, navigation, three approved disciplines, and the demo city and email in the divided contact column. Its desktop columns become a stacked layout with paired Navigation and Services columns at narrow widths. Social links await approved destinations. Newsletter signup remains outside the release scope.

## Home composition

- The Home header uses the reference's plain studio descriptor and aligns with the masthead and selected work. It retains the shared navigation and mobile disclosure. Manrope supplies the interface typography. Live CSS letterforms follow the reference's unusually wide masthead, with an accessible text heading independent of the shapes or font loading.
- Selected work uses a stacked layout below 48 rem and two columns in a 67:33 ratio at wider widths. The large exterior photograph leads. The gallery photograph, drawing, and caption occupy the companion column. The companion caption wraps when space is limited. Width and height attributes reserve image space, the exterior photograph has two `srcset` sources, and reduced motion suppresses the wordmark entrance.
- The featured titles link to their detail pages, and the index callout links to Projects. See [Home image provenance and encoded sizes](home-assets.md).

## Projects and Project Details

- At 64 rem and above, the Projects index places a vertical filter rail beside the catalog. The featured image occupies 62.75% of its row, alongside a solid cobalt information panel. Two asymmetrical preview pairs follow. From 48 rem the filter rail is horizontal and previews sit in one column with side-by-side images and text. At smaller widths the filters form a two-column control grid and preview text sits below each photograph.
- The index is an HTML ordered list. Each card exposes the project title as its link name and keeps the image description and metadata independently readable. The filter module reads category attributes, derives counts, reveals the reserved controls after setup, and toggles each item's `hidden` state. Native buttons retain focus and use `aria-pressed`. A status region announces changes. The full catalog is available without the module.
- Each `projects/<slug>/index.html` uses the shared `.project-detail` layout and stylesheet. The reusable structure contains a return link, a large heading, a semantic metadata list, a description, and a lead photograph. An optional drawing sits beside the photograph at wider widths and follows it on mobile, as shown on Civic Gallery. Compact sources use a narrower media measure on larger screens.
- See [Projects image provenance and encoded sizes](project-assets.md). The reference supplies the three fully visible project photographs. Generated photos fill the two partially shown positions and their detail routes.

## About and Contact

- Both pages pair a large Manrope heading with introductory copy separated by a vertical rule at 48 rem and above. At 64 rem and above, About places a full-bleed facade photograph next to the practice figures, three ruled disciplines, and the approach link. Contact aligns three contact rows and the email action next to the city map. The media and content stack below 64 rem, and the introductory copy stacks below 48 rem.
- The About link targets an in-page approach section. On Contact, the office row is an in-page link to the map. Email and telephone use native `mailto:` and `tel:` links. The city map is a local WebP rendered from OpenStreetMap data, with a credit link and a city-level link to OpenStreetMap. The page deploys without map requests, API credentials, or a runtime map library. See [studio media provenance](studio-assets.md).

## Tooling and delivery

- Use a Node.js version supported by `package.json` (`^20.19.0`, `^22.13.0`, or `>=24`). Run `npm ci` and `npx playwright install chromium webkit` for a fresh checkout. npm packages are development dependencies, and tooling lives outside `public/`. Use the same `PLAYWRIGHT_BROWSERS_PATH` for installation and testing when choosing a project-local browser cache.
- Run `npm run dev` to serve `public/` at `http://127.0.0.1:4173/`. Set `PORT` to select another port. Run `npm run lint` for ESLint or `npm test` for Playwright. `npm run verify` runs both. Playwright starts its own server on port 4174.
- Chromium and WebKit run the same Playwright suite. It checks all nine routes at 320, 768, and 1440 CSS pixels, plus keyboard focus, no-JavaScript entry points, module failures, and delayed enhancement. Each page has a unique title and description. See the [final quality audit](quality-audit.md) for visual, compatibility, and laboratory performance results.
- GitHub Pages is the prepared static deployment target. The workflow verifies changes and uploads only `public/` for an explicitly requested publication from the default branch. The candidate requires no application build or server. Direct URLs, assets, and navigation were verified under a nested deployment path. [Release notes and publishing steps](release-notes.md)

## Pending decisions

| Decision | Resolve in |
| --- | --- |
| Footer social destinations, if approved | Phase 07 |
| Pages activation, public asset distribution rights, release hostname, and publication | Repository owner approval |
