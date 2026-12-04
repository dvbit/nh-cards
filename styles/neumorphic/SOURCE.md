# Neumorphic — origin

- **Design System:** «GlassHome Neumorphic» — https://claude.ai/artifact/VtbxqgnHmXmV1kz7yho5Zv
- **Mockup canvas:** to be created (linked to this Design System). An earlier design, «Home Assistant neumorphic dashboard», exists as reference.
- Principle: one single surface, two shadows (light from 315°), one orange that means ON. Out = off, in = on.

## Design System names → semantic tokens

| Design System | Contract | Notes |
|---|---|---|
| `neu-bg` | `color.ground`, `color.surface`, `color.surface-sunk`, `color.key-face` | one single surface: depth comes from the shadows |
| `neu-border` | `color.line` | separators only |
| `neu-secondary` | — | not used by the contract |
| `neu-hi` / `neu-lo` | — | only inside shadows |
| `ink` / `ink-muted` | `color.ink` / `color.ink-muted` | |
| `accent` | `color.accent`, `color.accent-text`, `color.primary-action` | |
| `accent-soft` | `color.accent-soft` | |
| `on-accent` | `color.on-accent` | |
| `danger` | `color.danger` | |
| — | `elevation.tile` = `none` | the tile has no outer shadow |
| `raised-lg` | `elevation.rest` | |
| `raised-sm` | `elevation.rest-sm` | |
| `pressed-lg` | `elevation.pressed` | |
| `pressed-sm` | `elevation.well` | |
| — | `type.numeral` | added for the contract (= label) |

## Parts

List and control → part map in `controls.json`. Components already in the Design System:
Tile, Key, Pill, Track. To add: dots, arc, segment, stepper, swatch-row, sparkline, chip, log, key-row, frame, keypad.
