# Neumorphic

One monochrome ground, every shape extruded from it by a highlight at the top-left and a shade at the bottom-right: out means off, in means on, colour only as a signal, set in monospaced type.

- Design System: «Neumorphism club» · mockup canvas: «NH Neumorphic mockups» (links in `SOURCE.md`)
- Typical layout: compact tiles on one ground; keys and tiles raised, wells and tracks sunken with a 1px line; an image sits in a recessed frame with a flat scrim under its caption.
- Fonts: Space Mono and JetBrains Mono from Google Fonts (`display=swap`); change them with an HA theme key or `font:` in `nh-layout.yaml`, or `font: system` for none (see the main README).
- Theme: `theme.yaml` gives HA's own UI the style's colours, radii, shadow and font.

## Parts gallery

| Light | Dark |
|---|---|
| ![Gallery, light](screenshots/gallery-light.png) | ![Gallery, dark](screenshots/gallery-dark.png) |

## How it draws the controls

| Control | Part |
|---|---|
| `toggle` | `switch` |
| `state` | `well` |
| `reading` | `well` |
| `level` | continuous: `slider`, discrete-few: `scale`, discrete-many: `slider` |
| `setpoint` | `dial` |
| `mode-select` | `key-group` |
| `action` | `key` |
| `duration` | `slider` |
| `color` | `swatch-row` |
| `trend` | `sparkline` |
| `summary` | `chip` |
| `events` | `log` |
| `transport` | `key` |
| `media-frame` | `frame` |
| `keypad` | `keypad` |
| `backdrop` | `backdrop-frame` |

Full map: `controls.json`. Readability measurements: `SOURCE.md`.

**Visual-difference threshold (PERF-008):** a composition may differ from its approved mockup in at most **5%** of its pixels (owner, 2026-12-07); `test/styles/neumorphic-<card>.mockup.test.ts` renders both side by side in the same browser.

## Cards

| Card | Light | Dark | Example |
|---|---|---|---|
| Entity Tile | ![Entity Tile, light](screenshots/cards/entity-tile-light.png) | ![Entity Tile, dark](screenshots/cards/entity-tile-dark.png) | [`examples/entity-tile.yaml`](../../examples/entity-tile.yaml) |
| Light | ![Light, light](screenshots/cards/light-light.png) | ![Light, dark](screenshots/cards/light-dark.png) | [`examples/light.yaml`](../../examples/light.yaml) |
