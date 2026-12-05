# NH Cards

A **full-screen Home Assistant panel** whose building blocks also ship as **Lovelace cards**, with **multiple styles**, each defined from scratch from its own Design System in Claude Design. One install (the `nh` integration, via HACS) gives both: the NH panel in the sidebar and the `custom:nh-*` cards for ordinary dashboards.
A style is not just a colour: it decides **layout, controls and skin**. That is why every card has three layers:

| Layer | What | Where |
|---|---|---|
| **Logic** | entities, config, states, actions → a view-model of *semantic controls* | `src/cards/<card>/` — one per card |
| **Composition** | layout and choice of parts (knob, arc, slider, keys…) | `styles/<style>/cards/` — one per card per style |
| **Skin** | colours, shadows, typography, sizes | `styles/<style>/tokens.json` + `parts.css` |

A card's YAML config is identical in every style the card exists in (including the common `frame: default | none`, which drops the tile's border, background and shadow): changing `material:` changes layout, controls and look. A card can also be **exclusive** to some styles (`catalog.json`), always in their visual language.
The panel's layout (views, rooms, backgrounds, conditions) is configuration in `nh-layout.yaml`; see `docs/01-architecture.md`. Images (a room's picture, a camera snapshot, cover art) are content from Home Assistant, never part of a style: `background:` in the config, drawn by each style in its own way (`docs/02-styles.md` § 5).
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
│   ├── 02-styles.md        ← skin, parts and control map, composition, new style, backdrops (images), frame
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
│   └── <style>/            ← one per active style: README (showcase) · tokens · theme.yaml (HA theme) · parts.css · controls.json · gallery.html · screenshots/ · SOURCE.md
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
| *(none yet)* | | |

Styles are defined from scratch: the owner creates each style's Design System in Claude Design (A.1), then the style goes through Path B. A row is added here when its Path B pull request is merged.

## Comparison

Same information, different language and layout.

*(one gallery screenshot per style, added at step B.6)*

### Cards

| Card | *(one column per style)* | Example |
|---|---|---|
| *(no card closed yet)* | | | |

## Getting started

1. Read `CLAUDE.md`.
2. Open a chat in the project and write **"let's go"**: Claude reads `STATUS.md` and proposes the first step following `docs/04-procedure.md`.
3. One chat per path or per card; one commit per step; one pull request per element, merged by you (`docs/05-github.md`).
