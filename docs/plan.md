# FORM implementation plan

[Specification](spec.md) defines behavior and acceptance. [Tasks](tasks.md) defines the sequence and approval gate.

## Static architecture

- Serve `public/` as the document root. Use semantic HTML5 with `index.html`, `projects/index.html`, `projects/<slug>/index.html`, `about/index.html`, and `contact/index.html` when their tasks land. Use relative links and asset paths so hosting under a subpath works without rewrites.
- Keep shared header and footer markup consistent across the HTML files. Use native CSS custom properties for shared colors, typography, spacing, and layout. Name component classes with BEM (`block`, `block__element`, `block--modifier`) and use `data-*` attributes as JavaScript hooks.
- Use Vanilla JavaScript ES modules for progressive enhancement. Render content and links as HTML. Reveal the category controls only after initialization succeeds. Filtering hides nonmatching entries without creating the catalog in JavaScript.
- Keep styles, scripts, media, and fonts in the existing `public/styles/`, `public/scripts/`, `public/images/`, and `public/fonts/` directories. Use appropriately sized, compressed photography with responsive sources where useful, explicit dimensions, and lazy loading below the fold. Use approved, licensed media and fonts. If custom fonts are selected, self-host WOFF2 with a fallback and `font-display: swap`.

## Approved art direction

Use oversized sans-serif typography, warm off-white backgrounds, deep navy text, and cobalt accents. Pair asymmetrical editorial grids with architectural photography, drawings, generous whitespace, thin rules, and restrained motion. Build the compositions with live text and individual image assets. Keep the reference screenshots out of page backgrounds. Avoid generic AI aesthetics, gradients, excessive cards, and decorative icons.

| Reference | Composition cues |
| --- | --- |
| Home | A near-full-width FORM masthead above selected work. Lead with a large photograph and pair a smaller photograph with a drawing. |
| Projects | Oversized page title, slim filter rail, a wide featured image with a cobalt information panel, and alternating image-and-text previews. |
| About | Large title and short introduction, with architectural photography balanced against practice figures and disciplines. |
| Contact | Oversized title, concise invitation, ruled contact rows, prominent email action, and a separate location panel. |
| Footer | Thin top rule, bold studio mark, and spaced columns for navigation, services, and secondary content. Reserve the right-column treatment for approved content. |

## Design foundations

- Use warm off-white `#f7f5f3`, navy `#081638`, cobalt `#233dcc`, and rule gray-blue `#737e9d`. These are flat colors refined from the supplied images. Use navy for text and cobalt for links or emphasis. The default focus outline uses the foreground color of the focused element.
- Use Manrope for English text, with `system-ui` and `sans-serif` fallbacks. Body, secondary heading, and display sizes scale with `clamp()` from 1–1.125 rem, 1.5–2.75 rem, and 2.5–7.5 rem respectively. Use weights 400, 700, and 800 for these roles. The tighter display style captures the reference hierarchy. The reference wordmark’s extra-wide proportions remain a page design decision.
- Anchor layouts to `.editorial-grid`. Start with 4 tracks, increase to 8 at 48 rem and 12 at 64 rem. Cap the grid at 100 rem with fluid inline gutters (1–3.5 rem) and column gaps (0.75–1.5 rem). Children span the whole grid by default. Page compositions assign narrower spans when needed.
- Keep motion to brief state changes (150 ms, ease-out). The shared duration is zero when reduced motion is requested.

Manrope was designed by Mikhail Sharanda. `public/fonts/manrope-latin.woff2` is the unmodified Latin variable WOFF2 (normal, weights 200–800) served by Google Fonts at revision `v23`. The SIL Open Font License 1.1 and copyright notice accompany the file in `public/fonts/manrope-OFL.txt`. The browser loads the local copy. [Manrope project description](https://github.com/google/fonts/blob/main/ofl/manrope/DESCRIPTION.en_us.html) · [Distributed WOFF2](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2) · [License source](https://github.com/google/fonts/blob/fb629caaa15ad25c051089c98f09cf6c8e30a86b/ofl/manrope/OFL.txt)

## Tooling and delivery

- Use a Node.js version supported by `package.json` (`^20.19.0`, `^22.13.0`, or `>=24`). Run `npm ci` and `npx playwright install chromium` for a fresh checkout. npm packages are development dependencies, and tooling lives outside `public/`.
- Run `npm run dev` to serve `public/` at `http://127.0.0.1:4173/`. Set `PORT` to select another port. Run `npm run lint` for ESLint or `npm test` for Playwright. `npm run verify` runs both. Playwright starts its own server on port 4174.
- The Chromium smoke tests check HTML, CSS, ES module execution, browser errors, failed local requests, and horizontal overflow at 320, 390, 768, and 1440 CSS pixels. Extend Playwright as pages land to cover navigation, filters, and no-JavaScript behavior. Review visual alignment, keyboard focus, contrast, and reduced motion manually.
- Publish only `public/` to a static host. No build, application server, or runtime install is required. Verify direct URLs, assets, and navigation from a nested deployment path before release. Hosting provider and publication require a separate decision.

## Pending decisions

| Decision | Resolve in |
| --- | --- |
| Page-specific responsive compositions | Phases 02–07 as the shared shell, pages, and footer are built |
| Project Details design and final catalog | Phase 04 |
| Final imagery and copy | Relevant page phase |
| Contact location panel and map treatment | Phase 06 |
| Footer secondary content and social destinations | Phase 07 |
| Hosting provider and publication | Phase 08 |
