# Checklist

Checklist template for developing a card set: everything starts open and is ticked only during development, when gates are passed (docs/04-procedure.md). [MET-035]
Legend: `[ ]` to do · `[~]` in progress · `[x]` done (gate passed) · `—` not applicable. [MET-035]
For a new style: add its column in D, its table in E and its three columns in F and H. [MET-035, STY-030]

## A. Project setup (Path A)

| # | Item | Status | Phase |
|---|---|---|---|
| A1 | Styles to activate: Design Systems created in Claude Design, names fixed (A.1) | [x] | F1 |
| A2 | Repository: Vite + TS + Lit, single bundle, lint, test runner, `mock-hass`, readability fixtures `test/fixtures/backdrop/` (bright, dark) (A.2) [MET-011] | [x] | F1 |
| A2b | Integration `nh`: registers the panel, serves the bundle, registers the Lovelace resource (A.2) — installed from the Marketplace and running in HA 2026.12.0 (A.3) | [x] | F1 |
| A3 | Panel visible in HA + Lovelace test dashboard, installed from the Marketplace (A.3, gate G-A passed 2026-12-06; benchmark deferred, see A3b/A3d) [MET-012] | [x] | F1 |
| A3b | GlassHome installed temporarily as an add-on (benchmark) — **deferred** to after the first two cards (owner, 2026-12-06 and 2026-12-07) [PERF-011] | [ ] | F1 |
| A3c | Bundle-size budget fixed: 100 kB gzip, checked by `npm run bundle-size` [PERF-007] | [x] | F1 |
| A3d | Benchmark baseline (`docs/benchmarks.md`) — **merged into A3e**: one run after the first two cards (owner, 2026-12-07) [PERF-011] | [ ] | F1 |
| A3e | GlassHome benchmark after the first two cards: baseline and comparison in one run [PERF-011] | [ ] | F1 |
| A3f | Image budgets fixed: decoded-size ceiling 1280 px, refresh minimum 10 s (CLAUDE.md §14.5) [PERF-019] | [x] | F1 |
| A3g | Marketplace-compliant repository: public, brand images, committed bundle, HACS + hassfest workflows [HST-008, GH-014] | [x] | F1 |
| A4 | GitHub repository (public since 2026-12-06 for Marketplace distribution [GH-001]), rules of `docs/05-github.md` applied; `setup` pull request open (A.4) | [~] | F1 |
| A4b | Screenshot script working (`npm run screenshots`) | [ ] | F1 |
| A4c | Claude Project with instructions pointing to the repository | [ ] | F1 |
| A4d | Traceability: requirements registry (`requirements/`), `scripts/trace.mjs` in `npm run check`, PR template, GitHub Action (CLAUDE.md §16) — `method/traceability`, merged (PR #4) | [x] | F1 |
| A5 | Release + HACS | [ ] | F2 |

## B. Core

| # | Module | Code | Tests | Phase |
|---|---|---|---|---|
| B1 | Card element `nh-<card>`: config, `watched`, common states, error isolation, `data-frame` [ARC-011] | [ ] | [ ] | F1 |
| B1b | Lovelace adapter `BaseCard` + `window.customCards` [HST-004] | [ ] | [ ] | F1 |
| B1c | Panel host `nh-panel`: receives `hass`, loads the layout, mounts views and cards [HST-004] | [ ] | [ ] | F1 |
| B1d | Conditions evaluator (HA schema) [LAY-006] | [ ] | [ ] | F1 |
| B1e | Layout file `nh-layout.yaml`: schema + validation (views with `background`; room views default to the area picture) [PNL-002] | [ ] | [ ] | F1 |
| B2 | `define()` [ARC-013] | [ ] | [ ] | F1 |
| B3 | Actions → `hass-action`, applying `confirm` [SEC-001] | [ ] | [ ] | F1 |
| B4 | Config schemas + validation (common fields incl. `frame` and `background`) [ARC-009] | [ ] | [ ] | F1 |
| B5 | `nh-editor` generated from the schema [ARC-009] | [ ] | [ ] | F1 |
| B6 | Style registry: skin + parts + compositions, chosen by `material`, `data-mode` [STY-005] | [ ] | [ ] | F1 |
| B7 | Errors "card not available for <style>" / "composition missing for <style>" [ARC-012] | [ ] | [ ] | F1 |
| B8 | `getGridOptions` S/M/L + `getStubConfig` [ARC-010] | [ ] | [ ] | F1 |
| B9 | i18n: en, it, es, de, fr; language from the HA user, fallback en; completeness check [I18N-001, I18N-002, I18N-004] | [ ] | [ ] | F1 |
| B9b | Native-speaker review of it, es, de, fr before the first release [I18N-007] | [ ] | — | F2 |
| B10 | Subscriptions: history, statistics [PERF-001] | [ ] | [ ] | F2 |
| B11 | Subscriptions: logbook [PERF-001] | [ ] | [ ] | F3 |
| B12 | Backdrop resolver `core/backdrop.ts`: source → URL, sizing, lazy loading, status, refresh timer (entity only, visible only) [ARC-015] | [ ] | [ ] | F1 |

## C. Semantic controls (logic side)

For every control: TypeScript type, builder helper, case computation, tests. [CTL-014]

| # | Control | Cases | Type + helper | Tests | Phase |
|---|---|---|---|---|---|
| C1 | `toggle` | — | [ ] | [ ] | F1 |
| C2 | `state` | — | [ ] | [ ] | F1 |
| C3 | `reading` | — | [ ] | [ ] | F1 |
| C4 | `level` | continuous, discrete-few, discrete-many | [ ] | [ ] | F1 |
| C5 | `setpoint` | — | [ ] | [ ] | F2 |
| C6 | `mode-select` | few, many | [ ] | [ ] | F2 |
| C7 | `action` | primary | [ ] | [ ] | F1 |
| C8 | `duration` | — | [ ] | [ ] | F2 |
| C9 | `color` | — | [ ] | [ ] | F2 |
| C10 | `trend` | — | [ ] | [ ] | F2 |
| C11 | `summary` | — | [ ] | [ ] | F2 |
| C12 | `events` | — | [ ] | [ ] | F3 |
| C13 | `transport` | — | [ ] | [ ] | F3 |
| C14 | `media-frame` | — | [ ] | [ ] | F3 |
| C15 | `keypad` | — | [ ] | [ ] | F3 |
| C16 | `backdrop` | — | [ ] | [ ] | F1 |

## D. Styles (Path B)

| Step | Neumorphic |
|---|---|
| B.1 Language summarised and approved (G-B1) | [x] |
| B.2 `tokens.json` + `SOURCE.md` | [x] |
| B.2b Font loader: `src/core/fonts.ts`, `-custom` overrides, layout `font:`, tests [STY-043, STY-044] | [x] |
| B.3 Parts and `controls.json` map approved (G-B2) | [x] |
| B.4 `build-tokens` green, `parts.css`, `parts/`, `gallery.html` | [x] |
| B.4 HA theme `theme.yaml` generated (incl. `ha-card-border-width`) | [x] |
| B.4 `parts.css` handles `frame: none` (`[data-frame="none"]`) | [x] |
| B.5 Gallery approved (G-B3) | [x] |
| B.5 HA theme tried in HA, light and dark (G-B3) | [x] |
| B.5 Visual-difference threshold fixed; blur/shadows measured on the tablet (G-B3) | [ ] *(open: no blur or backdrop-filter is used; the threshold is proposed in the PR, to be fixed by the owner)* |
| B.5 Backdrop treatment and scrim approved on the bright and dark fixtures, light and dark (G-B3) | [x] |
| B.5 `frame: none` approved: states distinguishable, readable on `ground` and on the fixtures (G-B3) | [x] |
| B.6 Design System aligned + "Mapping to Lovelace" | [x] |
| B.6 The style's mockup canvas | [x] |
| B.6 Showcase README + gallery screenshots | [x] |
| B.6 Pull request merged | [x] *(PR #9, 2026-12-07)* |


## E. Parts per style

One table per active style, added at step B.3 when its parts map is approved (G-B2). Columns: Part · Description · CSS · Behaviour (`parts/`) · Gallery · Design System.

**Neumorphic** (map approved at G-B2, 2026-12-07; behaviour confirmed at B.4: `keypad` also has behaviour, and the ConfirmGate fills instead of a ring)

| Part | Description | CSS | Behaviour (`parts/`) | Gallery | Design System |
|---|---|---|---|---|---|
| `key` | raised 44 px key (also action and transport) | [x] | — | [x] | [x] |
| `switch` | sunken pill track, raised thumb | [x] | — | [x] | [x] |
| `slider` | track, fill, thumb; snapped steps | [x] | parts/ [x] | [x] | [x] |
| `scale` | notched steps, one inset | [x] | — | [x] | [x] |
| `dial` | knob in an arc well | [x] | parts/ [x] | [x] | [x] |
| `key-group` | keys, one active; grid when many | [x] | — | [x] | [x] |
| `chip` | 36 px indicator, 44 px hit area | [x] | — | [x] | [x] |
| `well` | sunken read-only area | [x] | — | [x] | [x] |
| `swatch-row` | colour swatches and hue/temperature track | [x] | — | [x] | [x] |
| `sparkline` | accent line in a well | [x] | — | [x] | [x] |
| `log` | event list in a well | [x] | — | [x] | [x] |
| `frame` | image in a recessed frame | [x] | — | [x] | [x] |
| `backdrop-frame` | framed backdrop with flat scrim | [x] | — | [x] | [x] |
| `keypad` | 3×4 keys and display | [x] | — | [x] | [x] |
| `confirm-hold` | ConfirmGate: fill sweep while held, PIN variant via `keypad` | [x] | parts/ [x] | [x] | [x] |

## F. Cards (Path C)

Each card's requirements (`requirements/cards/<card>.yaml`) are defined at C.1 and approved by ID at G1 (CLAUDE.md §16). [MET-045]
Exclusive cards (`catalog.json`): `—` in the columns of excluded styles. Columns per style: **M** mockup approved (G2) · **C** composition with visual tests (G4) · **P** HA test (G5). **V** showcase (screenshots, README, example) · **PR** pull request merged.

| # | Card | Spec (G1) | Logic (G3) | Neumorphic M | Neumorphic C | Neumorphic P | V | PR | Phase |
|---|---|---|---|---|---|---|---|---|---|
| F1 | Entity Tile | [x] | [x] | [x] | [x] | [x] | [x] | [x] | F1 |
| F2 | Light | [x] | [ ] | [~] | [ ] | [ ] | [ ] | [ ] | F1 |
| F3 | Action Button | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F4 | Metric | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F5 | Cover | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F6 | Fan | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F7 | Climate | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F8 | Room Summary | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F9 | Alarm Panel (Combivox) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F10 | Timeline | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F11 | Alert Banner | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F12 | Presence | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F13 | Media | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F14 | Camera | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F15 | Energy Flow | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F16 | Appliance (oven) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |

## G. Layout in the Lovelace host (native HA recipes)

| # | Recipe | YAML example | HA test | Phase |
|---|---|---|---|---|
| G1 | Sections view + sizes S/M/L | [ ] | [ ] | F1 |
| G2 | Same card side by side in every style (test dashboard) | [ ] | [ ] | F1 |
| G3 | Visibility by time-of-day period (Morning…Night) | [ ] | [ ] | F2 |
| G4 | Visibility by presence / alarm | [ ] | [ ] | F2 |
| G5 | Dashboards per profile + `user` condition | [ ] | [ ] | F3 |
| G6 | Scripts checking `context.user_id` | [ ] | [ ] | F3 |
| G7 | `screen` condition | [ ] | [ ] | F3 |
| G8 | Wall-tablet dashboard + kiosk | [ ] | [ ] | F4 |

## H. Panel elements (Path C)

Same columns as section F.

| # | Panel element | Spec (G1) | Logic (G3) | Neumorphic M | Neumorphic C | Neumorphic P | V | PR | Phase |
|---|---|---|---|---|---|---|---|---|---|
| H1 | Navigation (views, rooms by floor) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H2 | Header and status bar (who is home, alarm, weather, alerts) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H3 | Home view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H4 | Room view (from HA areas; default background: the area's picture) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H5 | Detail sheet (shared by cards) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H6 | Security view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H7 | Energy view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H8 | Wall-tablet mode (kiosk, standby, wake) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H9 | Layout UI editor | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |

## Phases (work order)

- **F1 — Foundations:** A1–A4d (with A2b, A3b–A3f), B1–B9 (with B1b–B1e) and B12, C (toggle, state, reading, level, action, backdrop), D for the active styles, E (parts used by the F1 cards), F1–F2, H1–H5, G1–G2.
- **F2 — Everyday dashboard:** A5, B10, C (setpoint, mode-select, duration, trend, summary, color), F3–F8, H6–H8, G3–G4.
- **F3 — What GlassHome does not offer:** B11, C (events, keypad), F9–F12, G5–G7.
- **F4 — Polish:** C (transport, media-frame), F13–F16, H9, G8, new styles.
