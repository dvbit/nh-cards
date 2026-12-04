# Work status

Updated by Claude at the end of every step (docs/04-procedure.md § 1). Only one active element at a time.
At the start of a chat, read this file first, then only what "Read for this step" lists.

## Now

| Field | Value |
|---|---|
| Path | A — Project setup |
| Active element | — (method/fresh-styles in review) |
| Branch | — |
| Step | A.1 |
| Active styles | — (restarting from scratch) |
| Waiting for | merge of the `method/fresh-styles` PR; then the owner's Design System(s) in Claude Design |

## Next action
A.1 — the owner creates each style's Design System from scratch in Claude Design and shares the links; Claude summarises what a Design System must cover for NH (token contract, light/dark, components for the semantic controls), and together they fix how many styles to start with and their names (`material:` values). Record them here and add the styles' columns to `CHECKLIST.md` § D, F, H.

## Read for this step
- `docs/04-procedure.md` § 2 (Path A)
- `CHECKLIST.md` § A
- `docs/02-styles.md` § 1 (token contract) and § 4 (New style)
- the owner's Design System(s), from the links they give

## Open decisions

- How many styles to start with. With one style, the G-A check "switch style with `material:`" does not apply.
- The styles' names (`material:` values).
- The old Design Systems "GlassHome Rams" and "GlassHome Neumorphic" in Claude Design: not used unless the owner says otherwise.

## Log

| Date | Element | Step | Outcome |
|---|---|---|---|
| 2026-12-04 | method/fresh-styles | method change | styles restarted from scratch: `styles/rams` and `styles/neumorphic` removed; A.1 now starts from the owner's new Design Systems; checklist style columns cleared; G-A style switch only with ≥ 2 styles; scripts pass with no active style; Rams/Neumorphic kept in docs only as labelled hypothetical examples; PR opened |
| 2026-12-04 | method/lean-start | method change | lighter chat start: STATUS.md lists what to read per step; CLAUDE.md no longer re-read; **merged (PR #2)** |
| 2026-12-04 | method/v2 | method change | exclusive cards (§12); docs in English; panel host first + Lovelace cards (§13); UI in en/it/es/de/fr; HA theme per style; performance budgets + GlassHome benchmark (§14); **merged (PR #1)** |
| 2026-12-04 | method/card-esclusive | method change | style-exclusive cards: `catalog.json`, CLAUDE.md §12, procedure, script check (folded into method/v2) |
