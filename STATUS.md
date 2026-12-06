# Work status

Updated by Claude at the end of every step (docs/04-procedure.md § 1). Only one active element at a time. [MET-003, MET-006]
At the start of a chat, read this file first, then only what "Read for this step" lists. [MET-001]

## Now

| Field | Value |
|---|---|
| Path | A — Project setup |
| Active element | — (setup) |
| Branch | `setup` (from `main` at `4dc004b`; PR #5 merged) |
| Step | A.2 (proposed, not started; A.1 closed) |
| Active styles | `neumorphic` (`material: neumorphic`) — Design System "Neumorphism club": https://claude.ai/artifact/WaPSrkYDvZuPL5HkCYD6dD [MET-010] |
| Waiting for | the owner's ok to start A.2 |

## Next action
A.2 — on branch `setup`: Vite + TS + Lit, single bundle, tests, `mock-hass`; the core (card element, `define`, actions, schema, style registry, conditions, backdrop resolver); readability fixtures `test/fixtures/backdrop/` (bright, dark); both hosts (`hosts/panel` with an empty layout, `hosts/lovelace` with `BaseCard`); the `nh` integration. Gate: build and tests pass. A.2 does not depend on the Design System's content; B.1 (language summary, G-B1) comes after A.4. [MET-011]

## Read for this step [MET-009, MET-049]
- `docs/04-procedure.md` § 2 (Path A)
- `docs/05-github.md`
- `docs/01-architecture.md`
- `CHECKLIST.md` § A–B
- `requirements/MET.yaml`, `requirements/GH.yaml`, `requirements/ARC.yaml`, `requirements/HST.yaml`, `requirements/PERF.yaml` (only the entries the step touches)

## Open decisions

- Decided at A.1: start with **one style, Neumorphic** (`material: neumorphic`). With one style, the G-A check "switch style with `material:`" does not apply; a second style comes later through Path B. [MET-010]
- The old Design Systems "GlassHome Rams" and "GlassHome Neumorphic" in Claude Design: not used unless the owner says otherwise. Neumorphic starts from "Neumorphism club" (link above; `project/tokens.json`, `project/README.md`, components Badge, Button, Card, Input, Knob, MediaPlayer, Slider, Switch, Tabs, Thermostat).
- To settle at B.1/B.2 (seen when reading the Design System, nothing decided): it has no `ground`/`surface-sunk` split (one `surface`), no `scrim`, `tile-border`, `backdrop-treatment` or `unavailable-opacity`, no `backdrop` component and no unavailable/error/pending states; its shadows (`shadow-raised*`, `shadow-inset*`) need mapping to `elevation.*`; its hit areas are 32–44 px (`control-md` 36 px) against CLAUDE.md § 9.1 (≥ 44 px); its copy and brand text are for a members' club, not for a home panel; its README says "no photography" while NH shows HA images as content (`framed` fits).
- Backdrop starting values to revisit with tablet measurements: `refresh` minimum 10 s (schema), image decoded-size ceiling (A.2/A.3).

## Log

| Date | Element | Step | Outcome |
|---|---|---|---|
| 2026-12-06 | setup | A.1 | one style to start: Neumorphic, `material: neumorphic`; Design System "Neumorphism club" received (link in "Now"); Neumorphic column added to `CHECKLIST.md` § D and its M · C · P columns to § F and § H; A1 ticked; PR #5 recorded as merged [MET-010] |
| 2026-12-06 | method/traceability | method change | traceability: every rule is a requirement with a stable ID in `requirements/<AREA>.yaml` (208 retrofitted from CLAUDE.md, docs/, tokens, controls, catalog, i18n and scripts; `introduced_in` from the history of PR #1–#4); inline `[ID]` tags in CLAUDE.md and docs/; `@req` tags in scripts and JSON; `scripts/trace.mjs` (in `npm run check`) generates `docs/traceability.md`; PR template with Requirements table; GitHub Action; CLAUDE.md §16; procedure C.1/C.4/C.5/C.7 and the STATUS reading lists name registry files; PR #5 opened, comments with the IDs added to PR #1–#4 (history not rewritten) |
| 2026-12-05 | method/backdrop | method change | images as content, not skin: common `background` config (image / entity / area, `focus`, `refresh`); control `backdrop`; tokens `color.scrim` and `behavior.backdrop-treatment` (framed / full-bleed / thumbnail); panel view backgrounds in `nh-layout.yaml`, room views default to the area picture; CLAUDE.md §15 + §14.5 image budgets; readability test on bright and dark fixtures. Also: token `size.tile-border` (0 allowed) → HA `ha-card-border-width`; common config `frame: default \| none` (CLAUDE.md §6.4) with a `build-tokens` check that `parts.css` handles it, and its readability test. No style exists yet, so only `styles/_template` was extended; **merged (PR #4)** |
| 2026-12-04 | method/fresh-styles | method change | styles restarted from scratch: `styles/rams` and `styles/neumorphic` removed; A.1 now starts from the owner's new Design Systems; checklist style columns cleared; G-A style switch only with ≥ 2 styles; scripts pass with no active style; Rams/Neumorphic kept in docs only as labelled hypothetical examples; **merged (PR #3)** |
| 2026-12-04 | method/lean-start | method change | lighter chat start: STATUS.md lists what to read per step; CLAUDE.md no longer re-read; **merged (PR #2)** |
| 2026-12-04 | method/v2 | method change | exclusive cards (§12); docs in English; panel host first + Lovelace cards (§13); UI in en/it/es/de/fr; HA theme per style; performance budgets + GlassHome benchmark (§14); **merged (PR #1)** |
| 2026-12-04 | method/card-esclusive | method change | style-exclusive cards: `catalog.json`, CLAUDE.md §12, procedure, script check (folded into method/v2) |
