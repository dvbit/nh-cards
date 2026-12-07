# Architecture

> Examples in this document use two **hypothetical** styles, *Rams* and *Neumorphic*, to show how far two styles can diverge. They are not active styles: the active styles are the folders in `styles/`, each created from its own Design System (A.1 → Path B). [DOC-011]

## Two hosts, one core

```
┌──────────────────────── Home Assistant ────────────────────────┐
│  custom_components/nh   registers the panel, serves the bundle, │
│                         registers the Lovelace resource         │
│                                                                 │
│  ┌──────── Panel host (primary) ───────┐  ┌── Lovelace host ──┐ │
│  │ hosts/panel/  nh-panel element      │  │ hosts/lovelace/   │ │
│  │ layout engine ← nh-layout.yaml      │  │ BaseCard adapter, │ │
│  │ navigation · header · views · sheets│  │ editor, grid sizes│ │
│  └──────────────┬──────────────────────┘  └─────────┬─────────┘ │
└─────────────────┼───────────────────────────────────┼───────────┘
                  │       same card elements nh-<card> │
          ┌───────▼───────────────────────────────────▼───────┐
          │ src/  core · controls · cards/*/logic · panel/*    │  host-independent
          │ styles/<style>/  cards/ · panel/ · parts · skin    │
          └────────────────────────────────────────────────────┘
```

- **Panel host:** a full-screen app in the HA sidebar. It owns navigation, layout and context, like a standalone dashboard, but uses HA's auth, the live `hass` object, the companion app and remote access. [HST-001]
- **Lovelace host:** the same card elements wrapped by `BaseCard` for ordinary dashboards; there HA owns the layout. [HST-002]
- **Integration `nh`:** a small custom integration (HACS) that registers the panel, serves the bundle, and adds the card resource, so one install gives both hosts. [HST-003]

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

## Code structure [ARC-018]

```
src/                         host-independent (no Lovelace / HA frontend imports)
├── core/        card-element.ts · define.ts · actions.ts · schema.ts · style.ts · i18n.ts · hass-subscriptions.ts · conditions.ts · backdrop.ts
├── controls/    TypeScript types of the semantic controls (from controls/vocabulary.json) + builder helpers
├── cards/
│   └── <card>/  logic.ts (view-model) · schema.ts (config) · logic.test.ts
└── panel/       layout engine · navigation · views (home, room, security, energy…) · sheets · tablet mode — logic only
hosts/
├── panel/       nh-panel element: receives hass/panel/narrow from HA, loads nh-layout.yaml, mounts views and cards
└── lovelace/    BaseCard adapter (getGridOptions, getStubConfig, editor nh-editor), window.customCards
custom_components/nh/        Python: panel registration, static files, Lovelace resource, (later) layout storage
styles/<style>/
├── tokens.json · tokens.css · parts.css · controls.json · SOURCE.md · gallery.html
├── parts/       the style's parts as custom elements, when needed (knob, arc…)
├── cards/       <card>.ts — one composition per card
└── panel/       compositions of the panel elements (navigation, header, views, sheets)
test/            mock-hass.ts · logic tests · visual tests per style and per host
```

## Core [ARC-017]

| Module | Responsibility |
|---|---|
| `card-element.ts` | The card element `nh-<card>`: config, validation, `watched()`/`shouldUpdate`, common states, error isolation; calls `logic` → view-model → composition of the active style [ARC-008, ARC-011] |
| `hosts/lovelace/base-card.ts` | Lovelace adapter: `getGridOptions`, `getStubConfig`, editor, `window.customCards` [HST-004] |
| `define.ts` | Safe registration of custom elements [ARC-013] |
| `conditions.ts` | Evaluates HA-schema conditions (`state`, `numeric_state`, `user`, `screen`, `time`, `and`/`or`/`not`) for the panel layout [LAY-006] |
| `actions.ts` | Gestures → `hass-action`; applies the controls' `confirm` [SEC-001, SEC-002] |
| `style.ts` | Style registry (skin + parts + compositions), chosen by `material`, `data-mode` from `hass.themes.darkMode` [STY-005, STY-037] |
| `schema.ts` | Config schemas used by `setConfig` and the editor [ARC-009] |
| `i18n.ts` | `t(key, params)` from `i18n/<lang>.json`; language from the HA user, fallback English; five languages: en, it, es, de, fr [I18N-002, I18N-003] |
| `hass-subscriptions.ts` | History, statistics, logbook over WebSocket [PERF-001] |
| `backdrop.ts` | Resolves a `background` config into the `backdrop` control: source → URL (image, `entity_picture`, area picture from the area registry), size for the slot, lazy loading, status, and the `refresh` timer (entity snapshots only, only while visible; CLAUDE.md §14.5) [ARC-015] |

### Common config [ARC-009]

```yaml
type: custom:nh-fan
entity: fan.bedroom
name: Bedroom fan        # optional
size: m                  # s | m | l
material: rams           # changes composition and skin, not the config
frame: default           # default | none — see below
background:              # optional; images are content, not skin (CLAUDE.md §15)
  area: bedroom
tap_action: { action: toggle }
hold_action: { action: more-info }
```

### `frame` (common to every card) [STY-013]

| Value | The card is drawn |
|---|---|
| `default` | with the style's tile: border (`size.tile-border`, may be `0`), background (`color.surface`) and shadow (`elevation.tile`) |
| `none` | with **no border, no background and no shadow**: the content sits directly on what is behind it (the view's `ground`, a view backdrop, another card) |

- Supported by **every style and every card**; the config is identical in every style. [STY-013]
- The card element sets `data-frame` on its root; the style's tile draws its chrome only for `default`. `build-tokens` checks that `parts.css` has a `[data-frame="none"]` rule. [STY-014]
- Without the chrome, state, tap feedback and focus still show: they live in the content (icon, text, accent, outline), never only in the border, background or shadow of the tile. [STY-015]
- On the Lovelace host `BaseCard` also keeps HA's own `ha-card` chrome from showing. [HST-005]
- Readability without the tile's `surface` is tested like a backdrop (docs/02-styles.md § 5). [A11Y-007]

### `background` (common to every card and every panel view) [ARC-016, STY-022]

An image shown behind or beside the card or view. It is **content from Home Assistant, never part of a style**: the style only decides how it is drawn (`behavior.backdrop-treatment`, `color.scrim`, the part mapped to the `backdrop` control). The config is identical in every style.

```yaml
background:
  entity: camera.garden    # exactly one of: image · entity · area
  focus: { x: 50, y: 35 }  # optional, percent
  refresh: 60              # optional, seconds, entity only
```

| Field | Type | Default | Notes |
|---|---|---|---|
| `image` | string | — | URL or `/local/…` path |
| `entity` | entity id | — | any entity with an `entity_picture`: a `camera` (still snapshot, never a stream), a `media_player` (cover art), a `person`… No picture → status `missing` |
| `area` | area id | — | the picture set on the area in HA; no picture → status `missing` |
| `focus` | `{ x, y }`, 0–100 [ARC-016] | `{ x: 50, y: 50 }` | the point the crop keeps visible, whatever the size and the treatment |
| `refresh` | seconds, `0` or ≥ 10 [ARC-016] | `0` | **only with `entity`**: reload the snapshot every N seconds while visible; `0` = load once, then only when the entity's picture changes (cover art follows the state subscription, no timer). Cameras should set it |

- Exactly one of `image`, `entity`, `area`; `refresh` only with `entity` — otherwise the **error** state with the schema message. [ARC-016]
- `background: false` turns off a background that would otherwise be inherited or defaulted (room views). [ARC-016, PNL-003]
- A background is never required: while loading, missing or failed the host shows its plain surface (CLAUDE.md §15.4). [STY-023]
- The 10 s minimum is the starting value; it is revisited with the tablet measurements (CLAUDE.md §14.5). [PERF-019]

### Common states (every composition represents them) [ARC-011]
| State | When |
|---|---|
| `off` / `on` | entity state |
| `pending` | command sent, state not yet updated |
| `unavailable` | entity `unavailable`/`unknown` |
| `error` | invalid config, exception, composition missing for the style |

## Semantic controls [CTL-009]

Defined in `controls/vocabulary.json`. Summary: [CTL-009]

| Control | Meaning | Cases |
|---|---|---|
| `toggle` | on/off | — |
| `state` | state text with a tone | — |
| `reading` | read-only value | — |
| `level` | adjustable value in a range [CTL-010] | `continuous`, `discrete-few` (≤ 6 steps), `discrete-many` |
| `setpoint` | target distinct from the current value | — |
| `mode-select` | choice among named options [CTL-010] | `few` (≤ 6), `many` |
| `action` | stateless command | `default`, `primary` |
| `duration` | timer, delay | — |
| `color` | colour or colour temperature | — |
| `trend` | historical trend | — |
| `summary` | short clickable indicators | — |
| `events` | chronological list | — |
| `transport` | playback commands | — |
| `media-frame` | image or stream that is the card's subject | — |
| `backdrop` | content image behind or beside a card or view, with its status, focus and refresh [CTL-012] | — |
| `keypad` | code entry | — |

`src/controls/` provides, for every control, a TypeScript type and a builder helper derived from the vocabulary, with the case computation. [CTL-014]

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

## Card catalogue [ARC-019]

The styles each card exists in are listed in `catalog.json` (`"*"` = all; a list = exclusive card, CLAUDE.md §12). [ARC-019, STY-017]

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

\* locks always with `confirm`. [SEC-002]

## Layout

### Panel host [LAY-002, PNL-002, PNL-006]

`nh-layout.yaml` (YAML first, UI editor later). The optional `font:` key replaces the style's fonts, after the HA theme keys and before the style default; `font: system` asks for no external request. [STY-043, STY-044]

```yaml
material: rams                 # default style of the panel
font:                          # optional: replaces the style's fonts [STY-044]
  sans: Inter                  # a family name or a full CSS stack
  mono: Fira Code
  google: [Inter:wght@400;700, Fira Code]   # Google families to load; false = none; or `font: system` for no external request
views:
  - id: home
    title: { en: Home, it: Casa }
    background: { image: /local/nh/home.jpg, focus: { x: 50, y: 30 } }
    slots:
      - card: nh-alert-banner
        visible: { condition: state, entity: binary_sensor.any_window_open, state: "on" }
      - card: nh-room-summary
        area: kitchen
        size: m
      - card: nh-action-button
        entity: scene.evening
        visible: { condition: state, entity: input_select.day_period, state: Sera }
  - id: rooms
    source: areas               # one view per HA area, grouped by floor
                                # each room view defaults to background: { area: <that area> };
                                # `background: false` here turns it off, an explicit one replaces it
  - id: security
    background: false           # no image on this view
    visible: { condition: user, users: [admin-id] }
```

- A view's `background` has the same fields as a card's (see "Common config"); a slot's card config takes its own `background` independently — a card never inherits its view's image. [LAY-007]
- A room view with an area that has no picture shows its plain `ground`. [PNL-004]
- `background` resolves to the `backdrop` control of the view; the style's `panel/` composition draws it with the style's treatment (docs/02-styles.md § 5). [PNL-005]

### Lovelace host (native HA) [LAY-001, LAY-005]

| Recipe | HA tool |
|---|---|
| Grid and sizes | **Sections** view, `getGridOptions()` |
| Time-of-day context | conditional visibility on the time-of-day period (Morning…Night) |
| Presence / security | visibility on `person`, `zone`, `alarm_control_panel` |
| Profiles | separate dashboards + `user` condition |
| Device | `screen` condition |
| Wall tablet | dedicated dashboard + kiosk |
| Detail | the card's sheet; fallback `more-info` |
| Background image | the view's own background setting in HA (native); NH adds only the cards' `background` [LAY-004] |
