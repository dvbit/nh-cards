# NH Cards — project rules

NH is a **full-screen Home Assistant panel** (primary) whose building blocks also ship as **Lovelace cards** (secondary). Both hosts share the same logic, compositions and skin (§13). [HST-001, HST-002]

## 0. How Claude works in this project
1. At the start of every session Claude has this file (it loads automatically with the repository) and reads **`STATUS.md` first, then only the files and sections `STATUS.md` lists** under "Read for this step"; then it **proposes** the next step following `docs/04-procedure.md`, in the format "Where we are / Done / I propose / Need from you / Gate". [MET-001]
2. Claude does not change files before the owner answers the proposal, does not pass a gate without an explicit "ok", and never works on more than one element at a time. [MET-002]
3. At the end of each step Claude updates `STATUS.md` — including "Next action" and "Read for this step" for the next one (see `docs/04-procedure.md` § 1) — and `CHECKLIST.md` when a gate is passed, commits on the element's branch and proposes the next step. [MET-003]
4. The work lives in the GitHub repository according to `docs/05-github.md`: one branch per element, one commit per step, a pull request at closing, **merge by the owner only**. [GH-003, GH-005, GH-006]

These rules bind every change, made by hand or by Claude. [MET-004]
If a request contradicts them, say so before proceeding and propose how to stay compliant.
Details live in `docs/`; this file holds what is not up for debate.

## 1. Three layers: logic, composition, skin
| Layer | Decides | Where | How many |
|---|---|---|---|
| **Logic** | entities, config, states, actions, a view-model made of **semantic controls** [ARC-001] | `src/cards/<card>/logic.ts` | one per card |
| **Composition** | which parts, where, how they change by size; which part draws each control [ARC-001] | `styles/<style>/cards/<card>.ts` | one per card **per style** |
| **Skin** | colours, shadows, radii, typography, sizes [ARC-001] | `styles/<style>/tokens.json` + `parts.css` | one per style |

1. Logic knows nothing about styles: `if (style === …)` is forbidden in `src/`. Every difference between styles lives in the style's folder. [ARC-002]
2. A composition uses **only** the card's view-model and the parts of its own style. It does not call HA services and does not read `hass` directly. [ARC-003]
3. Literal colours, shadows, radii, fonts and sizes are forbidden in `src/` and in compositions: only `var(--nh-…)` and structural layout. [STY-012]
4. The style is chosen with `material: <style>`; a card's YAML config is **identical in every style the card exists in** (§12). [ARC-004]
5. Logic, controls, compositions and skin are **host-independent**: `src/cards/`, `src/controls/` and `src/panel/` import nothing from Lovelace or from HA's frontend; they work from a minimal HA state interface. Only `hosts/` knows where it is mounted. [ARC-005]

## 2. Token contract (the skin)
1. Every style provides **all** keys of `tokens/contract.json`, in light and dark where required. `scripts/build-tokens.mjs` must pass. [STY-001]
2. Names are **semantic** (`surface`, `elevation-pressed`), never specific to one style. The mapping to the Design System lives in `styles/<style>/SOURCE.md`. [DOC-012, STY-002]
3. A new token enters the contract only if it has a sensible value in **every** existing style. [STY-003]
4. Every style also ships a **Home Assistant theme**, `styles/<style>/theme.yaml`, generated from its tokens through `tokens/ha-theme-map.json` and never edited by hand. It gives HA's own UI (sidebar, dialogs, native cards) the style's colours, radii, shadows and font — not its layout or parts — and sets `nh-material`. [STY-004]
5. The active style is resolved in this order: the card's `material` → the panel layout's `material` → the HA theme's `nh-material` → the first style in `styles/`. [STY-005]
6. `color.scrim` and `behavior.backdrop-treatment` are skin: they say **how** an image is shown. The image itself is never skin (§15). [STY-006]
7. `size.tile-border` is the width of the tile's border; **`0` is a valid value** (a style without a border). It also becomes HA's `ha-card-border-width` in the style's theme. [STY-007]

## 3. Semantic controls and parts
1. Every card's view-model is made of controls from `controls/vocabulary.json` (`toggle`, `level`, `setpoint`, `mode-select`…). Logic says **what** is controlled, never **how** it is drawn. [CTL-001]
2. Every control exposes all the fields of the vocabulary (range, steps, labels, options), so every style has what it needs for any representation. [CTL-002]
3. Every style declares its **parts** and the **control → part** map in `styles/<style>/controls.json` (e.g., in two hypothetical styles: `mode-select` → a knob in one, an arc in the other; `level` with few steps → a scale in one, a row of keys in the other). [CTL-003]
4. **Completeness:** every style maps every control and every case (`continuous`, `discrete-few`…). The script checks it. [CTL-004]
5. The map is the style's **default**. A composition may use another part of the same style for a control if the choice is written in the card's spec. [CTL-005]
6. A new control enters the vocabulary only together with its mapping in **every** style. A new part of a style is added to `controls.json`, `parts.css` and the Design System in the same change. [CTL-006, CTL-007]

## 4. Mockups in Claude Design
1. Every style has **its own Design System** and its own **mockup canvas**. [STY-008]
2. A card's mockup in a style **is** its composition: it uses only the style's `nh-*` part classes and its `tokens.css` and `parts.css`. Ad-hoc CSS only to lay out the artboard. [STY-009]
3. Every card is drawn before it is written, for **every active style**, in all states (**off, on, pending, unavailable, error**), in sizes **S, M, L**, in **light and dark**, and in every case of the controls it uses (e.g. 3 speeds and 100 speeds). It is also drawn with `frame: none` (§6.4): all states, size M, light and dark. [STY-010]
4. If a mockup needs a part the style lacks, the part is added to the style (rule 3.6), not invented in the mockup. [STY-011]

## 5. Sources of truth
| What | Source of truth | Copies |
|---|---|---|
| Token values of a style | The style's Design System [ARC-006] | `styles/<style>/tokens.json` → generated `tokens.css` and `theme.yaml` |
| Token contract, control vocabulary | `tokens/contract.json`, `controls/vocabulary.json` [ARC-006] | "Mapping to Lovelace" section of every Design System |
| Parts and map of a style | `styles/<style>/controls.json` + `parts.css` [ARC-006] | Design System components |
| A card's composition in a style | Approved mockup on the style's canvas [ARC-006] | `styles/<style>/cards/<card>.ts` |
| Logic, config, actions | `src/` [ARC-006] | — |
| Panel layout (views, slots, conditions) | the layout file (`nh-layout.yaml`) [ARC-006] | — |

A change to a source of truth propagates to its copies **in the same change**. [ARC-007]

## 6. Card contract
1. Every card is one custom element `nh-<name>` that works on its own given `hass` and its config; the panel places it in its layout, and the Lovelace adapter (`custom:nh-<name>`, `BaseCard`) adds the Lovelace API. Common config (`entity`/`entities`, `name`, `icon`, `size`, `material`, `frame` (§6.4), `background` (§15), `tap_action`, `hold_action`, `double_tap_action`, `confirm`), schema validation, `watched()`, common states (**unavailable, pending, error** with error isolation), `getGridOptions()` S/M/L, `getStubConfig()`, editor generated from the schema. [ARC-008, ARC-009, ARC-010, ARC-011]
2. `logic.ts` produces the view-model; the card element picks the composition of the active style and passes it the view-model. If the card is not available for the active style (`catalog.json`), it shows the **error** state with "card not available for <style>"; if it is available but the composition is missing, "composition missing for <style>". Never a silent fallback to another style. [ARC-012]
3. Registration through `define()` (checks `customElements.get`), tag `nh-<name>`, parts `nh-<style>-<part>` when they are custom elements. [ARC-013]
4. **Frame:** the common field `frame: default | none` is supported by **every style and every card**. `none` draws the card with **no border, no background and no shadow** (`size.tile-border`, `color.surface`, `elevation.tile` are not drawn): its content sits directly on what is behind it. The card element sets `data-frame` on its root; the style's tile draws the chrome only for `default` and `parts.css` must have a `[data-frame="none"]` rule (`build-tokens` checks it). With `frame: none`, state, tap feedback and focus must not depend on the chrome: they live in the content (icons, text, accent, outline). On the Lovelace host `BaseCard` does not let HA's own `ha-card` chrome show either. [HST-005, STY-013, STY-014, STY-015]

## 7. Actions and safety
1. Actions go through HA's native `hass-action` event; controls only call view-model functions. [SEC-001]
2. **ConfirmGate is mandatory** (hold-to-confirm or PIN, the control's `confirm` field) for locks, alarm, gates, garage doors, outdoor `cover`s. Every style must represent it. [SEC-002]
3. No PIN in plain text in config. The code is asked at runtime and goes straight to the service. [SEC-003]
4. Sensitive actions for non-admins go through scripts that check `context.user_id`; hiding a card is not protection. [SEC-004]

## 8. Layout
1. **Lovelace host:** sections, grid, views and conditional visibility are **native to HA**; container cards that replicate them are forbidden. [LAY-001]
2. **Panel host:** NH's layout engine does it, driven by the layout file: views, slots, sizes and visibility conditions written in **HA's condition schema** (`state`, `numeric_state`, `user`, `screen`, `time`, `and`/`or`/`not`), so the same rules read the same in both hosts. [LAY-002, LAY-006]
3. In both hosts, context (time of day, presence, alarm) is expressed with conditions on entities, never with logic inside cards. [LAY-003]
4. **Backgrounds:** on the Lovelace host a view's background is HA's own; NH only provides the cards' `background`. On the panel host views take `background` in the layout file (§13.4, §15). [LAY-004]

## 9. Quality
1. **Accessibility** in every composition: contrast as per Design System, touch targets ≥ 44px, visible focus, ARIA consistent with the control (`aria-pressed`, `role="slider"`, `role="radiogroup"`…), `prefers-reduced-motion`. [A11Y-001, A11Y-002, A11Y-003, A11Y-004, A11Y-005]
2. **Languages**: the UI ships in **English, Italian, Spanish, German and French** (`i18n/<lang>.json`); the language follows the HA user, with English as fallback. Every UI text lives in the i18n files (never in templates) and must exist in **all five** languages; the script checks it. Code, identifiers, commits and documentation are in English. [DOC-001, I18N-001, I18N-002, I18N-003, I18N-004]
3. **Performance**: no polling; WebSocket subscriptions with unsubscribe. The only timers allowed are a backdrop's `refresh` for entity snapshots, at the configured interval and only while visible (§14.5), and **one-shot command timeouts** (a user command starts one; a state change or removing the card cancels it; it never repeats). [PERF-001, PERF-002]
4. **Tests**: logic has view-model tests (all states and control cases); every composition has a visual test per style. [ARC-014, STY-016]

## 10. Definition of Done for a card [MET-008]
- [ ] spec in `docs/specs/<card>.md`, with view-model and controls used; [MET-007]
- [ ] the card's styles declared in `catalog.json` and in the spec; [STY-017]
- [ ] mockup approved for **every style of the card** (states × sizes × modes × cases); [STY-010]
- [ ] required parts present in every style (`controls.json`, `parts.css`, Design System); [CTL-007]
- [ ] `logic.ts` with green tests; [ARC-014]
- [ ] one composition for **every style of the card**, with a visual test; [STY-016, STY-019]
- [ ] all new texts present in the five languages (en, it, es, de, fr); [I18N-004]
- [ ] `frame: none` works in every style of the card: all states distinguishable without chrome, readability tested (§15.3); [A11Y-007, STY-015]
- [ ] if the card supports `background`: readability test on the bright and dark fixtures, in every style of the card, light and dark (§15.3), and the image budgets (§14.5); [A11Y-006, PERF-009]
- [ ] requirements: the card's requirements (`requirements/cards/<card>.yaml`) approved by ID at G1 are implemented and verified, every test names its IDs, the pull request lists every ID touched with its evidence, and `npm run check` (trace included) is green (§16); [MET-045]
- [ ] `build-tokens` passes; [GH-007]
- [ ] HA test passed in **both hosts** (panel and Lovelace), in every style of the card, light and dark; [HST-007]
- [ ] **showcase**: `showcase/<card>.html` for each style, screenshots generated with `npm run screenshots`, the card's row in every style README and in the comparison in the main README; [DOC-005]
- [ ] **example**: `examples/<card>.yaml` and a section in `examples/dashboard-comparison.yaml`; [DOC-006]
- [ ] `CHECKLIST.md` and `STATUS.md` updated; pull request opened and **merged by the owner**. [DOC-002, GH-003]

## 11. Maintenance
1. Every change updates `CHECKLIST.md` and `STATUS.md`. [DOC-002]
2. Repository screenshots are generated only by `scripts/screenshots.mjs`, never by hand; main combinations only (size M; off, on, unavailable; light and dark). [DOC-003]
3. Semver versions; changelog; distribution via HACS. [GH-013]
4. New style: `docs/02-styles.md` § "New style"; the style's showcase README; columns in the checklist and in the comparison; then a composition for every card already closed. [STY-030]

## 12. Exclusive cards
1. `catalog.json` says which styles each card exists in: `"*"` = all, a list = card **exclusive** to those styles. The script checks that every listed style exists. [STY-017]
2. An exclusive card still has shared logic in `src/cards/<card>/`: extending it to another style only means adding mockup and composition (Path C from C.2) and updating `catalog.json`. [STY-018]
3. An exclusive card speaks **only** its style's language: the style's tokens, parts and control map. A new part it needs enters the style in full (rule 3.6) and is reusable by every card of that style. [STY-020]
4. Making a card exclusive is decided at step C.1, written in the spec with the reason, and approved at G1. [MET-034]
5. Checklist and showcases show `—` for excluded styles; the comparison in the main README says "<style> only". [DOC-007]

## 13. Hosts: panel first, cards too
1. **Panel host (primary):** a full-screen NH app registered as a Home Assistant panel by the custom integration `nh` (`custom_components/nh/`), which also serves the bundle and registers the Lovelace resource. `panel_custom` is acceptable only during development. [HST-001]
2. **Lovelace host (secondary):** every card is also available as `custom:nh-<name>` for ordinary HA dashboards. [HST-002]
3. **Panel elements** (navigation, header and status bar, views, room grid, sheets, wall-tablet mode) follow the three layers like cards: logic in `src/panel/`, one composition per style in `styles/<style>/panel/`, skin from the style's tokens. They are developed with Path C like cards. [PNL-001]
4. The panel's layout is **configuration, not code**: `nh-layout.yaml` describes views (home, rooms from HA areas and floors, security, energy…), slots with cards and sizes, view backgrounds (`background`, §15) and conditions (§8.2). **Room views default to the HA area's picture** as their background; `background: false` turns it off, an explicit `background` replaces it. A UI editor comes later; YAML first. [PNL-002, PNL-003]
5. Users and permissions are HA's: the panel shows what the HA user may see, and rule 7.4 still applies — hiding a view is not protection. [SEC-005]
6. Performance and fidelity are measured in both hosts (§14). [PERF-003]

## 14. Performance and fidelity
1. Budgets, checked at the gates and measured on the **slowest real target: the wall tablet**, in both hosts: [PERF-003]

| Budget | Target | Checked at |
|---|---|---|
| Tap → visible feedback | < 100 ms, shown locally before HA confirms [PERF-004] | G4 (tests) + G5 (device) |
| Drag (slider, arc, knob) | 60 fps; the value follows the finger locally; service calls throttled [PERF-005] | G5 (device) |
| Unrelated state change | no re-render of the card (proven by a test) [PERF-006] | G3 |
| Bundle size | budget fixed at A.2, checked on every pull request [PERF-007] | every PR |
| Visual difference from the approved mockup | below the threshold fixed at G-B3 for the style [PERF-008] | G4 |
| Backdrop images | sized to the slot, lazy-loaded, no blur, refresh only at the configured interval (§14.5) [PERF-009] | G3 (tests) + G5 (device) |

2. Animations use only `transform` and `opacity`; heavy blur and large shadows are measured on the tablet before they are approved at G-B3. [PERF-010]
3. **GlassHome benchmark:** GlassHome is installed temporarily as a Home Assistant add-on and compared side by side with NH on the wall tablet, with the same entities: **once after the first two cards are closed** (a single run: baseline and comparison together). It was first due at G-A, then at the first card's HA test (C.6); the owner deferred it on 2026-12-06 and again on 2026-12-07, so the first card's C.6 measures NH against the budgets alone (§14.1). Results go in `docs/benchmarks.md`. [PERF-011]
4. If NH is noticeably slower or less smooth than GlassHome, Claude stops and proposes the fix before starting another card. [PERF-012]
5. **Images (backdrops):**
   - **Resized:** an image is requested and decoded at no more than the slot needs at the device pixel ratio; the decoded-size ceiling is fixed at A.2 and checked on the wall tablet. [PERF-013, PERF-019]
   - **Lazy:** an image loads only when its card or view is about to be visible; a view that is no longer active releases its images; decoding never blocks the main thread; the image appears with an `opacity` fade only (§14.2). [PERF-014]
   - **No blur** (`filter: blur`, `backdrop-filter`) on or over an image unless it was measured on the wall tablet and approved at G-B3. The scrim is a flat colour layer. [PERF-015]
   - **Camera refresh only at the configured interval:** `refresh` (never below the schema minimum) reloads a still snapshot, never a stream; it runs only while the backdrop is visible (view active, page visible, screen awake), one request at a time, keeping the previous frame until the new one is decoded. No other timer for images and no polling. A picture that changes with the entity's state (cover art) reloads from the state subscription. [PERF-016, PERF-019]
   - Tests (G3) prove it with fake timers: no request before the interval, none while hidden, none for a view that is not active. [PERF-017]

## 15. Images (backdrops)
1. **Images are content, not skin.** A picture comes from the user's Home Assistant — an image URL, an entity's `entity_picture` (camera snapshot, media player, person…) or an area's picture — never from a style. Styles, tokens, parts and compositions ship no photographs, no bundled backdrops and no default picture; without an image the host stays on its plain `ground` / `surface`. A style decides only **how** an image is shown: `behavior.backdrop-treatment` (`framed`, `full-bleed`, `thumbnail`), `color.scrim`, and the part its map gives to the `backdrop` control. A decorative texture that belongs to a style's look is CSS in `parts.css`, not a backdrop. [CTL-012, STY-021]
2. **One config, every style (§1.4):** `background` is a common field of every card and of every view in `nh-layout.yaml`: exactly one source (`image`, `entity` or `area`) plus `focus` and `refresh`, or `false` to turn a default off (docs/01-architecture.md). Logic resolves it into the `backdrop` control; compositions never read the source themselves. [ARC-015, STY-022]
3. **Readability is a requirement.** Text, icons and controls drawn over an image keep the contrast of §9.1 (4.5:1 for text, 3:1 for large text and UI) on the two worst cases: a **very bright** and a **very dark** image (the fixtures in `test/fixtures/backdrop/`, defined in docs/02-styles.md § 5), in light and dark mode, in every treatment the style uses. The scrim comes from the token; compositions add no overlay of their own and nothing analyses an image. The same test applies to **`frame: none`**: without the tile's `surface`, content is read directly on `ground` and, over a full-bleed view backdrop, on both fixtures through the scrim. The test is run at G-B3 (gallery), shown at G2 (mockups) and automated at G4 (visual tests). [A11Y-006, A11Y-007]
4. **Content never depends on the image.** While it is loading, missing or failed, the card is complete and readable on its plain surface; the image never delays first render or first interaction and never carries information found nowhere else. [STY-023]
5. **Budgets** for images are §14.5. [PERF-009]

## 16. Traceability
1. Every rule of this project is a **requirement** with a stable ID, recorded in `requirements/<AREA>.yaml`, one file per area: `MET` (method), `GH`, `DOC`, `ARC`, `HST`, `LAY`, `PNL`, `STY`, `CTL`, `SEC`, `A11Y`, `I18N`, `PERF`. A card's requirements go in `requirements/cards/<card>.yaml` with IDs `CRD-<CARD>-NNN`. [MET-036]
2. A requirement has: `id`, `title`, `statement` ("shall"), `rationale`, `source`, `priority` (`must` | `should`), `verification` (`test` | `script` | `inspection` | `device-test` | `benchmark`), `status` (`proposed` | `approved` | `implemented` | `verified` | `retired`), `introduced_in` (PR number, commit) and `history`. [MET-037]
3. IDs are `AREA-NNN`: stable, never renumbered, never reused; a retired requirement stays in the registry with status `retired`. [MET-038]
4. Every rule in `CLAUDE.md` and in `docs/` carries an inline tag `[AREA-NNN]` naming its requirement(s); specs define their own IDs (`CRD-<CARD>-NNN`). [MET-039]
5. Code names the requirement it implements with a comment: `// @req ID` (`/* @req ID */` in CSS, `# @req ID` in Python and YAML, an `"@req"` key in JSON). A test names the requirement in its name: `"[ID] …"`. [MET-040]
6. Every commit ends with the trailer `Refs: ID, ID`. [MET-041]
7. Every pull request uses `.github/pull_request_template.md`, whose Requirements table lists each ID touched: ID | change | evidence. [MET-042]
8. `scripts/trace.mjs` generates `docs/traceability.md` (requirement → docs → code → tests → commits and PRs) and fails on unknown or duplicate IDs, on retired IDs in code, and on `must` requirements marked `implemented` or `verified` without evidence. It runs in `npm run check`. [MET-043]
9. A GitHub Action runs `npm run check` and the trace on every pull request and fails unless the PR description lists valid IDs. [MET-044]
10. At **C.1** Claude defines the card's requirements in `requirements/cards/<card>.yaml` and the owner approves them **by ID** at G1. [MET-045]
11. At **C.4** and **C.5** the tests name the IDs they verify. [MET-046]
12. At **C.7** the pull request lists every ID touched, with its evidence, and the trace is green. [MET-047]
13. A method change adds or edits requirements the same way: registry, inline tags, trace green. `STATUS.md` "Read for this step" lists only the registry files the step needs. [MET-048, MET-049]
