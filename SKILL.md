---
name: lcbc-design
description: Use this skill to generate well-branded interfaces and assets for Lake Chelan Boat Co. (LCBC) — a passenger ferry & private charter service on Lake Chelan, WA — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- `README.md` — full brand summary: company context, content tone, visual foundations, iconography
- `colors_and_type.css` — drop-in CSS variables (`--lcbc-blue`, `--lcbc-yellow`, `--font-display`, etc) and base typographic + button classes
- `assets/` — logos (master, white wordmark, white icon, mobile letterhead), boat silhouettes (Lady Express / Lady Cat / Lady of the Lake), TripAdvisor 2023 badge, hero + activity photography
- `preview/` — small specimen cards (palette, type, components) — useful as visual references
- `ui_kits/website/` — React JSX components (Header, Hero, BookingBar, FleetCard, ActivityCard, TicketRow, SectionHeader, Footer) + an assembled `index.html` you can crib from

## Brand essentials (do not violate)
- Voice: friendly, plain, "thirty-year captain" — never marketing-speak. "We" + "you".
- Display headlines are **ALL CAPS** in heavy display (Bowlby One SC / Omnes). Body in Inter.
- Boat names use a slanted italic script (Anton italic / Subversia italic) at hero scale.
- Primary identity is **"Lake & Sky"**: lake-steel `#3F82A6` chrome, sky-blue `#0E8CC4` buttons, amber `#E3A02B` CTA, spray `#8ED3F0` eyebrows. The original royal blue `#175CD3` + canary yellow `#FAC515` are now **accents only**.
- Primary CTA is the **amber** ticket capsule (`#E3A02B`, white text) labeled `BOOK NOW`. No other treatment for "book".
- Iconography is Lucide (CDN). No emoji. No hand-drawn SVGs of boats — use the provided PNG silhouettes inside colored circle stamps.
- Do not reintroduce the Untitled-UI purple `#7F56D9` or violet→cyan gradient _except_ as the documented hero protection overlay over photography.
