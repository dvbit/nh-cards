# Workflow

The sequence of steps and gates is in `docs/04-procedure.md`. This page covers how a design becomes code and how the repository and the Design Systems stay aligned.

## From mockup to composition

```
 Spec (view-model)      →  Mockup per style                →  Logic          →  Compositions per style
 docs/specs/<card>.md      the style's Claude Design canvas    src/cards/…       styles/<style>/cards/…
```

- **Each style's canvas** is linked to its Design System and includes the style's `tokens.css` + `parts.css`.
- In the mockup the data is fake but **has the shape of the view-model** (same control names). It is the same pattern as the Rams oven mockup: a computed object with values and functions, and markup that uses them.
- Porting from artboard to composition is therefore 1:1: the markup stays, the fake data becomes `vm.*`, parts with behaviour become custom elements in `styles/<style>/parts/`.
- If porting forces a layout change, go back to the mockup: the canvas always stays aligned with the code.

## Development and testing
- `vite` serves the bundle in development; the resource points to the dev server on a separate **test dashboard**.
- In the test dashboard every card appears **once per style** (same config, different `material:`), to compare them side by side.

## Sync with the Design Systems

| Event | Action in the same change |
|---|---|
| You change a token in the Design System | update `tokens.json` → `build-tokens` → copy `tokens.css` back into the Design System |
| You change `parts.css` or a part in `parts/` | copy into the Design System, update `gallery.html` |
| You add a part to a style | `controls.json`, `parts.css`, gallery, component in the Design System |
| You add a control to the vocabulary | map it in **every** `controls.json`; update "Mapping to Lovelace" of every Design System |
| You change a card's layout in a style | mockup on the canvas first, then the composition, then `showcase/` and screenshots |
| You change `parts.css` | regenerate the style's screenshots (`npm run screenshots <style>`) |
