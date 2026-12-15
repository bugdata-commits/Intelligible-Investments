# Architecture and design — Intelligible Investments storefront

## Product brief
- **Subject:** Multi-category retail storefront for Intelligible Investments, Bulawayo, Zimbabwe.
- **Audience:** Local shoppers, especially mobile-first visitors browsing groceries, beauty, electronics, appliances, solar and everyday supplies.
- **Primary job:** Discover the right department and proceed to a confirmed order or enquiry channel once supplied.
- **Constraints:** Use the supplied logo. Real SKU data, pricing, contact details, map, payment and fulfillment are not yet provided; no false claims or fabricated business facts.

## Approved design direction
- **Movement:** Modern independent retailer with a confident black-and-gold identity, using a lighter shopping surface for legibility and browsing.
- **Principles:** Make the assortment obvious; keep navigation thumb-friendly; use gold as a precise brand cue rather than a wall of decoration; state unknowns plainly.
- **Palette:** Ink `#11100D`, near-black `#191711`, paper `#F7F5EF`, white `#FFFFFF`, signature gold `#D7A62E`, muted brown `#786A4A`.
- **Type:** System sans-serif stack for speed and broad glyph coverage; fluid large display heading; readable 16px+ body, clear department labels.
- **Layout:** Compact dark brand header, high-contrast split hero, searchable department strip, editorial category panels, and concise order/contact information area.
- **Signature motifs:** Framed gold ring/monogram inspired by the supplied emblem; short gold divider lines; product-department tiles with restrained line icons.
- **Interaction:** Real anchor links, responsive collapsible navigation, live department filtering, visible focus, 44px+ targets, no dead purchase action. Reduced-motion preference honored.
- **Brand voice:** Clear, practical, warm, and local. Example: “Everyday essentials, all in one place.” “Browse the departments and find what you need.”
- **Positioning:** A convenient Bulawayo shop bringing everyday essentials and household technology together. Personality: welcoming, practical, resourceful.

## Implementation
- React + TypeScript + Vite static web template, port 3000.
- No server, database, auth, payments, or customer data capture in this first stage.
- Supplied frontend is a single-page React application. Build semantic storefront content, site metadata and interactions in `client/src`; use `client/public` for public assets.
- Keep `/manus-routes.json` aligned with the single home route before starting the dev server.
- Brand image: `client/public/brand/intelligible-investments-logo.png`.
- Do not invent canonical/OG absolute URLs until the published domain is known.
