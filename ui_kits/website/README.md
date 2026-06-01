# LCBC Website UI Kit

Modular React components recreating the Lake Chelan Boat Co. marketing + booking site (desktop), drawn from the Figma file. Load `index.html` for the assembled homepage; pull individual components as needed.

## Components
- `Header.jsx` — top nav, blue or white variant
- `Hero.jsx` — full-bleed photo + violet→cyan gradient + display headline
- `BookingBar.jsx` — floating "BOOK NOW" + dropdowns + Find Tickets, sits over hero
- `FleetCard.jsx` — boat profile card (Lady of the Lake / Lady Express / Lady Liberty)
- `ActivityCard.jsx` — Stehekin activity package card
- `TicketRow.jsx` — wide row used on Find Tickets pages
- `SectionHeader.jsx` — eyebrow + title for sections (`OUR FLEET`, `ACTIVITY PACKAGES`)
- `Footer.jsx` — dark teal footer

## Usage
Open `index.html`. All components are loaded as `<script type="text/babel" src=…>` and exposed on `window.*`.
