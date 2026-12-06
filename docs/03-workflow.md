# Workflow

The sequence of steps and gates is in `docs/04-procedure.md`. This page covers how a design becomes code and how the repository and the Design Systems stay aligned.

## From mockup to composition

```
 Spec (view-model)      →  Mockup per style                →  Logic          →  Compositions per style
 docs/specs/<card>.md      the style's Claude Design canvas    src/cards/…       styles/<style>/cards/…
```

- **Each style's canvas** is linked to its Design System and includes the style's `tokens.css` + `parts.css`. [STY-008, STY-009]
- In the mockup the data is fake but **has the shape of the view-model** (same control names). A computed object with values and functions, and markup that uses them. [STY-036]
- Porting from artboard to composition is therefore 1:1: the markup stays, the fake data becomes `vm.*`, parts with behaviour become custom elements in `styles/<style>/parts/`. [STY-036]
- If porting forces a layout change, go back to the mockup: the canvas always stays aligned with the code. [STY-036]
- A card or view that can carry a `background` is mocked up three ways: no image, bright fixture, dark fixture (docs/02-styles.md § 5). The fake `backdrop` control has the vocabulary's fields (`src`, `source`, `focus`, `refresh`, `status`, `label`). [STY-010]

## Development and testing
- `vite` serves the bundle in development; the resource points to the dev server on a separate **test dashboard**. [HST-006]
- In the test dashboard every card appears **once per style** (same config, different `material:`), to compare them side by side. [HST-006]

## Sync with the Design Systems [ARC-007]

| Event | Action in the same change |
|---|---|
| You change a token in the Design System | update `tokens.json` → `build-tokens` → copy `tokens.css` back into the Design System [ARC-006] |
| You change `parts.css` or a part in `parts/` | copy into the Design System, update `gallery.html` [ARC-007] |
| You add a part to a style | `controls.json`, `parts.css`, gallery, component in the Design System [CTL-007] |
| You add a control to the vocabulary | map it in **every** `controls.json`; update "Mapping to Lovelace" of every Design System [CTL-006] |
| You change `size.tile-border` | `tokens.json` → `build-tokens` (also updates `ha-card-border-width` in `theme.yaml`) → copy `tokens.css` back; check the style with `frame: none` [STY-007] |
| You change `scrim` or `backdrop-treatment` | `tokens.json` → `build-tokens` → copy `tokens.css` back; regenerate the gallery and the readability screenshots on both fixtures [STY-006] |
| You change a card's layout in a style | mockup on the canvas first, then the composition, then `showcase/` and screenshots [ARC-007, STY-009] |
| You change `parts.css` | regenerate the style's screenshots (`npm run screenshots <style>`) [DOC-003] |
