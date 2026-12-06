# Work status

Updated by Claude at the end of every step (docs/04-procedure.md § 1). Only one active element at a time. [MET-003, MET-006]
At the start of a chat, read this file first, then only what "Read for this step" lists. [MET-001]

## Now

| Field | Value |
|---|---|
| Path | A — Project setup |
| Active element | — (setup) |
| Branch | `setup` (fast-forwarded to `main` at `4e9e264`; PR #6 merged) |
| Step | A.3 in progress: steps 1-3 done (Marketplace install, panel, Lovelace test dashboard); next: step 4, GlassHome as a temporary App |
| Active styles | `neumorphic` (`material: neumorphic`) — Design System "Neumorphism club": https://claude.ai/artifact/WaPSrkYDvZuPL5HkCYD6dD [MET-010] |
| Waiting for | the owner's ok to start step 4 (GlassHome as a temporary App) and the wall tablet model and browser |

## Next action
A.3 — Claude guides the owner, step by step: (1) **done 2026-12-06** — installed through the Marketplace: Settings → Marketplace → Add from link → `https://github.com/dvbit/nh-cards` (Integration), download NH, restart, add `nh:` to `configuration.yaml`, restart (the bundle is committed, route A; no file copy); (2) **done** — the NH panel appears in the sidebar; (3) **done 2026-12-06** — Lovelace test dashboard with `custom:nh-dev-test`: both cards show the explicit "no style available" state and the editor opens; (4) install GlassHome temporarily as an App; (5) budgets are fixed (`docs/benchmarks.md`: 100 kB gzip, 1280 px, 10 s). **G-A:** the NH panel appears in the sidebar showing a test card; the same card works in the Lovelace test dashboard; with two or more active styles both switch with `material:` (one style: not applicable); baseline benchmark against GlassHome on the wall tablet recorded in `docs/benchmarks.md`. [MET-012, HST-008, PERF-007, PERF-019, PERF-011]

Note for A.3: no style exists yet, so the test card shows its explicit error state "no style available" (the panel and Lovelace hosts are what is being proven). A visible test card needs the Neumorphic style (Path B, after A.4); the owner may prefer to run B.1–B.5 first. To decide at the start of A.3.

## Read for this step [MET-009, MET-049]
- `docs/04-procedure.md` § 2 (Path A)
- `docs/05-github.md`
- `CHECKLIST.md` § A–B
- `requirements/MET.yaml`, `requirements/GH.yaml`, `requirements/HST.yaml`, `requirements/PERF.yaml` (only the entries the step touches)
- `README.md` § Install and § Commands; `custom_components/nh/__init__.py` (the configuration keys); `docs/benchmarks.md`

## Open decisions

- Decided at A.1: start with **one style, Neumorphic** (`material: neumorphic`). With one style, the G-A check "switch style with `material:`" does not apply; a second style comes later through Path B. [MET-010]
- The old Design Systems "GlassHome Rams" and "GlassHome Neumorphic" in Claude Design: not used unless the owner says otherwise. Neumorphic starts from "Neumorphism club" (link above; `project/tokens.json`, `project/README.md`, components Badge, Button, Card, Input, Knob, MediaPlayer, Slider, Switch, Tabs, Thermostat).
- To settle at B.1/B.2 (seen when reading the Design System, nothing decided): it has no `ground`/`surface-sunk` split (one `surface`), no `scrim`, `tile-border`, `backdrop-treatment` or `unavailable-opacity`, no `backdrop` component and no unavailable/error/pending states; its shadows (`shadow-raised*`, `shadow-inset*`) need mapping to `elevation.*`; its hit areas are 32–44 px (`control-md` 36 px) against CLAUDE.md § 9.1 (≥ 44 px); its copy and brand text are for a members' club, not for a home panel; its README says "no photography" while NH shows HA images as content (`framed` fits).
- Backdrop starting values to revisit with tablet measurements: `refresh` minimum 10 s (schema), image decoded-size ceiling (A.2/A.3).

## Log

| Date | Element | Step | Outcome |
|---|---|---|---|
| 2026-12-06 | setup | A.3 step 3 | Lovelace test dashboard `NH test` with two `custom:nh-dev-test` cards (a real light and an unknown entity): both render the explicit "no style available" state, the generated editor opens, no "custom element doesn't exist" error (owner screenshot); README install section now has the full `nh:` block [HST-002, HST-004, HST-008] |
| 2026-12-06 | setup | A.3 step 1 | **owner confirmed: installed from the Marketplace on HA 2026.12.0 (`Add from link`, `nh:` in `configuration.yaml`) and it works; PR #6 merged.** Details: | Marketplace/HACS-compliant repository (owner decisions: public repo, route A = committed bundle, generated "NH" icon): `custom_components/nh/brand/` (icon, logo, `npm run brand`), `www/nh.js` committed (maps ignored, `sourcemap: "hidden"`), manifest keys in hassfest order, workflows `validate.yml` (HACS) and `hassfest.yml`, `check.yml` gained the bundle-size budget and a freshness check; README install section; budgets fixed: 100 kB gzip, 1280 px, 10 s [HST-008, GH-014, GH-001, PERF-007, PERF-019]. PR #6 opened (hassfest and check green; HACS action: 8 of 10 pass, failing `topics` and `license`) |
| 2026-12-06 | setup | A.2 | repository and core: Vite + TS + Lit single bundle (39.9 kB, 13.2 kB gzip), Vitest (70 tests), ESLint, `mock-hass`; `src/core` (define, schema, i18n, style registry, conditions, actions with ConfirmGate, hass-subscriptions, backdrop resolver and loader, card element), `src/controls` (types and builders), `dev-test` card; fixtures `test/fixtures/backdrop/` bright and dark; `hosts/lovelace` (`BaseCard`, `nh-editor`), `hosts/panel` (`nh-panel`), `hosts/entry.ts`; `custom_components/nh` (panel, bundle, extra JS URL, layout from `nh-layout.yaml`; compiles, **not yet run in HA**); new requirement STY-040 (style entry point `styles/<style>/index.ts`, template added); CI runs lint, tests and build; **gate passed: build and tests pass** [MET-011, ARC-017, ARC-018, HST-003, HST-004, A11Y-009, STY-040] |
| 2026-12-06 | setup | A.1 | one style to start: Neumorphic, `material: neumorphic`; Design System "Neumorphism club" received (link in "Now"); Neumorphic column added to `CHECKLIST.md` § D and its M · C · P columns to § F and § H; A1 ticked; PR #5 recorded as merged [MET-010] |
| 2026-12-06 | method/traceability | method change | traceability: every rule is a requirement with a stable ID in `requirements/<AREA>.yaml` (208 retrofitted from CLAUDE.md, docs/, tokens, controls, catalog, i18n and scripts; `introduced_in` from the history of PR #1–#4); inline `[ID]` tags in CLAUDE.md and docs/; `@req` tags in scripts and JSON; `scripts/trace.mjs` (in `npm run check`) generates `docs/traceability.md`; PR template with Requirements table; GitHub Action; CLAUDE.md §16; procedure C.1/C.4/C.5/C.7 and the STATUS reading lists name registry files; PR #5 opened, comments with the IDs added to PR #1–#4 (history not rewritten) |
| 2026-12-05 | method/backdrop | method change | images as content, not skin: common `background` config (image / entity / area, `focus`, `refresh`); control `backdrop`; tokens `color.scrim` and `behavior.backdrop-treatment` (framed / full-bleed / thumbnail); panel view backgrounds in `nh-layout.yaml`, room views default to the area picture; CLAUDE.md §15 + §14.5 image budgets; readability test on bright and dark fixtures. Also: token `size.tile-border` (0 allowed) → HA `ha-card-border-width`; common config `frame: default \| none` (CLAUDE.md §6.4) with a `build-tokens` check that `parts.css` handles it, and its readability test. No style exists yet, so only `styles/_template` was extended; **merged (PR #4)** |
| 2026-12-04 | method/fresh-styles | method change | styles restarted from scratch: `styles/rams` and `styles/neumorphic` removed; A.1 now starts from the owner's new Design Systems; checklist style columns cleared; G-A style switch only with ≥ 2 styles; scripts pass with no active style; Rams/Neumorphic kept in docs only as labelled hypothetical examples; **merged (PR #3)** |
| 2026-12-04 | method/lean-start | method change | lighter chat start: STATUS.md lists what to read per step; CLAUDE.md no longer re-read; **merged (PR #2)** |
| 2026-12-04 | method/v2 | method change | exclusive cards (§12); docs in English; panel host first + Lovelace cards (§13); UI in en/it/es/de/fr; HA theme per style; performance budgets + GlassHome benchmark (§14); **merged (PR #1)** |
| 2026-12-04 | method/card-esclusive | method change | style-exclusive cards: `catalog.json`, CLAUDE.md §12, procedure, script check (folded into method/v2) |
