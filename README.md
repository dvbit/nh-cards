# NH Cards

A **full-screen Home Assistant panel** whose building blocks also ship as **Lovelace cards**, with **multiple styles** (Rams, Neumorphic, …). One install (the `nh` integration, via HACS) gives both: the NH panel in the sidebar and the `custom:nh-*` cards for ordinary dashboards.
A style is not just a colour: it decides **layout, controls and skin**. That is why every card has three layers:

| Layer | What | Where |
|---|---|---|
| **Logic** | entities, config, states, actions → a view-model of *semantic controls* | `src/cards/<card>/` — one per card |
| **Composition** | layout and choice of parts (knob, arc, slider, keys…) | `styles/<style>/cards/` — one per card per style |
| **Skin** | colours, shadows, typography, sizes | `styles/<style>/tokens.json` + `parts.css` |

A card's YAML config is identical in every style the card exists in: changing `material:` changes layout, controls and look. A card can also be **exclusive** to some styles (`catalog.json`), always in their visual language.
The panel's layout (views, rooms, conditions) is configuration in `nh-layout.yaml`; see `docs/01-architecture.md`.
Mockups are made in Claude Design, on each style's canvas, with the same classes and CSS as the final compositions.

> The `nh` prefix (tags `nh-*`, cards `custom:nh-*`, variables `--nh-*`) is a placeholder: if you change it, change it everywhere at once.

## How it is organised

```
nh-cards/
├── CLAUDE.md               ← the RULES (binding, also for Claude)
├── STATUS.md               ← where we are: active element, step, what we are waiting for, log
├── CHECKLIST.md            ← work template: everything to build, by level and by style
├── docs/
│   ├── 01-architecture.md  ← three layers, core, semantic controls, card catalogue, HA layout
│   ├── 02-styles.md        ← skin, parts and control map, composition, new style
│   ├── 03-workflow.md      ← from mockup to composition, sync with the Design Systems
│   ├── 04-procedure.md     ← the fixed sequence of steps and gates Claude proposes
│   ├── 05-github.md        ← branches, commits, pull requests, showcases and examples
│   ├── benchmarks.md       ← performance runs: NH panel, NH Lovelace, GlassHome
│   └── specs/_template.md  ← card spec template
├── catalog.json            ← cards and the styles they exist in ("*" or exclusive cards)
├── tokens/contract.json    ← mandatory skin tokens
├── tokens/ha-theme-map.json← how tokens become a Home Assistant theme
├── controls/vocabulary.json← semantic controls (toggle, level, setpoint, mode-select…) and their cases
├── styles/
│   ├── _template/          ← starting point for a new style
│   ├── rams/               ← README (showcase) · tokens · theme.yaml (HA theme) · parts.css · controls.json · gallery.html · screenshots/ · SOURCE.md
│   └── neumorphic/         ← same
├── i18n/                   ← UI texts: en, it, es, de, fr
├── examples/               ← YAML config for each card + comparison dashboard across styles
└── scripts/
    ├── build-tokens.mjs    ← validates skin, control completeness, catalogue and i18n; generates tokens.css and theme.yaml
    └── screenshots.mjs     ← generates the showcase screenshots (galleries and card showcases)
```

`src/`, `hosts/`, `custom_components/nh/` and the `styles/<style>/cards|panel|parts|showcase/` folders are created during Paths A, B and C.

## Commands

```bash
npm install                 # once (playwright-core for the screenshots)
npm run tokens              # validates all styles and generates styles/*/tokens.css
npm run screenshots         # regenerates the showcase screenshots
npm run check               # both: run before every pull request
```

Screenshots need Chrome/Chromium: `CHROME_PATH=/path/to/chrome npm run screenshots`, or once `npx playwright-core install chromium`.

## Styles

| Style | Design System (Claude Design) | Showcase |
|---|---|---|
| `rams` | GlassHome Rams | [styles/rams](styles/rams/README.md) |
| `neumorphic` | GlassHome Neumorphic | [styles/neumorphic](styles/neumorphic/README.md) |

Their files are **starting material**: tokens copied from the Design Systems, a draft control map, partial `parts.css` and gallery. They show that the scheme holds two different languages; they are verified in Path B and do not count as completed work.

## Comparison

Same information, different language and layout.

| Rams | Neumorphic |
|---|---|
| ![Rams](styles/rams/screenshots/gallery-light.png) | ![Neumorphic](styles/neumorphic/screenshots/gallery-light.png) |

### Cards

| Card | Rams | Neumorphic | Example |
|---|---|---|---|
| *(no card closed yet)* | | | |

## Getting started

1. Read `CLAUDE.md`.
2. Open a chat in the project and write **"let's go"**: Claude reads `STATUS.md` and proposes the first step following `docs/04-procedure.md`.
3. One chat per path or per card; one commit per step; one pull request per element, merged by you (`docs/05-github.md`).
