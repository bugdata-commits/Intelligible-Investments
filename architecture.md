# Architecture and design — Intelligible Investments storefront

## Product brief
- **Subject:** Multi-category retail storefront for Intelligible Investments, Bulawayo, Zimbabwe.
- **Audience:** Local shoppers, especially mobile-first visitors browsing groceries, beauty, electronics, appliances, solar and everyday supplies.
- **Primary job:** Discover the right department and proceed to a confirmed order or enquiry channel once supplied.
- **Constraints:** Use the supplied logo. Real SKU data, pricing, contact details, map, payment and fulfillment are not yet provided; no false claims or fabricated business facts.

## Approved design direction
- **Movement:** Modern independent retailer with a confident black-and-gold identity, using a lighter shopping surface for legibility and browsing.
- **Principles:** Make the assortment obvious; keep navigation thumb-friendly; use gold as a precise brand cue; state unknowns plainly.
- **Palette:** Ink `#11100D`, near-black `#191711`, paper `#F7F5EF`, white `#FFFFFF`, signature gold `#D7A62E`, muted brown `#786A4A`.
- **Type:** System sans-serif stack for speed and broad glyph coverage; fluid display heading; readable body text and clear department labels.
- **Layout:** Compact brand header, split hero, searchable department overview, six sample product sections, editorial story and concise visit/contact information.
- **Signature motifs:** Framed gold monogram inspired by the supplied emblem; short gold divider lines; restrained department icons; warm-toned product mock-up tiles.
- **Interaction:** Responsive navigation, working department search and direct links to each department's ten sample items; visible focus, 44px+ targets and no fake purchase actions. Reduced-motion preference honored.
- **Brand voice:** Clear, practical, warm and local. Examples: “Everyday essentials, all in one place.” “Browse the departments and find what you need.”
- **Positioning:** A convenient Bulawayo shop bringing everyday essentials and household technology together. Personality: welcoming, practical, resourceful.

## Catalog layout
The six departments retain 90 provisional sample listings in total: ten each for Groceries, Premium cosmetics, Solar: DC & AC and Stationery; twenty for Gadgets including grooming; and thirty for Home appliances including televisions and freezers. The cards use icon-based illustration treatments rather than implying client-supplied photography. Product grids show four columns on wide screens, three on medium screens and two on phones; the department overview remains multi-column at narrow widths. No brands, prices, availability, quantities or checkout are shown until confirmed. Replace the illustration treatments with owner-supplied product-sheet images when available.

## Implementation
- React + TypeScript + Vite static web template, port 3000.
- No server, database, auth, payments or customer data capture in this stage.
- Storefront source in `client/src`; public assets in `client/public`.
- Keep `/manus-routes.json` aligned with the single home route.
- Brand image: `client/public/brand/intelligible-investments-logo.png`.
- Do not invent canonical/OG absolute URLs until the published domain is known.
