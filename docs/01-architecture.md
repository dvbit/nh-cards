# Architecture

## Three layers

```
                       YAML config (identical in every style)
                                    │
                    ┌───────────────▼────────────────┐
  LOGIC             │ src/cards/oven/logic.ts         │  one per card
  (shared)          │ → view-model of controls        │
                    │   power: toggle                 │
                    │   mode: mode-select (5 options) │
                    │   temp: setpoint 50–250°        │
                    │   timer: duration               │
                    └───────┬─────────────────┬──────┘
                            │                 │
            ┌───────────────▼───┐     ┌───────▼────────────────┐
COMPOSITION │ styles/rams/      │     │ styles/neumorphic/     │  one per card
(per style) │ cards/oven.ts     │     │ cards/oven.ts          │  per style
            │ mode → knob       │     │ mode → arc             │
            │ temp → scale      │     │ temp → arc             │
            └───────┬───────────┘     └───────┬────────────────┘
                    │                         │
            ┌───────▼───────────┐     ┌───────▼────────────────┐
SKIN        │ rams/tokens.css   │     │ neumorphic/tokens.css  │  one per style
(per style) │ rams/parts.css    │     │ neumorphic/parts.css   │
            └───────────────────┘     └────────────────────────┘
```

## Code structure

```
src/
├── core/        base-card.ts · define.ts · actions.ts · schema.ts · style.ts · i18n.ts · hass-subscriptions.ts
├── controls/    TypeScript types of the semantic controls (from controls/vocabulary.json) + builder helpers
├── cards/
│   └── <card>/  logic.ts (view-model) · schema.ts (config) · logic.test.ts
├── editor/      nh-editor.ts (generated from the schema)
└── index.ts
styles/<style>/
├── tokens.json · tokens.css · parts.css · controls.json · SOURCE.md · gallery.html
├── parts/       the style's parts as custom elements, when needed (knob, arc…)
└── cards/       <card>.ts — one composition per card
test/            mock-hass.ts · visual tests per style
```

## Core

| Module | Responsibility |
|---|---|
| `base-card.ts` | Config, validation, `watched()`/`shouldUpdate`, common states, error isolation, `getGridOptions`, `getStubConfig`, editor; calls `logic` → view-model → composition of the active style |
| `define.ts` | Safe registration of custom elements and of `window.customCards` |
| `actions.ts` | Gestures → `hass-action`; applies the controls' `confirm` |
| `style.ts` | Style registry (skin + parts + compositions), chosen by `material`, `data-mode` from `hass.themes.darkMode` |
| `schema.ts` | Config schemas used by `setConfig` and the editor |
| `i18n.ts` | Texts, Italian first |
| `hass-subscriptions.ts` | History, statistics, logbook over WebSocket |

### Common config

```yaml
type: custom:nh-fan
entity: fan.bedroom
name: Bedroom fan        # optional
size: m                  # s | m | l
material: rams           # changes composition and skin, not the config
tap_action: { action: toggle }
hold_action: { action: more-info }
```

### Common states (every composition represents them)
| State | When |
|---|---|
| `off` / `on` | entity state |
| `pending` | command sent, state not yet updated |
| `unavailable` | entity `unavailable`/`unknown` |
| `error` | invalid config, exception, composition missing for the style |

## Semantic controls

Defined in `controls/vocabulary.json`. Summary:

| Control | Meaning | Cases |
|---|---|---|
| `toggle` | on/off | — |
| `state` | state text with a tone | — |
| `reading` | read-only value | — |
| `level` | adjustable value in a range | `continuous`, `discrete-few` (≤ 6 steps), `discrete-many` |
| `setpoint` | target distinct from the current value | — |
| `mode-select` | choice among named options | `few` (≤ 6), `many` |
| `action` | stateless command | `default`, `primary` |
| `duration` | timer, delay | — |
| `color` | colour or colour temperature | — |
| `trend` | historical trend | — |
| `summary` | short clickable indicators | — |
| `events` | chronological list | — |
| `transport` | playback commands | — |
| `media-frame` | image or stream | — |
| `keypad` | code entry | — |

Example — fan speed:

```ts
// src/cards/fan/logic.ts
speed: level({
  value: attr.percentage, min: 0, max: 100,
  steps: stepsFrom(attr.percentage_step),     // e.g. [20,40,60,80,100] → case discrete-few
  labels: ["1", "2", "3", "4", "5"],
  set: (v) => call("fan", "set_percentage", { percentage: v }),
})
// Rams       → level.discrete-few → scale (needle snaps to the steps)
// Neumorphic → level.discrete-few → dots  (one key per speed)
// A continuous fan (100 steps) → case continuous → scale / track in both
```

## Card catalogue

The styles each card exists in are listed in `catalog.json` (`"*"` = all; a list = exclusive card, CLAUDE.md §12).

| Card | Domains | Main controls |
|---|---|---|
| Entity Tile | switch, input_boolean, light on/off, lock* | toggle, state |
| Light | light | toggle, state, level, color |
| Cover | cover | level, action, state |
| Fan | fan | toggle, level, mode-select |
| Climate | climate | setpoint, mode-select, reading, state |
| Action Button | scene, script, button | action |
| Metric | sensor | reading, trend, state |
| Media | media_player | transport, level, media-frame, state |
| Camera | camera | media-frame, action |
| Alarm Panel (Combivox) | alarm_control_panel | state, mode-select, keypad, summary |
| Timeline | logbook | events |
| Alert Banner | template, binary_sensor | summary, state |
| Presence | person | state, summary |
| Energy Flow | energy sensors | reading, trend |
| Room Summary | area | summary, reading, toggle |
| Appliance (oven) | oven, washing machine… | toggle, mode-select, setpoint, duration, state |

\* locks always with `confirm`.

## Layout (native HA)

| Recipe | HA tool |
|---|---|
| Grid and sizes | **Sections** view, `getGridOptions()` |
| Time-of-day context | conditional visibility on the time-of-day period (Morning…Night) |
| Presence / security | visibility on `person`, `zone`, `alarm_control_panel` |
| Profiles | separate dashboards + `user` condition |
| Device | `screen` condition |
| Wall tablet | dedicated dashboard + kiosk |
| Detail | the card's sheet; fallback `more-info` |
