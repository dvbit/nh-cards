# Rams — origine

- **Design System:** «GlassHome Rams» — https://claude.ai/artifact/URUZvYpT6bit996CXYbAip
- **Tela mockup:** «GlassHome — Rams theme» — https://claude.ai/artifact/NvYk6iDByHC6Mu7Zt1cSrm
- Principio: *Weniger, aber besser.* Grigi caldi opachi, un arancione che significa ON, un giallo per l'unica azione primaria.

## Nomi Design System → token semantici

| Design System | Contratto | Note |
|---|---|---|
| `ground` | `color.ground` | |
| `surface` | `color.surface` | |
| `surface-sunk` | `color.surface-sunk` | |
| `line` | `color.line` | |
| `key-face` | `color.key-face` | |
| `ink` / `ink-muted` | `color.ink` / `color.ink-muted` | |
| `accent` | `color.accent`, `color.accent-soft` | Rams non sfuma: soft = accent |
| `accent-text` | `color.accent-text` | |
| `on-accent` | `color.on-accent` | |
| `signal-yellow` | `color.primary-action` | una sola per vista |
| `danger` | `color.danger` | |
| `tile-lift` | `elevation.tile` | |
| `key-rest` | `elevation.rest`, `elevation.rest-sm` | |
| `key-down` | `elevation.pressed` | |
| `well` | `elevation.well` | |
| type `label` | `type.label`, `type.state` | state = label in minuscolo |

## Parti

Elenco e mappa controllo → parte in `controls.json`. Componenti già presenti nel Design System:
Tile, Key, Indicator, Scale, Grille. Da aggiungere: knob, scale-stepper, legend-row, stepper, swatch-row, sparkline, chip, log, key-row, frame, keypad.
