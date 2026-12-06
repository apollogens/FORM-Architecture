# FORM implementation checklist

Start each phase after approval of its scope and completion of its dependencies. Execute its tasks together using the [phase workflow](../AGENTS.md#phase-workflow). Task checkboxes record verified work. Review the full diff and run full verification before reporting phase completion.

## Phase 00 — Specification

- [x] **00.00 Directory initialization.** Commit `64b41cb` records `docs/`, `tests/`, and `public/{styles,scripts,images,fonts}/`.
- [x] **00.01 Draft specification** (after 00.00). The specification, implementation plan, and dependency checklist describe the same scope and record pending decisions. The five references are approved as visual direction.
- [x] **00.02 Approve Phase 00** (after 00.01). The project owner approved the three documents and the visual direction before work on 01.01 began.

## Phase 01 — Foundation

- [x] **01.01 Initialize the static foundation** (after 00.02). The npm manifest and lockfile contain development tooling only. `npm run dev` serves a semantic HTML entry point with base CSS and an ES module. ESLint flat config and Playwright run via `npm run verify`. Generated tooling files are ignored.
  - Verified with a clean `npm ci`, the local server, and four passing Chromium smoke tests at 320, 390, 768, and 1440 CSS pixels. HTML, CSS, and the ES module loaded without browser errors, failed local requests, or horizontal overflow. An isolated copy of `public/` also loaded at a nested path on a separate static server with and without JavaScript.

## Phase 02 — Design foundations and shared navigation

- [x] **02.01 Establish visual tokens** (after 01.01). [Design foundations](plan.md#design-foundations) records the palette, locally hosted Manrope, license, typography, and grid rules.
  - Verified with `npm run verify` and a temporary Chromium specimen at 320, 390, 768, and 1440 CSS pixels. Typography fit without clipping, the grid resolved to 4, 4, 8, and 12 tracks, and the font loaded locally without failed requests. Keyboard focus was visible, reduced motion disabled the transition, and text contrast measured 16.33:1 for navy on off-white and 7.40:1 for the cobalt and off-white pairing.
- [x] **02.02 Integrate visual references** (after 02.01). The [reference index](references/README.md) maps all five original PNGs to their surfaces and dimensions. Verify readability, byte preservation, and exclusion from `public/`. Apply the [visual fidelity protocol](../AGENTS.md) to subsequent UI work.
- [x] **02.03 Add shared header and page shell** (after 02.01, previously numbered 02.02). The foundation page has a banner, skip link, and primary navigation with visible keyboard focus and a current-page indicator. [Pending navigation destinations](plan.md#shared-layout) will be linked as their pages land.
  - Inspected Chromium renders at 320, 390, 768, and 1440 CSS pixels. Verified grid alignment, keyboard focus, both Home links from a nested static deployment, and six passing tests via `npm run verify`.

## Phase 03 — Shared layout

- [x] **03.01 Refine the desktop header** (after 02.02 and 02.03). Studio identity and primary navigation align to the shared grid. Home is the current page, and pending destinations stay out of the tab order.
- [x] **03.02 Enhance mobile navigation** (after 03.01). Verified button activation, Escape, focus recovery across the breakpoint, and visible navigation without JavaScript.
- [x] **03.03 Add the shared footer and layout conventions** (after 03.01). The footer aligns the studio identity, navigation, services, contact, and copyright to the shared grid. The [layout conventions](plan.md#shared-layout) define how future pages adopt the shell.

Phase verification passed with ESLint and nine Chromium tests via `npm run verify`. Inspected the header and footer against the originals at 1332 × 750 and 1732 × 577 respectively, and checked responsive renders at 320, 390, 768, and 1440 CSS pixels. Verified local fonts, relative links under a nested static path, reduced motion, and the absence of overflow or failed local requests. The shell uses the shared lockup on Home, retains wider grid gutters at 1732 px, and shows the demo email in the footer. Social destinations remain pending and newsletter signup is outside scope.

## Phase 04 — Home

- [x] **04.00 Build Home** (after 03.02 and 03.03). The FORM masthead uses live CSS letterforms and an accessible heading. The Home header and selected work align to the reference. The photographs and plan load as separate local WebP assets with descriptive alternatives. Connect the featured entries and index callout in the Projects phase.

- **Visual review:** Compared the Chromium render and original at 1332 × 750. The masthead measured 1220 × 212 CSS pixels, and the media columns measured 804 and 396 pixels with a 20 pixel gap. The site uses flat, approved colors and renders text in Manrope. Small differences remain in letter contours, caption metrics, and the plan's fine lines. The reference export mark is outside the site composition. See [asset provenance and resolution limits](home-assets.md).
- **Responsive review:** Inspected renders at 320, 390, 768, 1024, 1332, and 1440 CSS pixels. Home stacks its two projects below 48 rem and aligns their captions in the wider two-column layout. At tablet widths the index callout can wrap within the companion caption. The 390 × 844 Chromium capture includes the full page.
- **Verification:** ESLint and all 12 Chromium tests passed via `npm run verify`. Checked keyboard focus, no-JavaScript and failed-module navigation, reduced motion, forced colors, and relative links and assets under a nested static URL. All images decoded, the larger exterior was selected at a pixel ratio of 2 on mobile, and there were no unexpected local request failures, horizontal overflow, or initial layout shifts at the eight sampled widths from 320 to 1732 CSS pixels. Desktop text contrasts measured 16.33:1 for navy and 7.40:1 for cobalt on off-white.

## Phase 05 — Projects and Project Details

- [x] **05.01 Build the Projects index** (after 04.00). The static catalog has a featured entry, four previews, and a link to each detail page. Each category has published work, and the index stays readable without JavaScript.
- [x] **05.02 Build Project Details** (after 05.01 and 04.00). Five direct detail routes share a layout derived from the approved editorial design. Home's two project links and index callout resolve, and each detail page links back to Projects.
- [x] **05.03 Enhance the category filter** (after 05.01). Verified counts of 05, 02, 01, and 02 for All Projects, Architecture, Interiors, and Urban Design. Each selection retains keyboard focus, preserves the order of matching entries, and announces the result count.

- **Visual review:** Compared the index at 1332 × 750 with the original. The featured row begins at approximately (249, 251), spans 1044 CSS pixels, and uses the sampled cobalt as a flat color. Remaining differences include Manrope letter shapes and label metrics, flat surfaces, the two newly composed photographs in the lower row, and counts from the published catalog. Inspected stacked mobile and horizontal tablet versions. See [image provenance and resolution limits](project-assets.md).
- **Verification:** ESLint and all 16 Chromium tests passed via `npm run verify`. Checked seven routes from a nested static URL across 320, 390, 767, 768, 1024, 1332, and 1440 CSS pixels. Verified relative links, visible focus, forced colors, reduced motion, image decoding, and the complete catalog and detail navigation with JavaScript disabled or the filter module unavailable. Off-white text on the featured cobalt measured 10.12:1 contrast.

## Phase 06 — About and Contact

- [x] **06.01 Build About** (after 03.02 and 03.03). The introduction, facade photograph, three fictional practice figures, and ruled disciplines follow the reference. The approach action reaches the approach section.
- [x] **06.02 Build Contact** (after 03.02 and 03.03). The page presents the demo email, phone, city, and a credited local map. Email and phone targets were inspected without sending or dialing. The office row jumps to the map.
- [x] **06.03 Activate remaining navigation** (after 06.01 and 06.02). All nine pages link to the four top-level pages in their header and footer. The active states distinguish top-level routes from project details. The footer uses the same demo city and email throughout.

- **Visual review:** Compared both pages with the originals at 1332 × 750. About retains the full-bleed photograph and the three-part figures row. Contact retains the ruled contact block and separate rounded map panel. Differences include letter contours, a flat background, the approved fictional contact values, and the independently rendered street map with the public landmark. Smaller layouts stack the media and content. See [studio media provenance](studio-assets.md).
- **Verification:** ESLint and all 19 Chromium tests passed via `npm run verify`. Checked all nine routes under a nested static URL at 320, 390, 767, 768, 1024, 1332, and 1440 CSS pixels. Verified local assets, visible keyboard focus, active navigation, native fragment links, forced colors, reduced motion, and direct access without JavaScript. Contact made no automatic requests to external map services.

## Phase 07 — Final quality audit

- [x] **07.01 Audit and verify the site** (after 05.02 and 06.03). Compared all five references, reviewed all nine routes, corrected confirmed defects, and checked a clean install and nested static deployment. The [final quality audit](quality-audit.md) records browser and accessibility results, measured performance, asset changes, and remaining limitations.

## Phase 08 — Portfolio release candidate

- [x] **08.01 Prepare the portfolio repository** (after 07.01). Set the candidate version to 1.0.0. Added the [portfolio README](../README.md), three browser captures, and [release notes and suggested repository metadata](release-notes.md). Removed unused directory placeholders and generated review materials. Preserved the five approved references, tests, audit findings, and license and provenance records.
- [x] **08.02 Verify the static release candidate** (after 08.01). A clean `npm ci` and `npm run verify` passed with 25 Chromium and 25 WebKit tests. Checked the 41 production files, documentation links, and the nine directory and explicit HTML routes under a repository subpath with and without JavaScript. Validated the GitHub Actions workflow locally. It uploads only `public/` after verification on a manual publication run from the default branch.
- [x] **08.03 Refine the portfolio presentation** (after 08.02). The README pairs a cover and six browser captures with engineering decisions, audit evidence, and a contribution and AI disclosure. Recorded a 26-second browser walkthrough and prepared a GitHub social preview. The [release notes](release-notes.md#portfolio-media) document capture settings. Portfolio media stays outside `public/`.

- [x] **08.04 Publish and verify the release** (after approval). The GitHub Actions run passed 25 Chromium and 25 WebKit tests and deployed `public/`. Verified all 41 public files and nine live routes, including navigation, filtering, project details, and contact targets. [Live site](https://apollogens.github.io/FORM-Architecture/) · [Deployment run](https://github.com/apollogens/FORM-Architecture/actions/runs/47668229716)
