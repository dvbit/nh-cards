# Work status

Updated by Claude at the end of every step (docs/04-procedure.md § 1). Only one active element at a time. [MET-003, MET-006]
At the start of a chat, read this file first, then only what "Read for this step" lists. [MET-001]

## Now

| Field | Value |
|---|---|
| Path | A — Project setup |
| Active element | — (setup, step A.1) |
| Branch | `setup` (from `main` at `4dc004b`; PR #5 merged) |
| Step | A.1 |
| Active styles | `neumorphic` (`material: neumorphic`) — Design System not created yet [MET-010] |
| Waiting for | the owner's Neumorphic Design System, created from scratch in Claude Design, and its link |

## Next action
A.1 — the owner creates the Neumorphic Design System from scratch in Claude Design (token contract incl. `scrim`, `backdrop-treatment` and `tile-border`, light/dark, components for the semantic controls incl. `backdrop`; `docs/02-styles.md` § 1, § 5, § 6) and shares the link. Claude records the link here and closes A.1; then proposes A.2 (repository, core, hosts, `nh` integration). A.2 does not depend on the Design System's content.

## Read for this step [MET-009, MET-049]
- `docs/04-procedure.md` § 2 (Path A)
- `requirements/MET.yaml` and `requirements/GH.yaml` (only the entries the step touches)
- `CHECKLIST.md` § A
- `docs/02-styles.md` § 1 (token contract), § 4 (New style), § 5 (Backdrops) and § 6 (Frame)
- the owner's Design System(s), from the links they give

## Open decisions

- Decided at A.1: start with **one style, Neumorphic** (`material: neumorphic`). With one style, the G-A check "switch style with `material:`" does not apply; a second style comes later through Path B. [MET-010]
- The old Design Systems "GlassHome Rams" and "GlassHome Neumorphic" in Claude Design: not used unless the owner says otherwise.
- Backdrop starting values to revisit with tablet measurements: `refresh` minimum 10 s (schema), image decoded-size ceiling (A.2/A.3).

## Log

| Date | Element | Step | Outcome |
|---|---|---|---|
| 2026-12-06 | setup | A.1 (partial) | one style to start: Neumorphic, `material: neumorphic`; Neumorphic column added to `CHECKLIST.md` § D and its M · C · P columns to § F and § H; PR #5 recorded as merged; waiting for the owner's Design System link [MET-010] |
| 2026-12-06 | method/traceability | method change | traceability: every rule is a requirement with a stable ID in `requirements/<AREA>.yaml` (208 retrofitted from CLAUDE.md, docs/, tokens, controls, catalog, i18n and scripts; `introduced_in` from the history of PR #1–#4); inline `[ID]` tags in CLAUDE.md and docs/; `@req` tags in scripts and JSON; `scripts/trace.mjs` (in `npm run check`) generates `docs/traceability.md`; PR template with Requirements table; GitHub Action; CLAUDE.md §16; procedure C.1/C.4/C.5/C.7 and the STATUS reading lists name registry files; PR #5 opened, comments with the IDs added to PR #1–#4 (history not rewritten) |
| 2026-12-05 | method/backdrop | method change | images as content, not skin: common `background` config (image / entity / area, `focus`, `refresh`); control `backdrop`; tokens `color.scrim` and `behavior.backdrop-treatment` (framed / full-bleed / thumbnail); panel view backgrounds in `nh-layout.yaml`, room views default to the area picture; CLAUDE.md §15 + §14.5 image budgets; readability test on bright and dark fixtures. Also: token `size.tile-border` (0 allowed) → HA `ha-card-border-width`; common config `frame: default \| none` (CLAUDE.md §6.4) with a `build-tokens` check that `parts.css` handles it, and its readability test. No style exists yet, so only `styles/_template` was extended; **merged (PR #4)** |
| 2026-12-04 | method/fresh-styles | method change | styles restarted from scratch: `styles/rams` and `styles/neumorphic` removed; A.1 now starts from the owner's new Design Systems; checklist style columns cleared; G-A style switch only with ≥ 2 styles; scripts pass with no active style; Rams/Neumorphic kept in docs only as labelled hypothetical examples; **merged (PR #3)** |
| 2026-12-04 | method/lean-start | method change | lighter chat start: STATUS.md lists what to read per step; CLAUDE.md no longer re-read; **merged (PR #2)** |
| 2026-12-04 | method/v2 | method change | exclusive cards (§12); docs in English; panel host first + Lovelace cards (§13); UI in en/it/es/de/fr; HA theme per style; performance budgets + GlassHome benchmark (§14); **merged (PR #1)** |
| 2026-12-04 | method/card-esclusive | method change | style-exclusive cards: `catalog.json`, CLAUDE.md §12, procedure, script check (folded into method/v2) |
