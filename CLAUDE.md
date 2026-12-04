# NH Cards — project rules

NH is a **full-screen Home Assistant panel** (primary) whose building blocks also ship as **Lovelace cards** (secondary). Both hosts share the same logic, compositions and skin (§13).

## 0. How Claude works in this project
1. At the start of every session Claude has this file (it loads automatically with the repository) and reads **`STATUS.md` first, then only the files and sections `STATUS.md` lists** under "Read for this step"; then it **proposes** the next step following `docs/04-procedure.md`, in the format "Where we are / Done / I propose / Need from you / Gate".
2. Claude does not change files before the owner answers the proposal, does not pass a gate without an explicit "ok", and never works on more than one element at a time.
3. At the end of each step Claude updates `STATUS.md` — including "Next action" and "Read for this step" for the next one (see `docs/04-procedure.md` § 1) — and `CHECKLIST.md` when a gate is passed, commits on the element's branch and proposes the next step.
4. The work lives in the GitHub repository according to `docs/05-github.md`: one branch per element, one commit per step, a pull request at closing, **merge by the owner only**.

These rules bind every change, made by hand or by Claude.
If a request contradicts them, say so before proceeding and propose how to stay compliant.
Details live in `docs/`; this file holds what is not up for debate.

## 1. Three layers: logic, composition, skin
| Layer | Decides | Where | How many |
|---|---|---|---|
| **Logic** | entities, config, states, actions, a view-model made of **semantic controls** | `src/cards/<card>/logic.ts` | one per card |
| **Composition** | which parts, where, how they change by size; which part draws each control | `styles/<style>/cards/<card>.ts` | one per card **per style** |
| **Skin** | colours, shadows, radii, typography, sizes | `styles/<style>/tokens.json` + `parts.css` | one per style |

1. Logic knows nothing about styles: `if (style === …)` is forbidden in `src/`. Every difference between styles lives in the style's folder.
2. A composition uses **only** the card's view-model and the parts of its own style. It does not call HA services and does not read `hass` directly.
3. Literal colours, shadows, radii, fonts and sizes are forbidden in `src/` and in compositions: only `var(--nh-…)` and structural layout.
4. The style is chosen with `material: <style>`; a card's YAML config is **identical in every style the card exists in** (§12).
5. Logic, controls, compositions and skin are **host-independent**: `src/cards/`, `src/controls/` and `src/panel/` import nothing from Lovelace or from HA's frontend; they work from a minimal HA state interface. Only `hosts/` knows where it is mounted.

## 2. Token contract (the skin)
1. Every style provides **all** keys of `tokens/contract.json`, in light and dark where required. `scripts/build-tokens.mjs` must pass.
2. Names are **semantic** (`surface`, `elevation-pressed`), never specific to one style. The mapping to the Design System lives in `styles/<style>/SOURCE.md`.
3. A new token enters the contract only if it has a sensible value in **every** existing style.
4. Every style also ships a **Home Assistant theme**, `styles/<style>/theme.yaml`, generated from its tokens through `tokens/ha-theme-map.json` and never edited by hand. It gives HA's own UI (sidebar, dialogs, native cards) the style's colours, radii, shadows and font — not its layout or parts — and sets `nh-material`.
5. The active style is resolved in this order: the card's `material` → the panel layout's `material` → the HA theme's `nh-material` → the first style in `styles/`.

## 3. Semantic controls and parts
1. Every card's view-model is made of controls from `controls/vocabulary.json` (`toggle`, `level`, `setpoint`, `mode-select`…). Logic says **what** is controlled, never **how** it is drawn.
2. Every control exposes all the fields of the vocabulary (range, steps, labels, options), so every style has what it needs for any representation.
3. Every style declares its **parts** and the **control → part** map in `styles/<style>/controls.json` (e.g., in two hypothetical styles: `mode-select` → a knob in one, an arc in the other; `level` with few steps → a scale in one, a row of keys in the other).
4. **Completeness:** every style maps every control and every case (`continuous`, `discrete-few`…). The script checks it.
5. The map is the style's **default**. A composition may use another part of the same style for a control if the choice is written in the card's spec.
6. A new control enters the vocabulary only together with its mapping in **every** style. A new part of a style is added to `controls.json`, `parts.css` and the Design System in the same change.

## 4. Mockups in Claude Design
1. Every style has **its own Design System** and its own **mockup canvas**.
2. A card's mockup in a style **is** its composition: it uses only the style's `nh-*` part classes and its `tokens.css` and `parts.css`. Ad-hoc CSS only to lay out the artboard.
3. Every card is drawn before it is written, for **every active style**, in all states (**off, on, pending, unavailable, error**), in sizes **S, M, L**, in **light and dark**, and in every case of the controls it uses (e.g. 3 speeds and 100 speeds).
4. If a mockup needs a part the style lacks, the part is added to the style (rule 3.6), not invented in the mockup.

## 5. Sources of truth
| What | Source of truth | Copies |
|---|---|---|
| Token values of a style | The style's Design System | `styles/<style>/tokens.json` → generated `tokens.css` and `theme.yaml` |
| Token contract, control vocabulary | `tokens/contract.json`, `controls/vocabulary.json` | "Mapping to Lovelace" section of every Design System |
| Parts and map of a style | `styles/<style>/controls.json` + `parts.css` | Design System components |
| A card's composition in a style | Approved mockup on the style's canvas | `styles/<style>/cards/<card>.ts` |
| Logic, config, actions | `src/` | — |
| Panel layout (views, slots, conditions) | the layout file (`nh-layout.yaml`) | — |

A change to a source of truth propagates to its copies **in the same change**.

## 6. Card contract
1. Every card is one custom element `nh-<name>` that works on its own given `hass` and its config; the panel places it in its layout, and the Lovelace adapter (`custom:nh-<name>`, `BaseCard`) adds the Lovelace API. Common config (`entity`/`entities`, `name`, `icon`, `size`, `material`, `tap_action`, `hold_action`, `double_tap_action`, `confirm`), schema validation, `watched()`, common states (**unavailable, pending, error** with error isolation), `getGridOptions()` S/M/L, `getStubConfig()`, editor generated from the schema.
2. `logic.ts` produces the view-model; the card element picks the composition of the active style and passes it the view-model. If the card is not available for the active style (`catalog.json`), it shows the **error** state with "card not available for <style>"; if it is available but the composition is missing, "composition missing for <style>". Never a silent fallback to another style.
3. Registration through `define()` (checks `customElements.get`), tag `nh-<name>`, parts `nh-<style>-<part>` when they are custom elements.

## 7. Actions and safety
1. Actions go through HA's native `hass-action` event; controls only call view-model functions.
2. **ConfirmGate is mandatory** (hold-to-confirm or PIN, the control's `confirm` field) for locks, alarm, gates, garage doors, outdoor `cover`s. Every style must represent it.
3. No PIN in plain text in config. The code is asked at runtime and goes straight to the service.
4. Sensitive actions for non-admins go through scripts that check `context.user_id`; hiding a card is not protection.

## 8. Layout
1. **Lovelace host:** sections, grid, views and conditional visibility are **native to HA**; container cards that replicate them are forbidden.
2. **Panel host:** NH's layout engine does it, driven by the layout file: views, slots, sizes and visibility conditions written in **HA's condition schema** (`state`, `numeric_state`, `user`, `screen`, `time`, `and`/`or`/`not`), so the same rules read the same in both hosts.
3. In both hosts, context (time of day, presence, alarm) is expressed with conditions on entities, never with logic inside cards.

## 9. Quality
1. **Accessibility** in every composition: contrast as per Design System, touch targets ≥ 44px, visible focus, ARIA consistent with the control (`aria-pressed`, `role="slider"`, `role="radiogroup"`…), `prefers-reduced-motion`.
2. **Languages**: the UI ships in **English, Italian, Spanish, German and French** (`i18n/<lang>.json`); the language follows the HA user, with English as fallback. Every UI text lives in the i18n files (never in templates) and must exist in **all five** languages; the script checks it. Code, identifiers, commits and documentation are in English.
3. **Performance**: no polling; WebSocket subscriptions with unsubscribe.
4. **Tests**: logic has view-model tests (all states and control cases); every composition has a visual test per style.

## 10. Definition of Done for a card
- [ ] spec in `docs/specs/<card>.md`, with view-model and controls used;
- [ ] the card's styles declared in `catalog.json` and in the spec;
- [ ] mockup approved for **every style of the card** (states × sizes × modes × cases);
- [ ] required parts present in every style (`controls.json`, `parts.css`, Design System);
- [ ] `logic.ts` with green tests;
- [ ] one composition for **every style of the card**, with a visual test;
- [ ] all new texts present in the five languages (en, it, es, de, fr);
- [ ] `build-tokens` passes;
- [ ] HA test passed in **both hosts** (panel and Lovelace), in every style of the card, light and dark;
- [ ] **showcase**: `showcase/<card>.html` for each style, screenshots generated with `npm run screenshots`, the card's row in every style README and in the comparison in the main README;
- [ ] **example**: `examples/<card>.yaml` and a section in `examples/dashboard-comparison.yaml`;
- [ ] `CHECKLIST.md` and `STATUS.md` updated; pull request opened and **merged by the owner**.

## 11. Maintenance
1. Every change updates `CHECKLIST.md` and `STATUS.md`.
2. Repository screenshots are generated only by `scripts/screenshots.mjs`, never by hand; main combinations only (size M; off, on, unavailable; light and dark).
3. Semver versions; changelog; distribution via HACS.
4. New style: `docs/02-styles.md` § "New style"; the style's showcase README; columns in the checklist and in the comparison; then a composition for every card already closed.

## 12. Exclusive cards
1. `catalog.json` says which styles each card exists in: `"*"` = all, a list = card **exclusive** to those styles. The script checks that every listed style exists.
2. An exclusive card still has shared logic in `src/cards/<card>/`: extending it to another style only means adding mockup and composition (Path C from C.2) and updating `catalog.json`.
3. An exclusive card speaks **only** its style's language: the style's tokens, parts and control map. A new part it needs enters the style in full (rule 3.6) and is reusable by every card of that style.
4. Making a card exclusive is decided at step C.1, written in the spec with the reason, and approved at G1.
5. Checklist and showcases show `—` for excluded styles; the comparison in the main README says "<style> only".

## 13. Hosts: panel first, cards too
1. **Panel host (primary):** a full-screen NH app registered as a Home Assistant panel by the custom integration `nh` (`custom_components/nh/`), which also serves the bundle and registers the Lovelace resource. `panel_custom` is acceptable only during development.
2. **Lovelace host (secondary):** every card is also available as `custom:nh-<name>` for ordinary HA dashboards.
3. **Panel elements** (navigation, header and status bar, views, room grid, sheets, wall-tablet mode) follow the three layers like cards: logic in `src/panel/`, one composition per style in `styles/<style>/panel/`, skin from the style's tokens. They are developed with Path C like cards.
4. The panel's layout is **configuration, not code**: `nh-layout.yaml` describes views (home, rooms from HA areas and floors, security, energy…), slots with cards and sizes, and conditions (§8.2). A UI editor comes later; YAML first.
5. Users and permissions are HA's: the panel shows what the HA user may see, and rule 7.4 still applies — hiding a view is not protection.
6. Performance and fidelity are measured in both hosts (§14).

## 14. Performance and fidelity
1. Budgets, checked at the gates and measured on the **slowest real target: the wall tablet**, in both hosts:

| Budget | Target | Checked at |
|---|---|---|
| Tap → visible feedback | < 100 ms, shown locally before HA confirms | G4 (tests) + G5 (device) |
| Drag (slider, arc, knob) | 60 fps; the value follows the finger locally; service calls throttled | G5 (device) |
| Unrelated state change | no re-render of the card (proven by a test) | G3 |
| Bundle size | budget fixed at A.2, checked on every pull request | every PR |
| Visual difference from the approved mockup | below the threshold fixed at G-B3 for the style | G4 |

2. Animations use only `transform` and `opacity`; heavy blur and large shadows are measured on the tablet before they are approved at G-B3.
3. **GlassHome benchmark:** GlassHome is installed temporarily as a Home Assistant add-on and compared side by side with NH on the wall tablet, with the same entities: once at G-A (baseline), and again after the first two cards are closed. Results go in `docs/benchmarks.md`.
4. If NH is noticeably slower or less smooth than GlassHome, Claude stops and proposes the fix before starting another card.

