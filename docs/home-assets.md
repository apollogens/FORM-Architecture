# Home image sources

The photographs and plan are isolated media panels from the approved Home reference in `docs/references/home.png`. Each panel is served as its own optimized WebP. The reference stays outside the deployment root. HTML and CSS render the studio identity, masthead, navigation, structure, and captions independently.

| Subject | File in `public/images/` | Dimensions | Bytes |
| --- | --- | --- | ---: |
| Courtyard House exterior | `courtyard-house-480.webp` | 480 × 211 | 29,634 |
| Courtyard House exterior | `courtyard-house-804.webp` | 804 × 353 | 110,688 |
| Civic Gallery interior | `civic-gallery-396.webp` | 396 × 188 | 13,556 |
| Civic Gallery floor plan | `civic-gallery-plan.webp` | 291 × 133 | 9,922 |

The crop boxes in the original, in pixels from the top left with exclusive right and bottom edges, are `(56, 344, 860, 697)` for the exterior, `(880, 344, 1276, 532)` for the interior, and `(934, 549, 1225, 682)` for the plan. The exterior has a downsampled source for narrow layouts. The plan's blue lines were extracted onto transparency and saved losslessly to let the page background show through.

The native crops set the maximum image detail, so wider layouts and high-density displays may show softer images. The previous generated variants depicted different fictional buildings and were superseded by these approved compositions.
