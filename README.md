# Lake Chelan Boat Co. — Design System

**Brand:** Lake Chelan Boat Co. (LCBC) — _Estd 1889_
**Project:** Captures the visual language and components needed to build LCBC interfaces and marketing surfaces.

## What is Lake Chelan Boat Co.?

Lake Chelan Boat Co. is a passenger ferry and private charter service operating on Lake Chelan in Washington's North Cascades. The fleet runs year-round service from the town of Chelan up the 55-mile lake to:

- **Stehekin** — the remote village at the lake's northern tip (no road access)
- **Holden Village** — a retreat / community
- **Trail-head drop-offs** for North Cascades hikers

Three boats make up the working fleet:

| Boat | Color identity | Profile |
|---|---|---|
| **Lady of the Lake** | Dark teal `#0A2926` | Year-round, 110 pax, 2.5 hr one-way |
| **Lady Express** | Brand blue `#175CD3` | Year-round, fast (28 mph), 110 pax |
| **Lady Liberty** (formerly **Lady Cat**) | Provisional `#3F82A6` | Seasonal May–Sept, 45 mph catamaran |

Add-ons surface the **tourism + service** half of the business:
- Combo ticket packages (multi-boat / multi-day)
- Activity packages (Rainbow Falls Tour, Stehekin Pastry Co., Discovery Bike Rentals, Fly Fishing, Glimpse of Stehekin Tour, Heart of the Cascades)
- Private charters for events, groups, businesses

The product is a **booking-first marketing site** — homepage with a sticky "Book Now" + ticket-search panel, fleet pages, activity package pages, ticket type listings, and a mobile slider variant.

## Sources

- **Figma — `LCBC Lite.fig`** — mounted virtual filesystem. 1 page, 13 frames covering homepage (desktop + mobile + sliders), find-tickets pages (day-trip / one-way / open / mobile), activity package detail, and a homepage popup. The file is built on top of the **Untitled UI** kit, so a number of templated indigo/violet purple values (`#7F56D9`, `#6A11CB`→`#2575FC` gradient) leak through — those are NOT real LCBC brand and have been swapped for blue / yellow / orange in this system.
- **`uploads/logo (2).png`** — black-on-white master logo: classic side-profile boat illustration + "LAKE CHELAN BOAT CO." block text + "ESTD 1889" badge.

> **Caveat:** the `.jsx` files in the Figma VFS are pseudocode — accurate for layout, color, type, spacing, but not runnable.

---

## CONTENT FUNDAMENTALS

**Voice:** confident, plain, friendly, a little weather-worn. Reads like a boat captain who has done this run for thirty years explaining things to a first-time visitor — direct, helpful, unshowy. Tourism without the exclamation points.

**Casing:**
- **DISPLAY HEADLINES → ALL CAPS** in the heavy display face. Always. `STEHEKIN ACTIVITY & ADVENTURE PACKAGES`, `OUR FLEET`, `COMBO TICKET PACKAGES`, `ADVENTURE AWAITS`, `BOOK NOW`.
- **Section eyebrows → ALL CAPS, tracked** (`EXPERIENCE THE NORTH CASCADES`, `VOTED #1 "THINGS TO DO" IN CHELAN`).
- **Body → sentence case**, no marketing-speak.
- **Boat names → Title Case in body** (`Lady Express`, `Lady of the Lake`), but **ALL CAPS / italic display** in hero treatment (`LADY EXPRESS`, `LADY of the LAKE`).

**Pronouns:** "we" + "you". `Take a day trip to Stehekin with us…`, `You'll be met at the boat landing dock`, `we're Trip Advisors' 2023 Travelers' Choice`. Never "the company" or "passengers".

**Tone examples (real copy from the Figma):**
- _"Take a day trip to Stehekin with us and experience the North Cascades in all it's wild beauty and see why we're Trip Advisors' 2023 Travelers Choice."_
- _"Take this tour during your layover in Stehekin! Your guide will take you up the Stehekin Road and give you a narration of all the sights along the way."_
- _"You'll be met at the boat landing dock in Stehekin by your Rainbow Falls Tour Guide. … You will get the full tour and you cannot miss your boat trip back to Chelan."_

**Numbers + facts get formatted plainly, in labeled lines:**
```
Cruise Speed:    28 mph
Trip time:       2.5 hr / one-way
Capacity:        110 Passengers
Operates:        Year Round
```
**Price tags** are brutally short: `$92`, `$25 one-way`, `$30 Adult / $15 Child / $20 Senior`.

**Emoji:** none. Star ratings use a real star icon, not ⭐. Awards reference TripAdvisor explicitly with their badge image.

**Vibe:** _classic maritime working-boat_ — think the side of a tackle shop, hand-painted ferry signage, a TripAdvisor "Travelers' Choice" badge in the window — re-skinned for a 2024 booking flow.

---

## VISUAL FOUNDATIONS

### Colors — "Lake & Sky" core
The primary identity is the bright, crystalline, sun-warmed feel of Lake Chelan in high season — sampled from the live ladyofthelake.com site. The original vivid logo palette (royal blue + canary yellow) has been **demoted to accents**.

1. **Lake & Sky (core)** — cool steel/sky blues for chrome, muted amber for the primary CTA.
   - **Lake Steel** `#3F82A6` — PRIMARY chrome: header, section bands, footer · deep `#245B78` · ink `#14384C`
   - **Sky Blue** `#0E8CC4` — primary buttons & links (brighter, pops off the steel) · deep `#0A7099` · wash `#DCEBF3`
   - **Amber** `#E3A02B` — PRIMARY CTA, the `BOOK NOW` capsule (white text) · deep `#C5841A`
   - **Spray** `#8ED3F0` — icy-sky eyebrow accent on photography (replaces the old mint, which clashed with the steel family)
2. **Sunset** (golden-hour charter scene) — lilac `#B9AEC4` · gold `#F4D58D` · peach `#F6C9A0` · coral `#EC8B6A` · rose `#E0A6A0`. Gradients: `--grad-sunset` (closing CTA) and `--grad-lake-bright` (summer hero wash).
3. **Accents — original logo palette (demoted)** — use sparingly:
   - **Royal Blue** `#175CD3` — original vivid brand blue; now the Lady Express hull + occasional highlight
   - **Canary** `#FAC515` — original CTA yellow; now star ratings / small accents · soft `#FEEE95`
   - **Ticket Brown** `#511C10` — legacy ticket motif

**Boat hull colors** (they're the physical boats): Lady Express `#175CD3`, Lady of the Lake `#0A2926`. **Lady Liberty** (the former *Lady Cat*) is provisionally `#3F82A6` — its old orange `#E04F16` livery is retired and the brand color is being finalized, so orange/teal are dropped from the kit for now.

Page background on inner pages: **sky-tinted `#EAF1F5`** (was slate `#CDD5DF`, kept as `--lcbc-bg-page-slate`). Cards `#FCFCFD`. Text `#101828`.

> **CSS aliases:** `--lcbc-blue` now points at `--lcbc-sky`, `--lcbc-yellow` at the canary accent — so older markup keeps working while the core shifts underneath.

### Type
- **Display** — _Omnes SemiBold/Bold_, all caps, used at 24/32/48/64. Heavy, friendly, slightly humanist. Fallback: **Bowlby One SC** (Google Fonts) — flagged substitution.
- **Script display** — _Subversia Italic_, used for boat names in hero (`LADY EXPRESS`, `LADY LIBERTY`). Tall slanted display script. Fallback: **Anton** in italic — flagged substitution.
- **Body** — _Inter_ Medium / Bold / Regular at 14/16/18/20.

> **Font substitution flag:** Omnes and Subversia are both paid type. We are using Bowlby One SC and Anton from Google Fonts as the closest free matches. If you have license / TTFs for the real faces, drop them in `fonts/` and update `colors_and_type.css`.

### Backgrounds & imagery
- **Full-bleed photography** of the lake, mountains, boats, Rainbow Falls — saturated, warm-leaning, golden hour. No b&w, no grain filter.
- **Hero protection gradient** — a violet→cyan diagonal gradient (`linear-gradient(106,17,203 → 37,117,252)`) at ~80% opacity laid over the lake hero so white display type stays legible. Mobile uses a 3-stop variant.
- No hand-drawn illustrations. No repeating patterns. No noise textures. Imagery is photographic, the rest is solid color + type.
- **Boat silhouettes** are bitmap PNG cutouts (white-on-color), used inside the colored circle stamps and standalone.

### Cards
- **Radius** `20px` — the LCBC card.
- **Background** `#FCFCFD` (near-white, off the cool side).
- **Shadow** `0 2px 4px -2px rgba(16,24,40,.06), 0 4px 8px -2px rgba(16,24,40,.10)` — soft, double-layer.
- **No borders** when shadowed. Stroke `1px #D0D5DD` when flat (form fields).
- A heavier hero-card variant uses `0 4px 4px rgba(0,0,0,0.25)` (the "Book online" search bar).

### Buttons
- **Primary CTA (`BOOK NOW`)** — Amber `#E3A02B`, white text, `radius 10px`, ticket icon left, chevron right on mobile. Display face, 24px, all caps. (`.lcbc-cta`)
- **Secondary primary** — Sky blue `#0E8CC4` fill, white text, `radius 8px`, Inter Bold 16. (`.lcbc-btn-primary`)
- **Two-tone pair** — sky-blue primary + amber secondary side-by-side (Tickets/Schedule, Charters/Events). `.lcbc-btn-sky` + `.lcbc-btn-amber`.
- **Tertiary / link** — Sky-blue text, no fill, hover deepens to `#0A7099`.

### Hover / press
- Buttons: hover **darkens fill** by ~one step (yellow → `#F5B800`, blue → `#0E419A`).
- Press: shrink `transform: scale(0.97)` + same darker fill.
- Links: underline appears on hover.
- Cards: lift slightly (`translateY(-2px)`) + shadow deepens to `--shadow-lg`.

### Borders, radii, shadow rhythm
- **Radii** `4 / 6 / 8 / 10 / 16 / 20` — `8px` for inputs/buttons, `10px` for the yellow CTA, `20px` for cards / hero / dropdown panel.
- **Shadow ladder:** `xs` (form fields) → `sm` (popovers) → `md` (cards, default) → `lg` (search bar / dramatic) → `xl` (dropdown nav from header).
- No inner shadows. No protection capsules; protection is achieved with the violet→cyan gradient overlay only.

### Layout
- **Page width:** desktop 1440, content max **1280**, hero / cards span ~1216 inside a **112px gutter**. Mobile 390.
- **Header:** fixed-style `80px` tall on desktop / `72px` on mobile, lake-steel `#3F82A6` fill on inner pages, white fill on homepage.
- Hero photo runs **full-bleed** under the header.
- The "Book online" search bar **floats** on top of the hero, 20px below the bottom of the hero photo.
- Ticket-row cards are full-width within the 1216 grid, stacked with 8–24px gaps.

### Animation
- Fades + slides only. No bounces, no springs.
- Slider dots at hero use a discrete fade between slides (~300ms ease-in-out).
- Hover transitions `150ms ease-out`.

### Transparency / blur
- Hero gradient uses `backdrop-filter: blur(8px)` + 0.8 opacity on the gradient layer.
- Otherwise transparency is rare — solid blocks of color carry the design.

### Imagery color vibe
Warm, sunny, Pacific-Northwest blue-greens. Lots of **water + pine + granite**. No b&w, no heavy grading.

---

## ICONOGRAPHY

The Figma file uses **Untitled UI**'s line icons — a 1.67px-stroke line set that ships with that kit. The closest CDN-available equivalent in stroke style and sizing is **Lucide** (1.5–2px strokes), and that is what this design system substitutes.

- **Icon set:** [Lucide](https://lucide.dev) via CDN. Default 24×24, 1.5–2px stroke, currentColor, rounded line caps. Substitution flagged.
- **No icon font** — SVG only.
- **No emoji** anywhere in the brand.
- **No unicode glyphs** as icons.
- **Boat silhouettes** (Lady Express, Lady Liberty, Lady of the Lake) are PNG raster — hand-drawn marks of the actual boats, not illustrations or icons. They live in `assets/` and are always drawn white-on-color or black-on-white.
- **TripAdvisor 2023 "Travelers' Choice"** badge is a third-party PNG; preserve as-is.
- **Logo lockups** come in three forms in `assets/`:
  - `lcbc-logo-black.png` — the master logo (boat + wordmark + Estd 1889)
  - `lcbc-text-white.png` — wordmark only, white
  - `lcbc-icon-white.png` — boat-only icon, white
  - `lcbc-letterhead-white.png` — mobile-header lockup

Common Lucide icons used: `ticket`, `calendar`, `clock`, `flag`, `user`, `chevron-down`, `chevron-right`, `arrow-right`, `arrow-left`, `search`, `menu`, `x`, `plus-circle`, `minus-circle`, `home`, `star`, `help-circle`, `mail`, `switch-horizontal`.

---

## INDEX (root manifest)

- `README.md` — _this file._
- `colors_and_type.css` — CSS variables + base type styles. Import on any LCBC page.
- `assets/` — logos, boat silhouettes, hero/marketing photography, TripAdvisor badge.
- `preview/` — small specimen HTML cards rendered in the Design System tab.
- `ui_kits/website/` — the LCBC marketing-site UI kit (homepage + activity page + ticket finder + mobile homepage).
- `SKILL.md` — Agent Skill front-matter, makes this folder usable in Claude Code.

There is currently **one product surface** in scope: the LCBC marketing + booking website (desktop + mobile). No native app or admin tools exist in the source.
