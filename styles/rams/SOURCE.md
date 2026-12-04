# Rams — origin

- **Design System:** «GlassHome Rams» — https://claude.ai/artifact/URUZvYpT6bit996CXYbAip
- **Mockup canvas:** «GlassHome — Rams theme» — https://claude.ai/artifact/NvYk6iDByHC6Mu7Zt1cSrm
- Principle: *Weniger, aber besser.* Matte warm greys, one orange that means ON, one yellow for the single primary action.

## Design System names → semantic tokens

| Design System | Contract | Notes |
|---|---|---|
| `ground` | `color.ground` | |
| `surface` | `color.surface` | |
| `surface-sunk` | `color.surface-sunk` | |
| `line` | `color.line` | |
| `key-face` | `color.key-face` | |
| `ink` / `ink-muted` | `color.ink` / `color.ink-muted` | |
| `accent` | `color.accent`, `color.accent-soft` | Rams does not blend: soft = accent |
| `accent-text` | `color.accent-text` | |
| `on-accent` | `color.on-accent` | |
| `signal-yellow` | `color.primary-action` | one per view |
| `danger` | `color.danger` | |
| `tile-lift` | `elevation.tile` | |
| `key-rest` | `elevation.rest`, `elevation.rest-sm` | |
| `key-down` | `elevation.pressed` | |
| `well` | `elevation.well` | |
| type `label` | `type.label`, `type.state` | state = label in lower case |

## Parts

List and control → part map in `controls.json`. Components already in the Design System:
Tile, Key, Indicator, Scale, Grille. To add: knob, scale-stepper, legend-row, stepper, swatch-row, sparkline, chip, log, key-row, frame, keypad.
