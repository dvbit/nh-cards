# Checklist

Checklist template for developing a card set: everything starts open and is ticked only during development, when gates are passed (docs/04-procedure.md).
Legend: `[ ]` to do · `[~]` in progress · `[x]` done (gate passed) · `—` not applicable.
For a new style: add its column in D, its table in E and its three columns in F and H.

## A. Project setup (Path A)

| # | Item | Status | Phase |
|---|---|---|---|
| A1 | Styles to activate chosen (A.1) | [ ] | F1 |
| A2 | Repository: Vite + TS + Lit, single bundle, lint, test runner, `mock-hass` (A.2)
| A2b | Integration `nh`: registers the panel, serves the bundle, registers the Lovelace resource (A.2) | [ ] | F1 | | [ ] | F1 |
| A3 | Panel visible in HA + Lovelace test dashboard, dev bundle from the dev server (A.3, gate G-A) | [ ] | F1 |
| A3b | GlassHome installed temporarily as an add-on (benchmark) | [ ] | F1 |
| A3c | Bundle-size budget fixed | [ ] | F1 |
| A3d | Benchmark baseline at G-A (`docs/benchmarks.md`) | [ ] | F1 |
| A3e | Benchmark after the first two cards | [ ] | F1 |
| A4 | Private GitHub repository, rules of `docs/05-github.md` applied | [ ] | F1 |
| A4b | Screenshot script working (`npm run screenshots`) | [ ] | F1 |
| A4c | Claude Project with instructions pointing to the repository | [ ] | F1 |
| A5 | Release + HACS | [ ] | F2 |

## B. Core

| # | Module | Code | Tests | Phase |
|---|---|---|---|---|
| B1 | Card element `nh-<card>`: config, `watched`, common states, error isolation | [ ] | [ ] | F1 |
| B1b | Lovelace adapter `BaseCard` + `window.customCards` | [ ] | [ ] | F1 |
| B1c | Panel host `nh-panel`: receives `hass`, loads the layout, mounts views and cards | [ ] | [ ] | F1 |
| B1d | Conditions evaluator (HA schema) | [ ] | [ ] | F1 |
| B1e | Layout file `nh-layout.yaml`: schema + validation | [ ] | [ ] | F1 |
| B2 | `define()` | [ ] | [ ] | F1 |
| B3 | Actions → `hass-action`, applying `confirm` | [ ] | [ ] | F1 |
| B4 | Config schemas + validation | [ ] | [ ] | F1 |
| B5 | `nh-editor` generated from the schema | [ ] | [ ] | F1 |
| B6 | Style registry: skin + parts + compositions, chosen by `material`, `data-mode` | [ ] | [ ] | F1 |
| B7 | Errors "card not available for <style>" / "composition missing for <style>" | [ ] | [ ] | F1 |
| B8 | `getGridOptions` S/M/L + `getStubConfig` | [ ] | [ ] | F1 |
| B9 | i18n: en, it, es, de, fr; language from the HA user, fallback en; completeness check | [ ] | [ ] | F1 |
| B9b | Native-speaker review of it, es, de, fr before the first release | [ ] | — | F2 |
| B10 | Subscriptions: history, statistics | [ ] | [ ] | F2 |
| B11 | Subscriptions: logbook | [ ] | [ ] | F3 |

## C. Semantic controls (logic side)

For every control: TypeScript type, builder helper, case computation, tests.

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

## D. Styles (Path B)

| Step | rams | neumorphic |
|---|---|---|
| B.1 Language summarised and approved (G-B1) | [ ] | [ ] |
| B.2 `tokens.json` + `SOURCE.md` | [ ] | [ ] |
| B.3 Parts and `controls.json` map approved (G-B2) | [ ] | [ ] |
| B.4 `build-tokens` green, `parts.css`, `parts/`, `gallery.html` | [ ] | [ ] |
| B.4 HA theme `theme.yaml` generated | [ ] | [ ] |
| B.5 Gallery approved (G-B3) | [ ] | [ ] |
| B.5 HA theme tried in HA, light and dark (G-B3) | [ ] | [ ] |
| B.5 Visual-difference threshold fixed; blur/shadows measured on the tablet (G-B3) | [ ] | [ ] |
| B.6 Design System aligned + "Mapping to Lovelace" | [ ] | [ ] |
| B.6 The style's mockup canvas | [ ] | [ ] |
| B.6 Showcase README + gallery screenshots | [ ] | [ ] |
| B.6 Pull request merged | [ ] | [ ] |

Starting material already present (to be verified in the B steps, does not count as done): `tokens.json`, `SOURCE.md`, draft `controls.json`, partial `parts.css` and `gallery.html`.

## E. Parts per style

### rams

| Part | Description | CSS | Behaviour (`parts/`) | Gallery | Design System |
|---|---|---|---|---|---|
| `key` | round key that stands proud and latches in orange | [ ] | — | [ ] | [ ] |
| `key-primary` | yellow key, one primary action per view | [ ] | — | [ ] | [ ] |
| `indicator` | LED + lower-case word | [ ] | — | [ ] | [ ] |
| `hero` | large reading, light weight, tabular figures | [ ] | — | [ ] | [ ] |
| `scale` | graduated scale with needle | [ ] | [ ] | [ ] | [ ] |
| `scale-stepper` | graduated scale with needle and − / + stepper (stepped target) | [ ] | [ ] | [ ] | [ ] |
| `knob` | knob with legends printed around it | [ ] | [ ] | [ ] | [ ] |
| `legend-row` | row of selectable legends, the active one orange | [ ] | [ ] | [ ] | [ ] |
| `stepper` | two small − / + keys with a reading | [ ] | [ ] | [ ] | [ ] |
| `swatch-row` | row of recessed colour swatches | [ ] | [ ] | [ ] | [ ] |
| `sparkline` | ink-muted line, last point in accent | [ ] | [ ] | [ ] | [ ] |
| `chip` | label with LED | [ ] | — | [ ] | [ ] |
| `log` | list of rows with time and LED | [ ] | [ ] | [ ] | [ ] |
| `key-row` | row of keys | [ ] | — | [ ] | [ ] |
| `frame` | recessed frame for images and streams | [ ] | [ ] | [ ] | [ ] |
| `keypad` | keypad with round keys | [ ] | [ ] | [ ] | [ ] |
| `grille` | perforated texture (decorative) | [ ] | — | [ ] | [ ] |

### neumorphic

| Part | Description | CSS | Behaviour (`parts/`) | Gallery | Design System |
|---|---|---|---|---|---|
| `key` | extruded key that presses in, orange icon when ON | [ ] | — | [ ] | [ ] |
| `pill` | well with state text | [ ] | — | [ ] | [ ] |
| `hero` | large reading, bold weight | [ ] | — | [ ] | [ ] |
| `track` | well with gradient fill | [ ] | [ ] | [ ] | [ ] |
| `dots` | row of small keys, one per step (few discrete steps) | [ ] | [ ] | [ ] | [ ] |
| `arc` | draggable arc for targets and modes | [ ] | [ ] | [ ] | [ ] |
| `segment` | segmented pill, one segment per option | [ ] | [ ] | [ ] | [ ] |
| `stepper` | two small − / + keys with a reading | [ ] | [ ] | [ ] | [ ] |
| `swatch-row` | row of extruded colour swatches | [ ] | [ ] | [ ] | [ ] |
| `sparkline` | ink-muted line in a well | [ ] | [ ] | [ ] | [ ] |
| `chip` | raised pill | [ ] | — | [ ] | [ ] |
| `log` | list in a well | [ ] | [ ] | [ ] | [ ] |
| `key-row` | row of extruded keys | [ ] | — | [ ] | [ ] |
| `frame` | recessed frame for images and streams | [ ] | [ ] | [ ] | [ ] |
| `keypad` | keypad with extruded keys | [ ] | [ ] | [ ] | [ ] |

## F. Cards (Path C)

Exclusive cards (`catalog.json`): `—` in the columns of excluded styles. Columns per style: **M** mockup approved (G2) · **C** composition with visual tests (G4) · **P** HA test (G5). **V** showcase (screenshots, README, example) · **PR** pull request merged.

| # | Card | Spec (G1) | Logic (G3) | rams M | rams C | rams P | neu M | neu C | neu P | V | PR | Phase |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | Entity Tile | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| F2 | Light | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| F3 | Action Button | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F4 | Metric | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F5 | Cover | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F6 | Fan | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F7 | Climate | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F8 | Room Summary | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| F9 | Alarm Panel (Combivox) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F10 | Timeline | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F11 | Alert Banner | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F12 | Presence | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F3 |
| F13 | Media | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F14 | Camera | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F15 | Energy Flow | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |
| F16 | Appliance (oven) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |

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

| # | Panel element | Spec (G1) | Logic (G3) | rams M | rams C | rams P | neu M | neu C | neu P | V | PR | Phase |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| H1 | Navigation (views, rooms by floor) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H2 | Header and status bar (who is home, alarm, weather, alerts) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H3 | Home view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H4 | Room view (from HA areas) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H5 | Detail sheet (shared by cards) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F1 |
| H6 | Security view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H7 | Energy view | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H8 | Wall-tablet mode (kiosk, standby, wake) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F2 |
| H9 | Layout UI editor | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] | F4 |

## Phases (work order)

- **F1 — Foundations:** A1–A4c (with A2b, A3b–A3e), B1–B9 (with B1b–B1e), C (toggle, state, reading, level, action), D for the active styles, E (parts used by the F1 cards), F1–F2, H1–H5, G1–G2.
- **F2 — Everyday dashboard:** A5, B10, C (setpoint, mode-select, duration, trend, summary, color), F3–F8, H6–H8, G3–G4.
- **F3 — What GlassHome does not offer:** B11, C (events, keypad), F9–F12, G5–G7.
- **F4 — Polish:** C (transport, media-frame), F13–F16, H9, G8, new styles.
