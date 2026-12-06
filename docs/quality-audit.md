# Phase 07 final quality audit

The audit reviewed all nine routes and their shared shell. Desktop Chromium and WebKit renders were compared with Home, Projects, About, and Contact at 1332 × 750 and with the footer at 1732 × 577. Responsive checks covered 320, 390, 767, 768, 1024, 1332, 1440, and 1732 CSS pixels in both engines. Mobile image inspection included DPR 2.

## Findings and corrections

| Priority | Finding | Correction and verification |
| --- | --- | --- |
| High | In the Projects index, each full-card link wrapped visible metadata that was absent from its accessible name. Axe flagged all five cards in both engines. | The title is the native link and the card remains an extended pointer target. Metadata and image descriptions remain independently readable. The full-card keyboard focus outline is visible. The final axe checks reported no violations in the selected ruleset. |
| Medium | A slow filter module moved the first card by 104 CSS pixels at 390 px and changed both its offset and width at 1332 px. | The hidden rail reserves layout space while scripts are available. With JavaScript disabled the catalog uses the space. With a held module request, measured catalog CLS changed from 0.085 to 0 at 390 px and from 0.100 to 0 at 1332 px. Tests in both engines assert unchanged card bounds. |
| Medium | A stalled mobile menu module could hide the primary links for the duration of a request. A streamed response could start enhancement before the header markup arrived. | Navigation waits for the document to parse and restores native links after an error or the two-second fallback. Late completion keeps the fallback available. A clock-controlled test exercises the stalled request. The redundant module entry point was removed. |
| Medium | WebKit on macOS uses Option-Tab for full focus traversal. Its native pointer behavior could leave focus away from the activated category. | Tests use each engine's actual traversal shortcut with the same focus assertions. Category buttons explicitly retain focus after activation. [Apple keyboard shortcuts](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac) |
| Medium | Civic Gallery and Riverside Pavilion enlarged 359 px and 291 px crops on their detail pages. Timber Exchange and Garden Walk selected 1200 px copies for mobile previews. | The two detail photos now use reference-guided restorations up to 1440 px, with smaller variants. The generated Urban Design photos have 768 px variants for intermediate displays. The approved catalog crops remain in place. [Project image provenance](project-assets.md) |
| Low | The shared footer's rule started at x=122 px rather than near x=58 in the 1732 px reference. | Its maximum width now places the rule at x=56 while preserving the original mobile grid and the approved demo content. |
| Low | All nine pages lacked a description. The phone number could break between digit groups. | Each page now has a unique description, alongside its unique title and main heading. The visible French number uses nonbreaking spaces and retains its exact `tel:` target. |

## Browser, accessibility, and deployment checks

- A clean `npm ci` installed the locked development dependencies. `npm ls --omit=dev` reports an empty runtime tree. The complete `npm run verify` suite passed with 25 Chromium and 25 WebKit tests. Browser builds were Chromium 159.0.8154.6 and WebKit 27.2 on macOS arm64.
- A clean copy of `public/` served from a nested directory with Python's static server. Both engines resolved all nine directory routes and explicit `index.html` routes with and without JavaScript. Checked relative targets, menu operation, filter counts, image decoding, fragment navigation, current-page state, and native Contact actions. Contact URLs were inspected without sending mail or dialing.
- Axe ran the WCAG A and AA rules through 2.2 at 320 and 1332 px on all nine routes in each engine. Also checked keyboard traversal, focus visibility and recovery, reduced motion, and the static map label and credit. HTML validation passed with an exception for the explicit Projects list role, which preserves list semantics in Safari when CSS removes markers.
- Reviewed the local Manrope SIL OFL notice, photography sources, and map provenance and attribution. Contact still uses the approved fictional Paris studio details. No map service or third-party asset requests occur on page load. [Studio asset provenance](studio-assets.md) · [OpenStreetMap copyright and licence](https://www.openstreetmap.org/copyright)

## Laboratory performance

Chromium DevTools Protocol, three cold navigations per route before and after the audit, with cache disabled and a 390 × 844 viewport at DPR 2. Emulation used 150 ms latency, 1.6 Mbit/s download, 0.75 Mbit/s upload, and 4× CPU slowdown. The server and browser ran locally. Each table entry is a median. Transfer is the navigation and local resources recorded through network idle.

| Route | FCP before → after, ms | LCP before → after, ms | Transfer before → after, KiB |
| --- | ---: | ---: | ---: |
| Home | 600 → 576 | 804 → 820 | 177.2 → 177.6 |
| Projects | 600 → 636 | 1344 → 1356 | 475.1 → 262.4 |
| Courtyard House | 656 → 700 | 1136 → 1152 | 157.6 → 158.5 |
| Civic Gallery | 652 → 692 | 652 → 712 | 71.4 → 83.9 |
| Riverside Pavilion | 628 → 696 | 628 → 708 | 57.3 → 71.1 |
| Timber Exchange | 664 → 680 | 1216 → 832 | 172.2 → 96.9 |
| Garden Walk | 668 → 680 | 1668 → 968 | 261.1 → 124.5 |
| About | 644 → 644 | 820 → 824 | 98.0 → 98.3 |
| Contact | 652 → 640 | 1132 → 1124 | 155.2 → 155.6 |

Initial-load CLS was 0 on all nine routes in the throttled runs. The separate held-filter probe reproduced and verified the shift fix. The scripted mobile menu and filter interactions recorded maximum Event Timing durations of 48–56 ms per final run. Individual navigation timings varied, including isolated multi-second runs on local hardware. These are laboratory observations. Field INP, LCP, and CLS are pending a live origin with real visitors. [Laboratory and field measurement guidance](https://web.dev/articles/lab-and-field-data-differences)

## Remaining limitations

| Severity | Limitation |
| --- | --- |
| Low | The original raster crops still cap high-density detail in Home, About, and the tightly framed catalog previews. The Civic Gallery plan retains its original fine-line resolution. The restored detail photos have small differences in concrete texture and foliage. |
| Low | The reference's exact raster lettering and surface texture differ slightly from live Manrope, CSS line work, and the approved flat colors. No separate reference exists for project details or mobile. |
| Low | With scripting enabled and the filter module unavailable, reserved filter space remains blank so the catalog does not jump. The full catalog and all links are still available. |
| Informational | The Contact map is static with an external city map link, and the pin marks Place des Vosges. The footer has the approved demo location and email. Social URLs and newsletter signup remain outside the approved implementation. |
| Informational | WebKit coverage used the Playwright macOS engine and emulated viewport sizes. Physical iOS Safari and field performance data remain unmeasured. Canonical URLs and a sitemap require the release hostname. |
