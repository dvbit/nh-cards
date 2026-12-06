# Work status

Updated by Claude at the end of every step (docs/04-procedure.md § 1). Only one active element at a time. [MET-003, MET-006]
At the start of a chat, read this file first, then only what "Read for this step" lists. [MET-001]

## Now

| Field | Value |
|---|---|
| Path | B — Style setup (Neumorphic) |
| Active element | style `neumorphic` |
| Branch | `style/neumorphic` (from `main` at `d3bf1ed`) |
| Step | B.2b done; next: B.3 (parts and `controls.json` map, G-B2) — proposal not started |
| Active styles | `neumorphic` (`material: neumorphic`) — Design System "Neumorphism club": https://claude.ai/artifact/WaPSrkYDvZuPL5HkCYD6dD [MET-010] |
| Waiting for | nothing: next I propose B.3 and wait for the owner's ok before writing |

## Next action
**B.3** — propose the style's **parts** and the `controls.json` map: every one of the 16 controls and every case of `controls/vocabulary.json` (backdrop included), with the style's `backdrop-treatment: framed` and the `scrim` already in the tokens. The Design System's components are examples, not the final parts. For each part: what it draws, which controls and cases it serves, what it does at 44 px, in the five states and with `frame: none`. Gate **G-B2** (owner approves the map). Writes nothing before the owner's ok. **Note:** until `controls.json` and `parts.css` exist (B.3, B.4) the full `node scripts/build-tokens.mjs` (and so `npm run check`) fails for `neumorphic` with "controls.json missing"; expected on this branch (no pull request yet); use `--tokens-only` meanwhile. [MET-015, CTL-003, CTL-004, STY-031]

## Read for this step [MET-009, MET-049]
- `docs/04-procedure.md` § 3 (Path B, B.3)
- `docs/02-styles.md` § 2 (parts and control map), § 5 (backdrops), § 6 (frame)
- `controls/vocabulary.json`, `styles/_template/controls.json`
- `styles/neumorphic/tokens.json`, `styles/neumorphic/SOURCE.md`
- `requirements/CTL.yaml` (CTL-003 to CTL-008, CTL-012)
- the Design System "Neumorphism club" (components are examples)

## Open decisions

- Decided at B.1 (owner, 2026-12-06): the Neumorphic **language** is approved (one surface, light from the top-left, out = off / in = on, three depths, colour as signal, compact density, monospaced type). The Design System's **components are examples, not the final parts**: NH's parts are proposed at B.3. Interactive parts are **44 px** (`control-lg`), not the Design System's 36 px default; images use `framed` with a `scrim` token added at B.3 (approved at G-B3); the five states reuse the Design System's disabled, loading and error looks; the club's sample copy is not used. **Fonts:** may come from Google Fonts, and the owner wants to **choose and change** them — mechanism and default to be settled at B.2.
- Decided at A.1: start with **one style, Neumorphic** (`material: neumorphic`). With one style, the G-A check "switch style with `material:`" does not apply; a second style comes later through Path B. [MET-010]
- The old Design Systems "GlassHome Rams" and "GlassHome Neumorphic" in Claude Design: not used unless the owner says otherwise. Neumorphic starts from "Neumorphism club" (link above; `project/tokens.json`, `project/README.md`, components Badge, Button, Card, Input, Knob, MediaPlayer, Slider, Switch, Tabs, Thermostat).
- To settle at B.1/B.2 (seen when reading the Design System, nothing decided): it has no `ground`/`surface-sunk` split (one `surface`), no `scrim`, `tile-border`, `backdrop-treatment` or `unavailable-opacity`, no `backdrop` component and no unavailable/error/pending states; its shadows (`shadow-raised*`, `shadow-inset*`) need mapping to `elevation.*`; its hit areas are 32–44 px (`control-md` 36 px) against CLAUDE.md § 9.1 (≥ 44 px); its copy and brand text are for a members' club, not for a home panel; its README says "no photography" while NH shows HA images as content (`framed` fits).
- Backdrop starting values to revisit with tablet measurements: `refresh` minimum 10 s (schema), image decoded-size ceiling (A.2/A.3).

## Log

| Date | Element | Step | Outcome |
|---|---|---|---|
| 2026-12-06 | setup | A.3 / G-A | **G-A passed (owner ok):** NH panel in the sidebar and `custom:nh-dev-test` in the Lovelace test dashboard, both on HA 2026.12.0 (installed from the Marketplace); with one style the `material:` switch check does not apply; the GlassHome baseline is deferred to the first card's C.6 (PR #7); budgets fixed (100 kB gzip, 1280 px, 10 s) [MET-012, PERF-007, PERF-019, PERF-011] |
| 2026-12-06 | setup | A.3 step 3 | Lovelace test dashboard `NH test` with two `custom:nh-dev-test` cards (a real light and an unknown entity): both render the explicit "no style available" state, the generated editor opens, no "custom element doesn't exist" error (owner screenshot); README install section now has the full `nh:` block [HST-002, HST-004, HST-008] |
| 2026-12-07 | style/neumorphic | B.2b | font loader: `src/core/fonts.ts` (one `<link>` per query, `display=swap`, only `family=…` queries), `-custom` overrides in `tokens.css`, layout `font:` and HA theme keys, `font: system` opt-out, hooked in `nh-card` and `nh-panel`; tests; README Fonts section [STY-041, STY-043, STY-044] |
| 2026-12-07 | style/neumorphic | B.2 | `styles/neumorphic/tokens.json` + `SOURCE.md` (owner ok on the whole table); contract extended: `font.mono`, optional `font.google`, `elevation.on` (STY-041, STY-042); `build-tokens --tokens-only`; `tokens.css` and `theme.yaml` generated; contrast of the colour pairs checked (AA in light and dark); `test/tokens.test.ts` [MET-015, STY-001, STY-025, STY-041, STY-042] |
| 2026-12-06 | style/neumorphic | B.1 | Design System "Neumorphism club" read and its language summarised; **G-B1 passed (owner ok)**; its components are examples, not the final parts; 44 px hit areas, `framed` backdrops, states from the Design System's own looks, Google Fonts allowed and user-selectable [MET-014] |
| 2026-12-06 | method/defer-benchmark | method change | owner deferred the GlassHome baseline benchmark: it moves from G-A to the first card's HA test (C.6); the second run after two cards is unchanged; PERF-012 stays; CLAUDE.md §14.3, PERF-011 (+ history), docs/04-procedure.md (A.3 row, C.6 row), docs/benchmarks.md, CHECKLIST A3b/A3d [PERF-011, PERF-012, MET-012] |
| 2026-12-06 | setup | A.3 step 1 | **owner confirmed: installed from the Marketplace on HA 2026.12.0 (`Add from link`, `nh:` in `configuration.yaml`) and it works; PR #6 merged.** Details: | Marketplace/HACS-compliant repository (owner decisions: public repo, route A = committed bundle, generated "NH" icon): `custom_components/nh/brand/` (icon, logo, `npm run brand`), `www/nh.js` committed (maps ignored, `sourcemap: "hidden"`), manifest keys in hassfest order, workflows `validate.yml` (HACS) and `hassfest.yml`, `check.yml` gained the bundle-size budget and a freshness check; README install section; budgets fixed: 100 kB gzip, 1280 px, 10 s [HST-008, GH-014, GH-001, PERF-007, PERF-019]. PR #6 opened (hassfest and check green; HACS action: 8 of 10 pass, failing `topics` and `license`) |
| 2026-12-06 | setup | A.2 | repository and core: Vite + TS + Lit single bundle (39.9 kB, 13.2 kB gzip), Vitest (70 tests), ESLint, `mock-hass`; `src/core` (define, schema, i18n, style registry, conditions, actions with ConfirmGate, hass-subscriptions, backdrop resolver and loader, card element), `src/controls` (types and builders), `dev-test` card; fixtures `test/fixtures/backdrop/` bright and dark; `hosts/lovelace` (`BaseCard`, `nh-editor`), `hosts/panel` (`nh-panel`), `hosts/entry.ts`; `custom_components/nh` (panel, bundle, extra JS URL, layout from `nh-layout.yaml`; compiles, **not yet run in HA**); new requirement STY-040 (style entry point `styles/<style>/index.ts`, template added); CI runs lint, tests and build; **gate passed: build and tests pass** [MET-011, ARC-017, ARC-018, HST-003, HST-004, A11Y-009, STY-040] |
| 2026-12-06 | setup | A.1 | one style to start: Neumorphic, `material: neumorphic`; Design System "Neumorphism club" received (link in "Now"); Neumorphic column added to `CHECKLIST.md` § D and its M · C · P columns to § F and § H; A1 ticked; PR #5 recorded as merged [MET-010] |
| 2026-12-06 | method/traceability | method change | traceability: every rule is a requirement with a stable ID in `requirements/<AREA>.yaml` (208 retrofitted from CLAUDE.md, docs/, tokens, controls, catalog, i18n and scripts; `introduced_in` from the history of PR #1–#4); inline `[ID]` tags in CLAUDE.md and docs/; `@req` tags in scripts and JSON; `scripts/trace.mjs` (in `npm run check`) generates `docs/traceability.md`; PR template with Requirements table; GitHub Action; CLAUDE.md §16; procedure C.1/C.4/C.5/C.7 and the STATUS reading lists name registry files; PR #5 opened, comments with the IDs added to PR #1–#4 (history not rewritten) |
| 2026-12-05 | method/backdrop | method change | images as content, not skin: common `background` config (image / entity / area, `focus`, `refresh`); control `backdrop`; tokens `color.scrim` and `behavior.backdrop-treatment` (framed / full-bleed / thumbnail); panel view backgrounds in `nh-layout.yaml`, room views default to the area picture; CLAUDE.md §15 + §14.5 image budgets; readability test on bright and dark fixtures. Also: token `size.tile-border` (0 allowed) → HA `ha-card-border-width`; common config `frame: default \| none` (CLAUDE.md §6.4) with a `build-tokens` check that `parts.css` handles it, and its readability test. No style exists yet, so only `styles/_template` was extended; **merged (PR #4)** |
| 2026-12-04 | method/fresh-styles | method change | styles restarted from scratch: `styles/rams` and `styles/neumorphic` removed; A.1 now starts from the owner's new Design Systems; checklist style columns cleared; G-A style switch only with ≥ 2 styles; scripts pass with no active style; Rams/Neumorphic kept in docs only as labelled hypothetical examples; **merged (PR #3)** |
| 2026-12-04 | method/lean-start | method change | lighter chat start: STATUS.md lists what to read per step; CLAUDE.md no longer re-read; **merged (PR #2)** |
| 2026-12-04 | method/v2 | method change | exclusive cards (§12); docs in English; panel host first + Lovelace cards (§13); UI in en/it/es/de/fr; HA theme per style; performance budgets + GlassHome benchmark (§14); **merged (PR #1)** |
| 2026-12-04 | method/card-esclusive | method change | style-exclusive cards: `catalog.json`, CLAUDE.md §12, procedure, script check (folded into method/v2) |
