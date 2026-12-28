# PaDonde website design

Direction: the site looks like the app. Light sand background, white cards, the app's green for actions, black for whatever is selected. Real app screens and real places do the selling.

## Color
| Token | Value | Role |
|---|---|---|
| `--pd-sand` | #F7F4EF | Page background, same as the app |
| `--pd-sand-2` | #EFEAE1 | Quiet panels |
| `--pd-line` | #E5DFD3 | Thin borders |
| `--pd-ink` | #1A1A18 | Text, selected plan or option, phone frames |
| `--pd-muted` | #5C5C57 | Secondary text |
| `--pd-green` | #1D9E75 | Brand green: logo, icons, route line, focus ring |
| `--pd-button` | #15805D | Buttons and green panels. A bit darker than the brand green so white text is easy to read |
| `--pd-green-text` | #0F6B4D | Green text on light backgrounds |
| `--pd-mint` | #E1F5EE | Tags, soft highlights |
| `--pd-sun` | #F2B544 | Stars and small sparks only |
| `--pd-error` | #B3302F | Form errors |

No orange. No dark green sections. Light design only.

## Type
- Display: Bricolage Grotesque, 700 to 800, tight tracking. Headlines only.
- Text: DM Sans, 400 to 600. Body 17px or larger, lines up to 65 characters.
- Scale: 14, 17, 20, 28, 40, 56, 88.

## Space and shape
- 4px spacing scale. Content width 1152px. Sections 96px apart on desktop, 64px on phones.
- Radius: 14px inputs, 24px panels, full for buttons. Phone frame 44px.
- One shadow, used only under phones and photo cards.

## Signature
The opening scene. The headline sits over a phone lying back. As you scroll, the phone stands up, the photos fly out and two more phones fan out: Ask, Plan, Discover. Then the signup form. One number (`--p`) drives all of it.

## Message
Three moments: a canceled reservation (text box), a town you don't know (guide), and finding a new spot (creator videos). Each starts with what the person would say.

## Motion
- All scroll effects live in `lib/motion.ts`. Loops inside phones live in `globals.css`.
- Anything that loops has a pause button and stops off screen.
- `prefers-reduced-motion`: no pinned scene, nothing moves until they tap play.

## Images
- Only real Puerto Rico places and real app screens. No stock tourists, no AI images.
- Phones use `Device.tsx`: metal edge, side buttons, camera cutout, status bar. No brand logos on them.
- The restaurants and tours row shows only places with a real photo of their own.
- Every photo needs its author and licence in `lib/credits.json`.

## Honesty rules
- Beach numbers are "typical conditions", never "live", until a live feed exists.
- Don't say the AI answers live until it does.
- Screens for features that don't exist yet carry a preview tag. Sample creators and ratings never name a real person or business.
- Offer numbers live only in `lib/offer.ts`.
