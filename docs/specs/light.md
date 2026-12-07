# Light [MET-007]

- **Checklist row:** F2
- **Type:** `custom:nh-light` (panel: `nh-light`)
- **Styles of the card:** all (`"*"`; today Neumorphic) — in `catalog.json` since A.2, unchanged. [STY-017]

## Purpose
Lets the household switch one light, set its brightness and, when the light can do it, choose a colour temperature or a hue, from one tile. [CRD-LIGHT-001]

## Domains and entities
| Domain | Read | Control | Notes |
|---|---|---|---|
| `light` | `state` (`on` / `off`), `brightness` (0–255), `color_mode`, `supported_color_modes`, `color_temp_kelvin`, `min_color_temp_kelvin`, `max_color_temp_kelvin`, `hs_color` | `light.toggle`, `light.turn_on` with `brightness_pct`, `color_temp_kelvin` or `hs_color` | what the card shows depends on `supported_color_modes` [CRD-LIGHT-002, CRD-LIGHT-003] |
| any other domain | — | — | **error** state: "unsupported entity type: <domain>" |

## Configuration (identical in every style)
```yaml
type: custom:nh-light
entity: light.living_room
name: Living room       # optional
icon: mdi:ceiling-light # optional
size: l                 # s | m | l
frame: default
background:
  area: living_room
```
| Field | Type | Default | Required | Notes |
|---|---|---|---|---|
| `entity` | entity id | — | yes | a `light` |
| `name`, `icon`, `size`, `material` | common | see below | no | `name` → `friendly_name` → entity id; `icon` → the entity's `icon` → `mdi:lightbulb` (`mdi:lightbulb-outline` when off) [CRD-LIGHT-014] |
| `frame` | `default` \| `none` | `default` | no | common field, supported by every style (CLAUDE.md §6.4) |
| `background` | see docs/01-architecture.md | — | no | **supported** (as the Entity Tile); never required |
| `tap_action` | action | `toggle` | no | |
| `hold_action` | action | `more-info` | no | |
| `double_tap_action` | action | `none` | no | |
| `confirm` | `none` \| `tap` \| `hold` \| `pin` | `none` | no | a light is not a sensitive domain; the common field still lets the owner raise it |

## States
| State | Condition | Notes |
|---|---|---|
| off | `off` | the colour and brightness controls stay drawn but inactive (D2) |
| on | `on` | |
| pending | a command was sent and the entity has not reached it yet | the control follows the finger or the tap locally within 100 ms (PERF-004), before HA answers |
| unavailable | entity missing, `unavailable` or `unknown` | nothing is operable |
| error | invalid config, unsupported domain, no change within 15 s of a command, service exception | message from i18n; error isolated to this card |

## View-model (semantic controls) [CTL-001]
| Name | Control | Possible cases | Source (attribute / service) | Confirm |
|---|---|---|---|---|
| power | toggle | default | `state` / `light.toggle` | none |
| status | state | default | `state` + brightness text, tone `on` / `off` / `unavailable` | none |
| brightness | level | continuous | `brightness` (0–255 shown as 1–100 %) / `light.turn_on` `brightness_pct` | none — **only if the light dims** |
| temperature | color (mode `temp`) | default | `color_temp_kelvin`, `min_/max_color_temp_kelvin` / `light.turn_on` `color_temp_kelvin` | none — **only if** `color_temp` **is supported** |
| hue | color (mode `hs`) | default | `hs_color` / `light.turn_on` `hs_color: [hue, 100]` | none — **only if** `hs`, `rgb`, `rgbw`, `rgbww` **or** `xy` **is supported** |

The `color` controls carry their choices as `presets: { value, active, label }[]` (`value` a kelvin number or `[hue, saturation]`; `active` whether the light is on it now; `label` its accessible name, e.g. "2700 K", "hue 45°"); `controls/vocabulary.json` says so. Their `value` is the light's current kelvin (the first preset when unknown) or `[hue, 100]`. A control that is inactive has `available: false`. Plus the non-control fields `title` and `icon`. The `backdrop` control is not part of this view-model: the common `background` field resolves it and the composition receives it through its context (ARC-015). A control that the light cannot do is **absent** from the view-model, not disabled. [CRD-LIGHT-003, CRD-LIGHT-004]

- **Brightness** is a `level`: `min` 1, `max` 100, `step` 1, `unit` `%`, no `steps` (case `continuous`). Off is the switch's job; the slider never sends 0.
- **Temperature** presets: **5** evenly spaced values from the light's minimum to its maximum kelvin (default 2000–6500 K when the light does not say), rounded to 100 K. The active preset is the one the current temperature is closest to, and only while `color_mode` is `color_temp`.
- **Hue** presets: **8**, every 45° (0, 45 … 315), set at **saturation 100**. The active preset is the one the current hue is closest to, and only while `color_mode` is a colour mode (`hs`, `rgb`, `rgbw`, `rgbww`, `xy`). Saturation is not chosen in this version (D3). [CRD-LIGHT-007]

## Compositions per style [CTL-005]
Proposed here, drawn and approved at C.2. One subsection per style of the card; bold = differs from the style's default map.

### neumorphic
Drawn on the style's canvas «NH Neumorphic mockups» (boards "Light, light" and "Light, dark", C.2); this section follows the drawing.

| Control | Part | Sizes where it appears |
|---|---|---|
| power | `switch` | S, M, L |
| status | `well` | M, L (S: the state shows through the switch and the icon) |
| brightness | `slider` | M, L |
| temperature | `swatch-row` | L |
| hue | `swatch-row` | L |
| backdrop | `backdrop-frame` | M, L |

- **S:** one row — icon, name, switch. About **300 px** wide; every target is at least 44 px and the card gives S, M and L through `getGridOptions`. [CRD-LIGHT-012]
- **M:** about **300 px** wide. Icon and name on top; state well (for example "on · 60 %") and switch below; the brightness slider under them. An on/off light has no slider and its well says only "on".
- **L:** about **320 px** wide, as M plus the colour rows, each only when the light supports it: the 5 temperature swatches in one row, the 8 hue swatches in two rows of four (so every swatch keeps its 44 px target). No "hero" state at L: the well stays as at M.
- **With a background at M and L:** name and state move into the scrim caption; no image (loading, missing, failed) leaves a flat sunken frame with the name and the state, never an empty tile. Switch, slider and swatches stay on the tile's surface. [CRD-LIGHT-010]
- **Gestures on the tile body:** tap, hold and double tap run the configured actions (`src/core/gestures.ts`); a gesture that starts on a control belongs to the control. [CRD-LIGHT-009]
- **Long messages (found at C.5):** the state well wraps a long text ("no response from <name>") and the switch keeps its 44 px width; the drawing showed the short form. [CRD-LIGHT-012]
- **Inactive controls (D2) are drawn with the part's own `unavailable` look** (reduced opacity, no pointer events, `aria-disabled`), also in the error state; the error "!" badge stays on the switch only, as in the Entity Tile.
- **No exception to the map.** The swatch's colour is passed to the part as `--nh-swatch` (and `--nh-swatch-gradient` for a track, not used here); the Neumorphic `swatch-row` already exists in `parts.css` (B.4). Every other part is the style's default.

### Finding at C.2 — swatch contrast (decided at G2) [A11Y-001, CRD-LIGHT-007]
Measured on the drawn swatches against the tile `surface`: in **light** mode the pale ones are far below 3:1 (temperature 4500 K 1.05, 5750 K 1.13, 6500 K 1.24; hue 90° 1.03, 135° 1.09, 180° 1.00, 45° 1.32); in **dark** mode the blue and violet hues are 2.27 and 2.39. The accessible name carries the meaning, but the swatch is hard to see, and the selected swatch (an inset ring) is subtle on pale colours. **Proposal (a part change, C.3):** `swatch-row` draws a 1 px `color.line` ring around its colour disc (3.9:1 on the surface in light mode), so every swatch has a visible boundary whatever its colour. **Accepted at G2 (owner, 2026-12-07) and done at C.3:** `parts.css`, `controls.json`, the gallery, the Design System (`nh/parts.css`, Mapping to Lovelace) and the canvas copy carry the ring; the boards show it.

## Frame and backdrop [STY-015, STY-033]
- **`frame: none`:** the switch, the slider's fill and the checked swatch carry their own on/off look, and the icon and state text carry the accent, so off, on, pending, unavailable and error stay distinguishable with no border, surface or shadow; focus is the part's outline. [CRD-LIGHT-011]
- **Supports `background`:** yes (same as the Entity Tile). [STY-022]
- **Default source:** none (the card is not a room card).
- **Drawn over the image, per style:** only the **name and the state text**, on the style's `scrim`. The controls stay on `surface`, outside the image. [CRD-LIGHT-010]
- **Treatment exceptions:** none.
- Readability on the bright and dark fixtures is checked at G2 and G4, with and without `frame: none` (docs/02-styles.md § 5). [A11Y-006, A11Y-007]

## Actions
| Gesture | Default | Confirm |
|---|---|---|
| tap | `toggle` | none |
| hold | `more-info` | — |
| double tap | none | — |

## Edge cases
- Missing or unknown entity → **unavailable**; a domain other than `light` → **error**, not a silent fallback. [CRD-LIGHT-001]
- `supported_color_modes` is `onoff` only → only power and status; `brightness` only → plus the slider. [CRD-LIGHT-003]
- `min_/max_color_temp_kelvin` missing → 2000–6500 K. `hs_color` missing while in colour mode → no hue is active.
- Brightness 1–255 maps to 1–100 % and back with rounding; a light that reports `brightness: 0` while `on` shows 1 %. While `off`, `brightness` is null: the slider rests at its minimum, inactive. [CRD-LIGHT-006]
- Dragging: the slider follows the finger locally and sends at most one `light.turn_on` per throttle interval, then the last value on release (PERF-005). [CRD-LIGHT-006]
- Command accepted but the entity never changes: **error** after 15 s, then back to the real state on the next update. [CRD-LIGHT-005]
- `background` with an `entity` source: the card also watches that entity. [CRD-LIGHT-013]
- A light in a mode that is neither temperature nor colour (`white`, `brightness`, `onoff`): no swatch is active.

## Accessibility and texts [A11Y-004, I18N-003]
Switch: `role="switch"` with `aria-checked`. Slider: `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext` ("60 %"), arrow keys change by 1 and Page keys by 10. Each swatch row: `role="radiogroup"` with a label; each swatch `role="radio"` with `aria-checked` and an accessible name ("2700 K", "hue 45°"). State text is read as part of the card's name. [CRD-LIGHT-015]

| Key | English |
|---|---|
| `card.light.name` | Light |
| `light.unsupported` | unsupported entity type: {domain} |
| `light.no_response` | no response from {name} |
| `light.failed` | command failed: {message} |
| `light.on_percent` | on · {percent} % |
| `light.brightness` | brightness |
| `light.temperature` | colour temperature |
| `light.hue` | colour |
| `light.kelvin` | {kelvin} K |
| `light.hue_degrees` | hue {degrees}° |

`state.on`, `state.off`, `state.pending` and `state.unavailable` already exist. The other four languages are added at C.4.

## Requirements [MET-045]
Defined at C.1 in `requirements/cards/light.yaml` (IDs `CRD-LIGHT-NNN`, CLAUDE.md §16) and approved **by ID** at G1; the tests of C.4 and C.5 name these IDs.

| ID | Statement (shall) | Priority | Verification |
|---|---|---|---|
| CRD-LIGHT-001 | support the domain `light`; error state "unsupported entity type" for any other; unavailable for a missing entity | must | test |
| CRD-LIGHT-002 | read on/off and brightness, command through `light.toggle` and `light.turn_on` (`brightness_pct`, `color_temp_kelvin`, `hs_color`) | must | test |
| CRD-LIGHT-003 | show brightness, temperature and hue only for what `supported_color_modes` allows | must | test |
| CRD-LIGHT-004 | view-model: `power`, `status`, `title`, `icon` and the supported ones of `brightness`, `temperature`, `hue`; backdrop through the context | must | test |
| CRD-LIGHT-005 | states off, on, pending, unavailable, error; local feedback < 100 ms; 15 s no-response timeout is one-shot | must | test |
| CRD-LIGHT-006 | brightness: 1–100 %, mapping to 0–255, local while dragging, calls throttled, last value on release | must | test |
| CRD-LIGHT-007 | five temperature presets and eight hue presets; the active one follows `color_mode` | must | test |
| CRD-LIGHT-008 | brightness and colour controls are drawn but inactive while the light is off, unavailable or in error | must | test |
| CRD-LIGHT-009 | default gestures tap `toggle`, hold `more-info`, double tap `none`; a gesture on a control belongs to it | must | test |
| CRD-LIGHT-010 | supports `background`; only name and state sit on the scrim; content never depends on the image | must | test |
| CRD-LIGHT-011 | `frame: none`: all states distinguishable and focus visible without chrome | must | test |
| CRD-LIGHT-012 | sizes S, M, L, `getGridOptions`, touch targets ≥ 44 px | must | test |
| CRD-LIGHT-013 | watch only the light (and the background entity); an unrelated change does not re-render | must | test |
| CRD-LIGHT-014 | name and icon defaults, `mdi:` fallback | should | test |
| CRD-LIGHT-015 | roles and accessible names of switch, slider and swatches | must | test |

## Decisions for G1
- **D1 — swatches are content.** A swatch's colour is the value being chosen (a hue, a white), like a camera image, not skin; the composition turns the preset's value into the `--nh-swatch` property of the part. No other literal colour is used (STY-012). [CRD-LIGHT-007]
- **D2 — controls are inactive while off.** Brightness and colour stay in place (no layout jump) but do not operate; the household switches the light on first. The alternative, "touching a control turns the light on" as HA's own dialog does, is a logic change only. [CRD-LIGHT-008]
- **D3 — presets, no saturation, no continuous strip.** "Temperature and hue" (owner, 2026-12-07) is read as a few presets of each, at full saturation, using the Neumorphic `swatch-row` as it is. A continuous hue / temperature strip you can drag, or a saturation choice, needs a new draggable part and a new case of the `color` control in every style (CTL-006, CTL-007): a later change, not this card. [CRD-LIGHT-007]
- **D4 — 15 s no-response timeout** as the Entity Tile (its value is still to be checked on the tablet). [CRD-LIGHT-005]
- **D5 — no effects, scenes, white-channel or xy picking** in this version. A colour light that reports `rgb`, `rgbw`, `rgbww` or `xy` is driven only through `hs_color`.

## HA test pack (C.6) [MET-024, HST-007, PERF-004]
Run with the owner on the PC, then on the wall tablet and a phone. Tick each line when it passes; a failure goes back to C.5 on this branch.

**Install the branch bundle.** The integration serves `custom_components/nh/www/nh.js` with a fixed `?v=0.0.1`: replace that file in `/config/custom_components/nh/www/` with the one from this branch (`card/light`, raw file on GitHub), restart nothing, and clear the frontend cache (browser: hard refresh; companion app: Settings → Companion app → Debugging → Reset frontend cache). Do it again if you swap back to `main`.

**Test entities.** A real light that does temperature and colour works for the full case (or add `demo:` to `configuration.yaml` for `light.bed_light`, `light.ceiling_lights`…). These three template lights cover the rest (`configuration.yaml`, then restart); if your HA version names a key differently, tell me:

```yaml
input_boolean:
  nh_test_light:
  nh_test_light_dim:
input_number:
  nh_test_light_level: { min: 0, max: 255, step: 1, initial: 153 }
template:
  - light:
      - name: NH test light on/off          # on/off only: no slider, no colour
        unique_id: nh_test_light_onoff
        state: "{{ is_state('input_boolean.nh_test_light', 'on') }}"
        turn_on:  { action: input_boolean.turn_on,  target: { entity_id: input_boolean.nh_test_light } }
        turn_off: { action: input_boolean.turn_off, target: { entity_id: input_boolean.nh_test_light } }
      - name: NH test light dimmable        # brightness only
        unique_id: nh_test_light_dim
        state: "{{ is_state('input_boolean.nh_test_light_dim', 'on') }}"
        level: "{{ states('input_number.nh_test_light_level') | int(0) }}"
        set_level: { action: input_number.set_value, target: { entity_id: input_number.nh_test_light_level }, data: { value: "{{ brightness }}" } }
        turn_on:  { action: input_boolean.turn_on,  target: { entity_id: input_boolean.nh_test_light_dim } }
        turn_off: { action: input_boolean.turn_off, target: { entity_id: input_boolean.nh_test_light_dim } }
      - name: NH test light silent          # never answers: the 15 s no-response error
        unique_id: nh_test_light_silent
        state: "{{ false }}"
        turn_on: []
        turn_off: []
```

**Panel host** (`/config/nh-layout.yaml`; reload the panel). Replace `light.your_light` with a light that has brightness, temperature and colour:

```yaml
material: neumorphic
views:
  - id: test
    title: Light
    slots:
      - { card: nh-light, entity: light.your_light, size: s }
      - { card: nh-light, entity: light.your_light, size: m }
      - { card: nh-light, entity: light.your_light, size: l }
      - { card: nh-light, entity: light.nh_test_light_on_off, size: l }
      - { card: nh-light, entity: light.nh_test_light_dimmable, size: l }
      - { card: nh-light, entity: light.nh_test_light_silent, size: m, name: Silent }
      - { card: nh-light, entity: light.your_light, size: m, frame: none }
      - { card: nh-light, entity: light.your_light, size: l, frame: none }
      - { card: nh-light, entity: light.your_light, size: m, background: { area: <an area with a picture> } }
      - { card: nh-light, entity: light.your_light, size: l, background: { entity: <a camera>, refresh: 30 } }
```

**Lovelace host:** a Sections dashboard with the same cards as `type: custom:nh-light` (same keys), `material: neumorphic` on one of them.

**Checks** (both hosts unless stated; light and dark: Profile → Theme):
- [ ] S, M, L render at their size (about 300, 300 and 320 px wide); the name truncates, the controls never do; L fits a narrow column.
- [ ] Switch: tap on the switch and on the body: one toggle each, the switch moves at once (record the screen, count frames: under 100 ms to the first visible change, PERF-004). Hold on the body opens more-info; the next tap still works.
- [ ] Slider: drag follows the finger with no lag (60 fps); the light changes while dragging (calls about every 150 ms) and the last value arrives on release; never goes below 1 %; the left and right arrow keys step it.
- [ ] Temperature and colour swatches (L): one tap changes the light; the chosen swatch becomes active at once and stays active when HA confirms; a tap on the already-active swatch does nothing. A white-ish colour shows the nearest hue as active (accepted at G3).
- [ ] Only what the light can do is drawn: the on/off test light has no slider and no swatches (the well says "on"); the dimmable one only the slider.
- [ ] Off and unavailable (set a real light unavailable in Developer tools → States): the slider and swatches stay in place, in their inactive look, and tapping them does nothing; turning the light back on makes them live with no jump.
- [ ] `NH test light silent`: after the tap the tile shows pending, after 15 s "no response from Silent" with the badge on the switch only, the switch stays 44 px wide; a state change clears it.
- [ ] Swatches: the pale ones (warm white, cool white) are visible on the surface thanks to the ring, in light and dark.
- [ ] `frame: none`: off, on and unavailable stay readable and distinguishable on the dashboard background in both modes; keyboard focus is visible.
- [ ] Keyboard: Tab reaches the switch, the slider and every swatch; Space or Enter works; the slider answers the arrows.
- [ ] Non-admin user: the tile works as for an admin.
- [ ] Background from an area picture and from a camera (M and L): the image fades in, name and state stay readable, the controls stay on the surface, no blur, the camera makes one request per `refresh` interval and none while the view is not open (network tab: PERF-009, PERF-016).
- [ ] Phone: S and M fit and the swatches are easy to hit with a thumb.
- [ ] Both hosts in both modes look like the showcase (`styles/neumorphic/screenshots/cards/light-*.png`).

**Measures for the budgets (CLAUDE.md §14.1, NH alone).** On the tablet, record the screen at 60 fps while tapping the switch ten times in each host and count the frames to the first visible change; drag the slider for ten seconds and note any stutter; open the view cold three times and note how long until it is usable. Put the numbers in `docs/benchmarks.md` (device, NH panel, NH Lovelace). The GlassHome comparison is not part of this test (PERF-011): it is one run after the first two cards, which this card completes, so Claude proposes it next.

## Gates
- [x] G1 spec and requirements approved (by ID) [MET-019] — owner's ok 2026-12-07, D1–D5 as written
- [x] G2 mockups approved — neumorphic [x] (boards published 2026-12-07; owner's ok 2026-12-07, with the swatch ring) (also with `frame: none`; with no image, bright and dark fixture) [MET-020]
- [x] G3 logic tests green (each test named `[ID] …`) [MET-022]
- [x] G4 visual tests green (each test named `[ID] …`) — neumorphic [x] (`frame: none` readable; both fixtures; real tiles match the approved mockup under 5%; owner's ok 2026-12-07) [MET-023]
- [x] G5 HA test passed — neumorphic [x] (NH budgets only until the GlassHome run, PERF-011) [MET-024] — owner's ok 2026-12-07 (answer "Ok" to the test pack; which devices and hosts he covered was not stated)
