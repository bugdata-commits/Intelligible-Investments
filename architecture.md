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
- **Type:** System sans-serif stack for speed and broad glyph coverage; fluid large display heading; readable body text and clear department labels.
- **Layout:** Compact dark brand header, high-contrast split hero, searchable department strip, provisional Stationery and Groceries product catalogs, editorial story, and concise visit/contact information area.
- **Signature motifs:** Framed gold ring/monogram inspired by the supplied emblem; short gold divider lines; product-department tiles with restrained line icons; warm, card-sized illustrative product artwork for explicitly marked mock listings.
- **Interaction:** Real anchor links, responsive collapsible navigation, live department filtering, direct links from the two sample department tiles, visible focus, 44px+ targets, no dead purchase action. Reduced-motion preference honored.
- **Brand voice:** Clear, practical, warm, and local. Example: “Everyday essentials, all in one place.” “Browse the departments and find what you need.”
- **Positioning:** A convenient Bulawayo shop bringing everyday essentials and household technology together. Personality: welcoming, practical, resourceful.

## Catalog layout
- Starter mock catalog: ten Stationery items and ten Groceries items, with icon-based illustration treatments rather than fabricated product photography.
- Product cards use a responsive CSS grid: four columns on wide screens, three on medium screens and two on phones.
- No brands, prices, availability, quantities or checkout are shown until confirmed by the owner; notes identify sample content and the pending replacement with client-supplied product details.

## Implementation
- React + TypeScript + Vite static web template, port 3000.
- No server, database, auth, payments, or customer data capture in this first stage.
- Storefront source in `client/src`; `client/public` for public assets.
- Keep `/manus-routes.json` aligned with the single home route.
- Brand image: `client/public/brand/intelligible-investments-logo.png`.
- Do not invent canonical/OG absolute URLs until the published domain is known.
