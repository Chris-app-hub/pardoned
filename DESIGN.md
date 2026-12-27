# PaDonde website design

Direction: a road trip across the island. Real app screens and real places do the selling. Same green, sand and pin as the app, so the site and the app feel like one product.

## Color
| Token | Value | Role |
|---|---|---|
| `--pd-deep` | #0B3D2E | Hero, business and closing sections; headings; main button on light sections |
| `--pd-green` | #1D9E75 | Brand green. Shapes, icons, large text only (too light for small text) |
| `--pd-green-text` | #137052 | Green links and small text on light backgrounds |
| `--pd-coral` | #FF6B4A | Main button on dark sections, the route line, map pins. Always with dark text |
| `--pd-sand` | #FAF6EC | Page background, text on dark sections |
| `--pd-sand-2` | #EFE7D3 | Quiet panels and borders |
| `--pd-ink` | #1A1A18 | Body text |
| `--pd-muted` | #5C5C55 | Secondary text on light backgrounds |

Light design only. No dark mode on the marketing site.

## Type
- Display: Bricolage Grotesque, 700 to 800, tight tracking. Headlines only.
- Text: DM Sans, 400 to 600. Body 17px or larger, lines up to 65 characters.
- Scale: 14, 17, 20, 28, 40, 56, 88.

## Space and shape
- 4px spacing scale. Content width 1152px. Sections 96px apart on desktop, 64px on phones.
- Radius: 14px inputs, 24px panels, full for buttons. Phone frame 44px.
- One shadow, used only under phones and photo cards.

## Signature
A dashed coral route that draws itself as you scroll and links the app demos. It is the only big scroll effect. Keep everything else calm.

## Motion
- Hero comes in once on load. Photos drift slowly. Demo videos play only while visible and have a pause button.
- `prefers-reduced-motion`: nothing moves, videos wait for a tap.

## Images
- Only real Puerto Rico places and real app screens. No stock tourists, no AI images.
- Every photo needs its author and licence in `lib/credits.json`.

## Honesty rules
- Beach numbers are "typical conditions", never "live", until a live feed exists.
- Don't say the AI answers live until it does.
- Offer numbers live only in `lib/offer.ts`.
