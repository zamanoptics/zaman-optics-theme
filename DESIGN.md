# Zaman Optics design: Clear Sight

## Brand overview
Zaman Optics is an optician in Gujar Khan, Pakistan, selling sunglasses, prescription eyeglasses, clip-ons, kids frames and contact lenses online in PKR. Buyers are everyday Pakistani shoppers choosing from 400+ similar frames, often with a prescription in hand. The store should feel like a calm, trustworthy optician with the polish of a design gallery.

## Design thesis
The calm of a good optician, the polish of a gallery: serif headlines, quiet grey text, one teal accent that only marks actions and prices, and frames on pale tiles that match their photo backdrop.

References: the owner's premierhomesinspain.com (serif display, one accent, darken-on-hover buttons, overlapping search panel), Bose (pale product tiles, 24 px gutters), SSENSE (brand line above product name).

## Colors
| Name | Value | Token | Role |
| --- | --- | --- | --- |
| Teal | #0F766E | --cs-teal | The only accent: buttons, prices, active nav, focus ring, links in prose |
| Ink | #14201F | --cs-ink | Headings, button hover, footer background, badges |
| Slate | #4A5553 | --cs-body | Body text |
| Meta | #5F6B69 | --cs-meta | Labels, brand line, counts |
| Tile | #F3F2EF | --cs-tile | Product photo backing, search field, chips (matches product photo backdrop) |
| Rule | #E2E6E5 | --cs-rule | Dividers, card borders |
| Field | #D3D9D8 | --cs-field | Input borders, disabled buttons |
| White | #FFFFFF | --cs-white | Canvas |
| Teal light | #5FD3C6 | --cs-teal-light | Accent on ink only (footer hover, hero pill dots, logo on dark) |
| Sale | #B42318 | --cs-sale | Sale price and sale badge only |

Theme colour schemes mirror this: scheme-1 white/ink/teal button, scheme-2 tile, scheme-3 and 4 ink, scheme-5 teal.

## Typography
| Role | Font | Weight | Size / line | Tracking | Fallback |
| --- | --- | --- | --- | --- | --- |
| Display (h1-h3, hero, logo) | Fraunces (theme setting type_header_font = fraunces_n4) | 400 | hero clamp(48-92px)/0.98, H2 clamp(32-44px)/1.05 | -0.035em (hero -0.04em) | Georgia, serif |
| Body, nav, buttons, cards | Instrument Sans (type_body_font = instrument_sans_n4) | 400/500/600 | body 16/1.55, card title 15/1.4, price 16 semibold | 0 | Arial, sans-serif |
| Labels / brand line | Instrument Sans | 600 | 12-13px caps | +0.08em | |

Never override --font-heading-family or --font-body-family in CSS: they come from theme settings. Headings are weight 400; emphasis comes from size, not bold.

## Spacing and composition
- Page max width 1440 px with 40 px side gutters (20 px on phones); content 1360 px.
- Product grid: 4 columns desktop, 3 tablet, 2 phone. Gap 24 px across, 40 px between rows (12 / 28 on phones). Collection pages: 3 columns beside the filter rail.
- Sections 96 px apart (64 px on phones).
- Radius 8 px on tiles, buttons, inputs; 10 px on the finder panel; 999 px on hero pills only.
- No resting shadows. Only the hero finder panel carries a soft shadow.

## Components
- Primary button: teal fill, white text, 8 px radius, 48 px high, 15 px/500. Hover: ink fill. Never underlined.
- Outline button: teal border and text; hover fills teal.
- Product card (snippets/shade-card.liquid): 4:3 photo on tile, 1.04x zoom on hover; one badge top-left (Sold out > Sale > Best seller > New); meta row with BRAND (from "Brand: X" tag, else vendor) left and shape · material right; name (brand prefix and model number stripped, 2-line clamp) turns teal on hover; price teal 600, sale price red with struck compare-at; "Price on request" at 0.
- Collection card: 4:5 tile, Fraunces 24 title that turns teal on hover.
- Header: ink announcement bar; 76 px white bar with wordmark, menu links (slate, hover/active teal), tile search field, icon buttons with tile hover.
- Wordmark (snippets/zaman-logo.liquid): two teal lens rings joined by a bridge, "Zaman" in Fraunces, "OPTICS" in spaced caps.
- Hero (sections/shade-hero.liquid): full-bleed photo with ink gradient, centred Fraunces headline, up to 4 trust pills, and a white frame-finder panel (category, shape, lens colour, Show frames) overlapping the photo's lower edge.
- Footer: ink background, white wordmark, caps column titles, links that turn light teal on hover.
- Inputs: 48 px, 8 px radius, #D3D9D8 border, teal border on hover and focus.

## Dos and don'ts
- Do keep teal for actions and prices only; never as a section background except scheme-5.
- Do show the brand line on every product card.
- Do use the store's own product photos; let their pale backdrop meet the tile colour.
- Don't underline links on hover anywhere; hover is a colour change (and a 1.04x photo zoom on cards).
- Don't add brand names to marketing copy, or designer brand tags to frames the shop is not authorised to sell as genuine.
- Don't bold headings or swap single words into italics or accent colours.
- Don't reintroduce system-font stacks over the theme font settings.

## Motion philosophy
Quiet and quick: colour changes at 200 ms ease-out, photo zoom at 500 ms with an ease-out curve, nothing that moves on its own. All zoom is disabled under prefers-reduced-motion.
