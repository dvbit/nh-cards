# Entity Tile [MET-007]

- **Checklist row:** F1
- **Type:** `custom:nh-entity-tile` (panel: `nh-entity-tile`)
- **Styles of the card:** all (`"*"`; today Neumorphic) — in `catalog.json` since A.2, unchanged. [STY-017]

## Purpose
Lets the household see and switch one on/off entity — a switch, a boolean, a light, a lock — from one tile, with the lock always behind a confirmation. [CRD-ENTITYTILE-001]

## Domains and entities
| Domain | Read | Control | Notes |
|---|---|---|---|
| `switch`, `input_boolean` | `on` / `off` | `<domain>.toggle` | |
| `light` | `on` / `off` | `light.toggle` | on/off only: brightness and colour belong to the Light card (F2) |
| `lock` | `locked`, `unlocked`, `locking`, `unlocking`, `jammed`, `open`, `opening` | `lock.lock` / `lock.unlock` | **always confirmed** (SEC-002); `on` means **locked** (see decision D1) |
| any other domain | — | — | **error** state: "unsupported entity type: <domain>" |

## Configuration (identical in every style)
```yaml
type: custom:nh-entity-tile
entity: lock.front_door
name: Front door        # optional
icon: mdi:door          # optional
size: m                 # s | m | l
frame: default
background:
  area: hall
```
| Field | Type | Default | Required | Notes |
|---|---|---|---|---|
| `entity` | entity id | — | yes | one of the domains above |
| `name`, `icon`, `size`, `material` | common | see below | no | `name` → `friendly_name` → entity id; `icon` → the entity's `icon` → a domain default [CRD-ENTITYTILE-013] |
| `frame` | `default` \| `none` | `default` | no | common field, supported by every style (CLAUDE.md §6.4) |
| `background` | see docs/01-architecture.md | — | no | **supported** (owner, 2026-12-07); never required |
| `tap_action` | action | `toggle` (lock: `more-info`) | no | |
| `hold_action` | action | `more-info` (lock: `none`) | no | for a lock the hold gesture belongs to the ConfirmGate on the control |
| `double_tap_action` | action | `none` | no | |
| `confirm` | `none` \| `tap` \| `hold` \| `pin` | `none` (lock: `hold`, or `pin`) | no | may **raise** the confirmation of any entity; it can never lower a lock's [CRD-ENTITYTILE-006] |

## States
| State | Condition | Notes |
|---|---|---|
| off | `off`; lock `unlocked` or `open` | |
| on | `on`; lock `locked` | |
| pending | the command was sent and the state has not changed yet; lock `locking`, `unlocking`, `opening` | shown locally within 100 ms of the tap (PERF-004), before HA answers |
| unavailable | entity missing, `unavailable` or `unknown` | the control is not operable |
| error | invalid config, unsupported domain, no state change within 15 s of a command, exception | message from i18n; error isolated to this card |

Lock `jammed` is **not** a sixth state: the card keeps `off`/`on` from the last known lock position, the `state` control's tone is `alarm`, and the text says "jammed". [CRD-ENTITYTILE-004, CRD-ENTITYTILE-005]

## View-model (semantic controls) [CTL-001]
| Name | Control | Possible cases | Source (attribute / service) | Confirm |
|---|---|---|---|---|
| power | toggle | default | `state` / `<domain>.toggle`, `lock.lock`, `lock.unlock` | none; lock: `hold`, or `pin` when the entity has `code_format` |
| status | state | default | `state`, `friendly` text, tone `on` / `off` / `alarm` / `unavailable` | none |
| keypad | keypad | lock that asks for a code (`code_format` or `confirm: pin`) only | `code_format` / `lock.lock`, `lock.unlock` with `code` | the code goes straight to the service, never stored (SEC-003) |

Plus the non-control fields `title` and `icon`. The `backdrop` control is not part of this view-model: the common `background` field resolves it and the composition receives it through its context (ARC-015). No other control: the card stays small. [CRD-ENTITYTILE-003]

## Compositions per style [CTL-005]
Proposed here, drawn and approved at C.2. One subsection per style of the card; bold = differs from the style's default map.

### neumorphic
Drawn on the style's canvas «NH Neumorphic mockups» (boards "Entity Tile, light / dark", C.2); this section follows the drawing.

| Control | Part | Sizes where it appears |
|---|---|---|
| power | `switch` (**lock: `confirm-hold`; with a code: `keypad`**) | S, M, L |
| status | `well` | M, L (S: the state shows through the switch and the icon) |
| backdrop | `backdrop-frame` | M, L |

- **S:** one row — icon, name, switch (lock: a short `confirm-hold`, "Unlock" / "Lock"). Needs about **300 px** of width for a name like "Front door" to fit.
- **M:** switch — icon and name on top; state well and switch below. Lock — icon, name and state well on top; a full-width `confirm-hold` ("Hold to unlock" / "Hold to lock") below.
- **L:** as M; without an image the state is read large (`hero` type). With an image: `backdrop-frame` (150 px) carries name and state on the scrim; icon and control stay on the surface below it. A lock with `code_format` swaps the content for `keypad` (display, 3×4 keys) and a cancel key; the tile is about 340 px tall.
- **With a background at M and L:** name and state move from the tile into the scrim caption; no image (loading, missing, failed) leaves a flat sunken frame with the name, never an empty tile. [CRD-ENTITYTILE-009]
- **Added at C.5 (not in the drawing, flagged to the owner at G4):** (1) the flat frame shown while the image loads or is missing also says the **state** next to the name, because the state must not depend on the image (STY-023); (2) a lock with a code shows a plain `key` ("Enter the code") in place of the gate: at **L** it opens the keypad in the tile, at **S** and **M** it opens more-info (D4); (3) the icon: the domain defaults are drawn by the style (`mdi:toggle-switch`, `mdi:toggle-switch-outline`, `mdi:lightbulb`, `mdi:lock` / `mdi:lock-open-variant` when unlocked, `mdi:help-circle`); any other `mdi:` name is given to HA's `<ha-icon>` and falls back to the plain help glyph when it does not exist. [CRD-ENTITYTILE-009, CRD-ENTITYTILE-013]
- **Gestures on the tile body:** tap, hold and double tap run the configured actions (`src/core/gestures.ts`); a gesture that starts on a control belongs to the control. A plain `toggle` goes through the view-model (pending at once); a lock's `more-info` is not gated; anything else on a gated control waits for the gate. [CRD-ENTITYTILE-008, SEC-002]
- **Exception to the map:** the lock replaces `switch` by `confirm-hold` (the map's part for `confirm: hold`) and `keypad` for `pin`; this is the style's own ConfirmGate, not an ad-hoc part. [SEC-002, CRD-ENTITYTILE-006]
- **Decided at G2:** in the error state only the control (switch, `confirm-hold`) carries the "!" badge; the state well shows the alarm tone without a badge. [CRD-ENTITYTILE-004]

## Frame and backdrop [STY-015, STY-033]
- **`frame: none`:** the switch / `confirm-hold` carries its own on/off look, and the icon and the state text carry the accent, so on, off, pending, unavailable and error stay distinguishable with no border, surface or shadow; focus is the part's outline. [CRD-ENTITYTILE-010]
- **Supports `background`:** yes (owner, 2026-12-07). [STY-022]
- **Default source:** none (the tile is not a room card).
- **Drawn over the image, per style:** only the **name and the state text**, on the style's `scrim`. The control (switch, `confirm-hold`, keypad) stays on the tile's `surface`, outside the image. [CRD-ENTITYTILE-009]
- **Treatment exceptions:** none: every style's `backdrop-treatment` is used as it is.
- Readability on the bright and dark fixtures is checked at G2 and G4, with and without `frame: none` (docs/02-styles.md § 5). [A11Y-006, A11Y-007]

## Actions
| Gesture | Default | Confirm |
|---|---|---|
| tap | `toggle` (lock: `more-info`) | the toggle gate for a lock; none otherwise |
| hold | `more-info` (lock: the ConfirmGate on the control) | — |
| double tap | none | — |

## Edge cases
- Missing or unknown entity → **unavailable**; domain not in the table → **error**, not a silent fallback. [CRD-ENTITYTILE-001]
- Lock with a wrong or empty code: the service error surfaces as **error** with the HA message; the code is never kept. [CRD-ENTITYTILE-007]
- Long names truncate with an ellipsis and the full name stays in `aria-label`.
- A `light` that is `on` with brightness is simply `on`; the card never shows brightness.
- `background` with an `entity` source: the card also watches that entity. [CRD-ENTITYTILE-012]
- Command accepted but the state never changes: **error** after 15 s, then back to the entity's real state on the next update. [CRD-ENTITYTILE-004]

## Accessibility and texts [A11Y-004, I18N-003]
Switch: `role="switch"` and `aria-checked`; `confirm-hold`: role and instruction as in the part (SEC-002); keypad: its own roles; state text is read as part of the name. [CRD-ENTITYTILE-014]

| Key | English |
|---|---|
| `card.entity-tile.name` | Entity Tile |
| `entity-tile.unsupported` | unsupported entity type: {domain} |
| `entity-tile.no_response` | no response from {name} |
| `entity-tile.failed` | command failed: {message} |
| `state.locked` | locked |
| `state.unlocked` | unlocked |
| `state.jammed` | jammed |
| `state.locking` | locking… |
| `state.unlocking` | unlocking… |
| `state.open` | open |
| `state.opening` | opening… |
| `confirm.lock` | hold to lock |
| `confirm.unlock` | hold to unlock |
| `confirm.enter_code` | enter the code |
| `confirm.unlock_short` | Unlock |
| `confirm.lock_short` | Lock |
| `keypad.clear` | clear |
| `keypad.enter` | enter |
| `keypad.display` | code entered |
| `keypad.cancel` | cancel |

## Decisions for G1
- **D1 — lock polarity.** `on` = **locked**, so the accent colour means "secured" and `jammed` / `unlocked` read as the calmer / alarming ones through the tone. The opposite (`on` = unlocked, as HA's lock binary sensors do) is possible; it changes only the logic and the mockups. [CRD-ENTITYTILE-002]
- **D2 — both directions confirmed.** SEC-002 says locks are always confirmed; I read it literally, so **locking too** needs the hold. Relaxing locking later is a requirement change, not a config option. [CRD-ENTITYTILE-006]
- **D3 — 15 s no-response timeout** is a proposed value, to be checked on the tablet at C.6. [CRD-ENTITYTILE-004]
- **D4 — keypad in the tile** (size L, lock with `code_format`): at S and M the tap opens HA's more-info instead. Drawn at C.2 as a tall L tile (about 340 px), kept at G2; the alternative, a sheet over the panel, belongs to the panel elements that come later.

## Requirements [MET-045]
Defined in `requirements/cards/entity-tile.yaml` and approved **by ID** at G1; the tests of C.4 and C.5 name these IDs.

| ID | Statement (shall) | Priority | Verification |
|---|---|---|---|
| [CRD-ENTITYTILE-001] | support `switch`, `input_boolean`, `light` (on/off) and `lock`; any other domain → error state | must | test |
| [CRD-ENTITYTILE-002] | read `on` from `on` (lock: `locked`) and call `<domain>.toggle`, `lock.lock`, `lock.unlock` | must | test |
| [CRD-ENTITYTILE-003] | expose only `power` (toggle), `status` (state), `title`, `icon` and, for a pin lock, `keypad`; backdrop through the context | must | test |
| [CRD-ENTITYTILE-004] | derive off / on / pending / unavailable / error as in the States table, incl. the 15 s no-response | must | test |
| [CRD-ENTITYTILE-005] | map lock `locking`, `unlocking`, `opening` to pending and `jammed` to tone `alarm` | must | test |
| [CRD-ENTITYTILE-006] | confirm every lock command: `hold`, or `pin` with `code_format`; config `confirm` can raise but never lower it | must | test |
| [CRD-ENTITYTILE-007] | pass the code straight to the service and never store, log or put it in the view-model | must | test |
| [CRD-ENTITYTILE-008] | default gestures as in Actions (lock: tap = more-info, hold on the control = ConfirmGate) | must | test |
| [CRD-ENTITYTILE-009] | draw only name and state text over the image; controls on `surface`; complete without it | must | test |
| [CRD-ENTITYTILE-010] | keep all five states distinguishable with `frame: none` | must | test |
| [CRD-ENTITYTILE-011] | offer sizes S, M, L with every target ≥ 44 px | must | test |
| [CRD-ENTITYTILE-012] | watch only its entity (and the background entity), so an unrelated change does not re-render it | must | test |
| [CRD-ENTITYTILE-013] | resolve `name` and `icon` from config, then the entity, then a domain default | should | test |
| [CRD-ENTITYTILE-014] | give each part its ARIA role and a name that includes the state | must | test |

## HA test pack (C.6) [MET-024, HST-007, PERF-004]
Run with the owner on the wall tablet, then on a phone. Tick each line when it passes; a failure goes back to C.5 on this branch.

**Install the branch bundle.** The integration serves `custom_components/nh/www/nh.js` with a fixed `?v=0.0.1`, so replace that file in `/config/custom_components/nh/www/` with the one from this branch (`card/entity-tile`), restart nothing, and clear the app's frontend cache (companion app: Settings → Companion app → Debugging → Reset frontend cache; browser: hard refresh).

**Test entities** (`configuration.yaml`, then restart; real entities work as well):

```yaml
input_boolean:
  nh_test_lock_state:
  nh_test_lock_pin_state:
template:
  - switch:
      - name: NH test switch            # answers: toggles an input_boolean
        unique_id: nh_test_switch
        state: "{{ is_state('input_boolean.nh_test_lock_state', 'on') }}"
        turn_on:  { action: input_boolean.turn_on,  target: { entity_id: input_boolean.nh_test_lock_state } }
        turn_off: { action: input_boolean.turn_off, target: { entity_id: input_boolean.nh_test_lock_state } }
      - name: NH test silent switch     # never answers: the 15 s no-response error
        unique_id: nh_test_silent
        state: "{{ false }}"
        turn_on: []
        turn_off: []
  - lock:
      - name: NH test lock
        unique_id: nh_test_lock
        state: "{{ is_state('input_boolean.nh_test_lock_state', 'on') }}"
        lock:   { action: input_boolean.turn_on,  target: { entity_id: input_boolean.nh_test_lock_state } }
        unlock: { action: input_boolean.turn_off, target: { entity_id: input_boolean.nh_test_lock_state } }
      - name: NH test lock with code
        unique_id: nh_test_lock_pin
        code_format: "^\\d{4}$"
        state: "{{ is_state('input_boolean.nh_test_lock_pin_state', 'on') }}"
        lock:   { action: input_boolean.turn_on,  target: { entity_id: input_boolean.nh_test_lock_pin_state } }
        unlock:                          # the code is 1234; any other code is rejected with an error
          - if: "{{ code | default('') != '1234' }}"
            then: [ { stop: "Wrong code", error: true } ]
          - { action: input_boolean.turn_off, target: { entity_id: input_boolean.nh_test_lock_pin_state } }
```

If your HA version has no `code_format` on template locks, use any real lock that asks for a code and tell me.

(One switch and one lock share a helper, which is fine for the test; the two switches and two locks differ only in how they answer.)

**Panel host** (`/config/nh-layout.yaml`; reload the panel):

```yaml
material: neumorphic
views:
  - id: test
    title: Entity Tile
    slots:
      - { card: nh-entity-tile, entity: switch.nh_test_switch, size: s }
      - { card: nh-entity-tile, entity: switch.nh_test_switch, size: m }
      - { card: nh-entity-tile, entity: switch.nh_test_switch, size: l }
      - { card: nh-entity-tile, entity: switch.nh_test_silent, size: m, name: Silent }
      - { card: nh-entity-tile, entity: lock.nh_test_lock, size: s }
      - { card: nh-entity-tile, entity: lock.nh_test_lock, size: m }
      - { card: nh-entity-tile, entity: lock.nh_test_lock, size: l }
      - { card: nh-entity-tile, entity: lock.nh_test_lock_with_code, size: m }
      - { card: nh-entity-tile, entity: lock.nh_test_lock_with_code, size: l }
      - { card: nh-entity-tile, entity: switch.nh_test_switch, size: m, frame: none }
      - { card: nh-entity-tile, entity: lock.nh_test_lock, size: m, frame: none }
      - { card: nh-entity-tile, entity: switch.nh_test_switch, size: m, background: { area: <an area with a picture> } }
      - { card: nh-entity-tile, entity: lock.nh_test_lock, size: l, background: { entity: <a camera>, refresh: 30 } }
```

**Lovelace host:** a Sections dashboard with the same cards as `type: custom:nh-entity-tile` (same keys), `material: neumorphic` on one of them.

**Checks** (both hosts unless stated; light and dark: Profile → Theme → dark/light):
- [ ] S, M, L render at their size; no card breaks the others; the name truncates, the control never does.
- [ ] Switch: tap on the switch and on the body: one toggle each, the switch moves at once (record the screen, count frames: under 100 ms to the first visible change, PERF-004).
- [ ] `NH test silent switch`: after the tap the tile shows pending, and after 15 s "no response from Silent" with the badge on the switch only; a state change clears it.
- [ ] Switch hold (about half a second) on the body opens more-info; the next tap still works.
- [ ] Lock: tap on the body opens more-info and does **not** lock; the gate needs the hold (about 0.8 s) and only then calls the service; released early, nothing happens; labels "Hold to unlock" / "Hold to lock" and short ones at S.
- [ ] Lock with code, L: the key opens the keypad inside the tile; 1234 and Enter unlock; a wrong code shows HA's "Wrong code" error once; the code is not visible anywhere afterwards. At S and M the key opens more-info.
- [ ] Developer tools → States → set `lock.nh_test_lock` to `jammed`, `locking`, `unlocking`, `open`, `unavailable`: the tile follows (alarm tone, pending, unavailable).
- [ ] Non-admin user: the tile works as for an admin, the lock still needs the gate (hiding is not protection, SEC-004).
- [ ] `frame: none`: every state stays readable on the dashboard background in light and dark, focus is visible with a keyboard.
- [ ] Keyboard: Tab reaches the switch / the gate / the keypad; Space or Enter works; **can a keyboard user reach a lock's more-info?** (deferred from G4: write down what we find).
- [ ] Background from an area picture and from a camera: the image fades in, name and state stay readable, no blur, the camera makes one request per `refresh` interval (check the network tab or HA's access log: PERF-009, PERF-016) and none while the view is not open.
- [ ] Phone: S and M fit, targets are easy to hit.
- [ ] Both hosts in both modes: the pictures look like the showcase (`styles/neumorphic/screenshots/cards/`).

**Measures for the budgets (CLAUDE.md §14.1, NH alone).** On the tablet, record the screen at 60 fps while tapping the switch ten times in each host and count the frames to the first visible change; open the view cold three times and note how long until it is usable. Put the numbers in the first row of `docs/benchmarks.md` (device, NH panel, NH Lovelace). The GlassHome comparison is not part of this test: the owner deferred it to one run after the first two cards (PERF-011).

## Gates
- [x] G1 spec and requirements approved (by ID) — owner, 2026-12-07; D1–D4 accepted as proposed [MET-019]
- [x] G2 mockups approved — neumorphic [x] (owner, 2026-12-07: "go with your recommendations") (also with `frame: none`; no image, bright and dark fixture) [MET-020]
- [x] G3 logic tests green (each test named `[ID] …`) [MET-022] — owner's ok 2026-12-07, with the CRD-ENTITYTILE-003 amendment
- [x] G4 visual tests green (each test named `[ID] …`) — neumorphic [x] (`frame: none` readable; both fixtures) [MET-023] — owner's ok 2026-12-07 ("Go"): the three additions of C.5, the 5% threshold, the keyboard check deferred to C.6
- [x] G5 HA test passed — neumorphic [x] (NH budgets only; the GlassHome run is after two cards, PERF-011) [MET-024] — owner's ok 2026-12-07 ("All ok on tablet"): panel and Lovelace, light and dark
