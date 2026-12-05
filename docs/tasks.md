# FORM implementation checklist

Complete dependencies before starting a task. Verify each increment against its acceptance criteria, review its diff, fix in-scope issues, and rerun affected checks. Update this checklist with verified outcomes. Start Phase 01 after Phase 00 approval.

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
- [ ] **02.03 Add shared header and page shell** (after 02.01). The shell provides a skip link, landmarks, and primary navigation with visible keyboard focus. Verify narrow and wide layouts on the foundation page. Verify route targets as pages land.

## Phase 03 — Home

- [ ] **03.01 Build Home** (after 02.02 and 02.03). The FORM masthead and selected-work composition follow the Home reference. Selected media has accessible alternatives and fits the viewport samples. Verify featured and index link destinations once Phase 04 is complete.

## Phase 04 — Projects and Project Details

- [ ] **04.01 Build the Projects index** (after 02.02 and 02.03). Approve the fictional catalog and render it as a static index with a featured entry, preview metadata, and links to planned detail URLs. Every category has an entry, and the full index is readable with JavaScript disabled.
- [ ] **04.02 Build Project Details** (after 04.01 and 03.01). Approve the detail composition and implement a directly loadable page for every catalog entry. All Home and Projects links resolve, and each detail page links back to Projects.
- [ ] **04.03 Enhance the category filter** (after 04.01). Verify every selection, catalog counts, announced results, retained keyboard focus, and the full index with JavaScript disabled.

## Phase 05 — About

- [ ] **05.01 Build About** (after 02.02 and 02.03). The introduction, photography, practice figures, and disciplines follow the reference. The approach link reaches the approach content, and navigation to About resolves.

## Phase 06 — Contact

- [ ] **06.01 Build Contact** (after 02.02 and 02.03). Confirm the location panel treatment. Display the fictional contact details and verify the email and phone link targets, the email action, and navigation to Contact.

## Phase 07 — Footer

- [ ] **07.01 Add the shared footer** (after 03.01, 04.02, 05.01, and 06.01). Confirm secondary content and social destinations. Verify that every page has the reference’s studio mark, grouped content, and thin rule. Footer links resolve and columns reflow at the viewport samples.

## Phase 08 — Verification and release readiness

- [ ] **08.01 Verify site acceptance** (after 04.03 and 07.01). Run lint and Chromium coverage. Review all page types at the three viewport samples, exercise keyboard and no-JavaScript flows, and compare the five reference compositions. Record results against the specification and rerun checks after fixes.
- [ ] **08.02 Verify the static release** (after 08.01). Serve only `public/` at a nested path and verify direct routes, links, and assets. Record the publishing decision and deploy to the approved host if publication is authorized.
