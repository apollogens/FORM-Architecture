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

## Tooling and delivery

- Use a Node.js version supported by `package.json` (`^20.19.0`, `^22.13.0`, or `>=24`). Run `npm ci` and `npx playwright install chromium` for a fresh checkout. npm packages are development dependencies, and tooling lives outside `public/`.
- Run `npm run dev` to serve `public/` at `http://127.0.0.1:4173/`. Set `PORT` to select another port. Run `npm run lint` for ESLint or `npm test` for Playwright. `npm run verify` runs both. Playwright starts its own server on port 4174.
- The Chromium smoke tests check HTML, CSS, ES module execution, browser errors, failed local requests, and horizontal overflow at 320, 390, 768, and 1440 CSS pixels. Extend Playwright as pages land to cover navigation, filters, and no-JavaScript behavior. Review visual alignment, keyboard focus, contrast, and reduced motion manually.
- Publish only `public/` to a static host. No build, application server, or runtime install is required. Verify direct URLs, assets, and navigation from a nested deployment path before release. Hosting provider and publication require a separate decision.

## Pending decisions

| Decision | Resolve in |
| --- | --- |
| Exact fonts, font weights, and color values | Phase 02 |
| Responsive compositions and breakpoints | Phases 02–07 as the shared shell, pages, and footer are built |
| Project Details design and final catalog | Phase 04 |
| Final imagery and copy | Relevant page phase |
| Contact location panel and map treatment | Phase 06 |
| Footer secondary content and social destinations | Phase 07 |
| Hosting provider and publication | Phase 08 |
