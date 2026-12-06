# Projects image sources

The first three catalog photographs were cropped from the isolated media panels in the approved `docs/references/projects.png` and encoded as WebP. The reference stays outside `public/`. Project labels, titles, arrows, color panels, and navigation are live HTML and CSS.

| Asset in `public/images/` | Dimensions | Bytes | Source |
| --- | --- | ---: | --- |
| `courtyard-house-feature.webp` | 655 × 249 | 66,218 | Reference crop (250, 252, 905, 501) |
| `civic-gallery-preview.webp` | 359 × 166 | 11,874 | Reference crop (250, 519, 609, 685) |
| `riverside-pavilion.webp` | 291 × 166 | 7,952 | Reference crop (823, 519, 1114, 685) |
| `timber-exchange-480.webp` | 480 × 240 | 25,522 | Built-in ImageGen, WebP preview |
| `timber-exchange-1200.webp` | 1200 × 600 | 125,438 | Built-in ImageGen, WebP detail |
| `garden-walk-480.webp` | 480 × 240 | 37,294 | Built-in ImageGen, WebP preview |
| `garden-walk-1200.webp` | 1200 × 600 | 216,582 | Built-in ImageGen, WebP detail |

Crop coordinates use exclusive right and bottom edges. The generated images depict two fictional Urban Design projects for which the reference shows only the top of the pictures. They were cropped to 2:1, resized, and encoded locally. Courtyard House details reuse the larger exterior from Home, and Civic Gallery details reuse the Home plan. [Home image sources](home-assets.md)

Native crop resolution limits detail at larger sizes, especially for Civic Gallery and Riverside Pavilion. The detail stylesheet limits the width of those photos.

## ImageGen prompts

- **Timber Exchange.** Use case: photorealistic-natural. Generate a standalone landscape architectural photograph, approximately 2:1, for a fictional urban design project named Timber Exchange. Closely follow this composition: clear muted blue sky across top, the upper edge of a contemporary light timber building rising from the lower left toward a corner at 41% from the left near the top edge; a long facade with narrow vertical blond timber fins slopes toward the right due to perspective. Three-quarter architectural exterior at eye level, paved public market courtyard and a restrained planted edge visible in the lower half. Natural cool daylight, documentary architectural photography, warm light wood, grey stone. Full bleed photograph only, no people, signs, lettering, watermark, borders or UI.
- **Garden Walk.** Use case: photorealistic-natural. Generate a standalone landscape architectural photograph, approximately 2:1, for a fictional urban design project named Garden Walk. Closely follow this composition: dark green deciduous canopy enters from upper left and fills left half at the top, cloudless dusty pale blue sky in the center, light beige monolithic garden wall rising into the upper-right edge. Below, a stone pedestrian path follows the wall through loose grasses with dappled sun. Eye-level view, architectural editorial natural photography, clean geometric garden design, quiet warm daylight. Full bleed photograph only, no people, signage, text, watermarks, borders or UI.
