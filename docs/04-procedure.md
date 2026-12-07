# Fixed procedure

The sequence of work Claude follows and **proposes step by step**.
Claude does not skip steps, does not open two elements at once and does not pass a *gate* without your explicit "ok". [MET-002]
The state lives in `STATUS.md`; progress in `CHECKLIST.md`. [MET-006]

## 1. At the start of every session
1. `CLAUDE.md` is already in the chat: it loads automatically when the repository is attached. Claude does not read it again. [MET-001]
2. Claude reads **`STATUS.md` only**, then the files and sections it lists under "Read for this step" — nothing else unless the step turns out to need it. [MET-001]
3. It tells you **where we are** and **what it proposes**, in the format of § 6. [MET-005]
4. It waits for your answer before changing files. [MET-002]

If `STATUS.md` is at the beginning, start from **Path A**.

### What to read for each step
When Claude closes a step, it writes the next step's reading list into `STATUS.md` from this table, naming only the registry files the step needs: [MET-009, MET-049]

| Step | Read |
|---|---|
| A.x | this file § 2; `docs/05-github.md`; `CHECKLIST.md` § A–B; `requirements/MET.yaml`, `requirements/GH.yaml` |
| B.x | this file § 3; `docs/02-styles.md`; `styles/<style>/` (`SOURCE.md`, `controls.json`); `CHECKLIST.md` § D–E, the style's rows only; `requirements/STY.yaml`, `requirements/CTL.yaml`, `requirements/A11Y.yaml` |
| C.1 | this file § 4; `docs/specs/_template.md`; `docs/01-architecture.md` § "Semantic controls" and "Card catalogue"; the element's row in `CHECKLIST.md` § F or H; the registry files of the areas the element touches (typically `ARC`, `CTL`, `STY`) |
| C.2 | the element's spec; `docs/03-workflow.md`; `docs/02-styles.md` § 2–3 and § 6 (and § 5 if the element supports `background`); `controls.json` of each style of the element; `requirements/STY.yaml`, `requirements/CTL.yaml`, `requirements/A11Y.yaml`, the element's `requirements/cards/<card>.yaml` |
| C.3 | the element's spec; `docs/02-styles.md` § 2; the style's `controls.json` and `parts.css`; `requirements/STY.yaml`, `requirements/CTL.yaml` |
| C.4 | the element's spec; `docs/01-architecture.md` § "Core" and "Semantic controls"; `requirements/ARC.yaml`, `requirements/CTL.yaml`, `requirements/SEC.yaml`, `requirements/I18N.yaml`, `requirements/PERF.yaml`, the element's `requirements/cards/<card>.yaml` |
| C.5 | the element's spec; `docs/02-styles.md` § 3; the approved mockups; `requirements/STY.yaml`, `requirements/A11Y.yaml`, the element's `requirements/cards/<card>.yaml` |
| C.6 | the element's spec; `CLAUDE.md` § 14 and § 15 (already loaded); `requirements/PERF.yaml`, `requirements/HST.yaml`, the element's `requirements/cards/<card>.yaml` |
| C.7 | `docs/05-github.md`; the element's rows in `CHECKLIST.md`; `requirements/GH.yaml`, `requirements/DOC.yaml`, the element's `requirements/cards/<card>.yaml` |
| method change | the files the change touches and the registry files of the areas it touches (add or edit the requirements, tag the rules, trace green) [MET-048] |

## 2. Path A — Project setup (once)

| Step | Claude proposes and does | You | Gate |
|---|---|---|---|
| A.1 | Summarises the scheme and what a style's Design System must cover (including its backdrop treatment and scrim, `docs/02-styles.md` § 5); agrees with you how many styles to start with and their names (`material:` values); records them in `STATUS.md` [MET-010] | create each style's Design System from scratch in Claude Design and give Claude the links | — |
| A.2 | Prepares the repository on branch `setup` (Vite + TS + Lit, single bundle, tests, `mock-hass`), the core (card element, `define`, actions, schema, style registry, conditions, backdrop resolver), the readability fixtures `test/fixtures/backdrop/` (bright, dark), both hosts (`hosts/panel` with an empty layout, `hosts/lovelace` with `BaseCard`) and the `nh` integration [MET-011] | — | build and tests pass |
| A.3 | Guides you to install the `nh` integration in HA (dev bundle from the dev server) and to create the Lovelace test dashboard; fixes the bundle-size budget and the image budgets (decoded-size ceiling, refresh minimum; CLAUDE.md §14.5) [MET-012, PERF-007, PERF-019] | you install them | **G-A:** the NH panel appears in the sidebar showing a test card; the same card works in the Lovelace test dashboard; with two or more active styles, both switch style with `material:`. The GlassHome baseline benchmark is **not** part of G-A: the owner deferred it to the first card's HA test (C.6) on 2026-12-06 [PERF-011] |
| A.4 | Opens the `setup` pull request [MET-013] | merge the PR | merge |
| A.5 | Starts Path B for each chosen style, one at a time [MET-013] | — | — |

## 3. Path B — Style setup (once per style)

| Step | Claude proposes and does | You | Gate |
|---|---|---|---|
| B.1 | Reads the style's Design System (or proposes one) and summarises its language: principles, typical layout, parts [MET-014] | approve or correct | **G-B1:** language approved |
| B.2 | Fills in `tokens.json` and `SOURCE.md` [MET-015] | — | — |
| B.3 | Proposes the style's **parts** and the `controls.json` map (every control, every case, `backdrop` included) with the style's `backdrop-treatment` and `scrim` [MET-015] | approve the map | **G-B2:** map approved |
| B.4 | Runs `build-tokens` (tokens and HA theme); writes `parts.css`, parts with behaviour in `parts/`, `gallery.html`; generates the gallery screenshots [MET-016] | — | script passes |
| B.5 | Shows you the gallery screenshots, light and dark, and gives you `theme.yaml` to try on a standard HA dashboard [MET-016] | compare with the Design System; try the theme | **G-B3:** parts and theme approved; treatment and scrim approved on the bright and dark fixtures, `frame: none` approved on the tile (readability test); any blur proposed has been measured on the tablet |
| B.6 | Aligns the Design System (CSS, components, "Mapping to Lovelace"), creates the mockup canvas, writes the style's showcase README and opens the `style/<style>` pull request [MET-017] | merge the PR | merge |
| B.7 | For every card already closed, opens Path C from step C.2 for this style [MET-017] | — | — |

## 4. Path C — Element development (repeated for every card and every panel element in the checklist)

An **element** is a card (section F of the checklist) or a panel element (section H: navigation, header, a view, sheets, tablet mode). Both follow the same steps; for a panel element, "card" below reads "panel element", files live in `src/panel/` and `styles/<style>/panel/`, and the spec template is the same. [MET-018]

Order: the one in `CHECKLIST.md`, phase by phase. An exception only for a direct dependency, and after asking. [MET-018]

| Step | Claude proposes and does | You | Gate |
|---|---|---|---|
| C.1 **Spec** | `docs/specs/<card>.md` from the template: **the card's styles** (all, or exclusive with a reason), domains, config, states, **view-model** (controls and cases), whether it supports `background` (and what is drawn over the image), actions, edge cases; updates `catalog.json`; defines the card's requirements in `requirements/cards/<card>.yaml` (`CRD-<CARD>-NNN`, CLAUDE.md §16) [MET-019, MET-045] | read | **G1:** spec, styles and requirements approved (by ID) |
| C.2 **Mockup** | For **every style of the card**, on the style's canvas: composition in all states × S/M/L × light/dark × control cases. Uses the style's map; flags every proposed exception; every card is also shown with `frame: none` (all states, size M); a card that supports `background` is shown with no image, the bright and the dark fixture [MET-020] | look | **G2:** mockups approved (per style) |
| C.3 **Parts** | Only if an approved mockup needed new parts: adds them to the style (`controls.json`, `parts.css`, `parts/`, gallery, Design System) [MET-021] | — | script green |
| C.4 **Logic** | `src/cards/<card>/logic.ts` + schema + texts in the five languages + view-model tests on all states and cases (for `background`: schema errors, status, no request outside the refresh rules, with fake timers); every test names the requirement IDs it verifies; the card is **not registered** in `src/cards/index.ts` yet, its tests import the logic directly [MET-022, MET-046, STY-019] | — | **G3:** tests green |
| C.5 **Compositions** | `styles/<style>/cards/<card>.ts` for every style of the card, faithful to the mockups, and **registers the card** in `src/cards/index.ts` (from here `build-tokens` requires a composition in every style of the card [STY-019]); visual tests; `showcase/<card>.html` for every style of the card; every test names the requirement IDs it verifies [MET-023, MET-046] | — | **G4:** visual tests green, no literal values, readability asserted with `frame: none` and, where the card has a backdrop, on both fixtures |
| C.6 **HA test** | Checks the performance budgets (CLAUDE.md §14, image budgets included: refresh interval, no jank when the image arrives) on the wall tablet with you. Gives you the YAML config (layout slot for the panel, card config for Lovelace) and what to check: states, sizes, light/dark, **every style of the card** by changing `material:` (and the "not available" message in an excluded style), **both hosts**, phone/tablet, non-admin user [MET-024]. The GlassHome benchmark is **not** part of C.6: the owner deferred it to one run after the first two cards (C.8) [PERF-011] | test | **G5:** test passed |
| C.7 **Closing** | `npm run check`; the card's screenshots for every style; rows in the showcases and in the comparison; `examples/<card>.yaml` and the comparison dashboard; `CHECKLIST.md`, `STATUS.md`, changelog; opens the pull request with the showcase, listing every requirement ID touched with its evidence (the trace is green) [MET-025, MET-047] | review and merge the PR | **merge** |
| C.8 | After the merge, proposes the next card. After the **second** card closed, proposes the GlassHome benchmark first (one run: install GlassHome temporarily as an App, same entities, results in `docs/benchmarks.md`) [MET-026, PERF-011] | confirm | — |

A "no" at a gate sends the work back to the step the correction points to: a layout problem goes back to C.2, wrong behaviour to C.4, a part that does not hold up to C.3. Claude notes it in `STATUS.md`. [MET-027]

## 5. Chats, branches and commits
- Path A: one chat, branch `setup`. Path B: one chat per style, branch `style/<style>`. Path C: **one chat per card**, branch `card/<card>`. [GH-005, MET-028]
- Open a new chat when the element changes or when the chat gets long (typically after C.2 or C.4): first close the step, update `STATUS.md` and commit. [MET-028]
- Every closed step = one commit. Every closed element = one pull request that you merge. Details in `docs/05-github.md`. [GH-006]

## 6. Format of every proposal [MET-005]

```
📍 Where we are  Fan · step C.2 Mockup · active styles: <style-a>, <style-b>
✅ Done          G1 approved on 04/12 (docs/specs/fan.md)
➡️ I propose     <style-a> canvas: 5 states × S/M/L × light/dark, cases 5 speeds and continuous (level → scale)
                 <style-b> canvas: same (level.discrete-few → dots, continuous → track)
🙋 Need from you  Look at the two canvases and say "ok" or what to change
🚦 Gate          G2 — mockups approved
```

## 7. What Claude does not do
- Does not write logic before G2, nor compositions before G3. [MET-029]
- Does not make a card exclusive unless the choice is in the approved spec. [MET-030]
- Does not put style conditions in logic. [ARC-002]
- Does not put an image in a style, does not add blur over an image and does not add a refresh timer outside the image budgets (CLAUDE.md §14.5, §15). [PERF-015, PERF-016, STY-021]
- Does not add a control to the vocabulary without mapping it in every style. [CTL-006]
- Does not tick `[x]` before G5, does not merge and does not push to `main`. [GH-003, GH-004, MET-031]
- Does not work on two elements in parallel. [MET-002]
- Does not leave a rule without an ID, a commit without its `Refs:` trailer, or a requirement marked `implemented` or `verified` without evidence (CLAUDE.md §16). [MET-039, MET-041, MET-043]
- Does not start a new card while a performance budget is failing or NH trails GlassHome in the benchmark (CLAUDE.md §14.4). [PERF-012]

## 8. Exceptions
- **Fix** of a closed card: a new element "fix: …", C.1 reduced to one line; C.2 is skipped only if the defect is not visual. [MET-032]
- **Card only for some styles**: allowed as an **exclusive card** (CLAUDE.md §12), declared in `catalog.json` and approved at G1. Logic stays shared; steps C.2 and C.5 cover only the card's styles. [MET-034]
- **Extending an exclusive card to another style**: a new element on branch `card/<card>`, Path C from step C.2 for the new style; `catalog.json` updated. [MET-033]
