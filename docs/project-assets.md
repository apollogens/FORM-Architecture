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

The catalog previews retain their native reference crops. The Civic Gallery and Riverside Pavilion detail pages use reference-guided ImageGen restorations. The wall outlines, viewing angles, and framing were visually compared with the crop before use. Fine concrete texture and foliage are reconstructed. The detail stylesheet retains a narrower measure for these photographs.

| Detail asset in `public/images/` | Dimensions | Bytes |
| --- | --- | ---: |
| `civic-gallery-detail-480.webp` | 480 × 222 | 10,546 |
| `civic-gallery-detail-768.webp` | 768 × 355 | 23,422 |
| `civic-gallery-detail-1440.webp` | 1440 × 666 | 80,948 |
| `riverside-pavilion-detail-480.webp` | 480 × 274 | 8,720 |
| `riverside-pavilion-detail-768.webp` | 768 × 438 | 20,890 |
| `riverside-pavilion-detail-1440.webp` | 1440 × 821 | 80,124 |
| `timber-exchange-768.webp` | 768 × 384 | 47,432 |
| `garden-walk-768.webp` | 768 × 384 | 75,746 |

The 768 px Timber Exchange and Garden Walk files were downsampled from the existing 1200 px WebPs to cover intermediate display sizes.

## ImageGen prompts

- **Timber Exchange.** Use case: photorealistic-natural. Generate a standalone landscape architectural photograph, approximately 2:1, for a fictional urban design project named Timber Exchange. Closely follow this composition: clear muted blue sky across top, the upper edge of a contemporary light timber building rising from the lower left toward a corner at 41% from the left near the top edge; a long facade with narrow vertical blond timber fins slopes toward the right due to perspective. Three-quarter architectural exterior at eye level, paved public market courtyard and a restrained planted edge visible in the lower half. Natural cool daylight, documentary architectural photography, warm light wood, grey stone. Full bleed photograph only, no people, signs, lettering, watermark, borders or UI.
- **Garden Walk.** Use case: photorealistic-natural. Generate a standalone landscape architectural photograph, approximately 2:1, for a fictional urban design project named Garden Walk. Closely follow this composition: dark green deciduous canopy enters from upper left and fills left half at the top, cloudless dusty pale blue sky in the center, light beige monolithic garden wall rising into the upper-right edge. Below, a stone pedestrian path follows the wall through loose grasses with dappled sun. Eye-level view, architectural editorial natural photography, clean geometric garden design, quiet warm daylight. Full bleed photograph only, no people, signage, text, watermarks, borders or UI.
- **Civic Gallery restoration.** Conservatively restore this isolated editorial photograph of the Civic Gallery as a higher-resolution image. Preserve the exact framing and wide 359:166 composition, viewpoint, wall joints, the rectangular doorway and dark four-pane window, timber bench at the right edge, reflections, angled sunlight and softness of tree shadows, beige-gray tones and relative positions of all architectural edges. Improve local clarity of existing concrete texture, edges and glazing only. Documentary architectural photography. No new objects, invented detail that changes the design, extra depth, recrop, frame, text, interface or watermark.
- **Riverside Pavilion restoration.** Conservatively restore this isolated editorial photograph of the Riverside Pavilion as a higher-resolution image. Preserve the exact 291:166 composition, viewpoint, sky, metered color and lighting, angular concrete planes and existing seams. Keep the vertical corner at the same x position, both roof angles and the dark cantilevered opening at bottom right exactly as framed. Preserve the shape and softness of the tree shadow on the left facade. Improve local clarity of the existing concrete surface and edges only. No new elements, altered geometry, recrop, text, frame or watermark.
