---
name: expansia-design
description: Use this skill to generate well-branded interfaces and assets for ЭКСПАНСИЯ / EXPANSIA, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `readme.md` — full brand guide: voice/tone, visual foundations, iconography, index.
- `styles.css` — single CSS entry point (`@import`s all tokens, fonts, component styles). Link this one file.
- `tokens/` — colors, typography, spacing, effects (CSS custom properties).
- `brand/` — the EXPANSIA wordmark (`Logo.jsx`, `logo.html`) with the signature doubled-И = «ИИ» echo.
- `components/core/` — Button, Badge, MonoLabel, Input, Card, Switch, Checkbox (+ `core.css`).
- `ui_kits/site/` — research-lab landing page (interactive recreation).
- `slides/` — five 16:9 slide templates (title, section, content, quote, data).
- `cards/` — foundation specimen cards.

## Non-negotiables
- One accent only: «оранжевый экспансии» `#FF3B00`, used sparingly on a near-monochrome ink/paper base.
- Type: Golos Text (display + UI), JetBrains Mono (technical labels). Big, brutalist, tight tracking.
- Depth = hard offset shadows (zero blur), not soft glows. Near-square corners, hard hairline borders.
- No emoji. No gradient-as-background. No bounce animation. Mono labels read like telemetry.
- The penultimate «И» / «I» in the wordmark always carries the orange echo. Never recolour the body letters.
