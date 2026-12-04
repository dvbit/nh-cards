# Neumorphic — origine

- **Design System:** «GlassHome Neumorphic» — https://claude.ai/artifact/VtbxqgnHmXmV1kz7yho5Zv
- **Tela mockup:** da creare (collegata a questo Design System). Esiste un design precedente, «Home Assistant neumorphic dashboard», come riferimento.
- Principio: una sola superficie, due ombre (luce da 315°), un arancione che significa ON. Fuori = spento, dentro = acceso.

## Nomi Design System → token semantici

| Design System | Contratto | Note |
|---|---|---|
| `neu-bg` | `color.ground`, `color.surface`, `color.surface-sunk`, `color.key-face` | una sola superficie: la profondità la danno le ombre |
| `neu-border` | `color.line` | solo separatori |
| `neu-secondary` | — | non usato dal contratto |
| `neu-hi` / `neu-lo` | — | solo dentro le ombre |
| `ink` / `ink-muted` | `color.ink` / `color.ink-muted` | |
| `accent` | `color.accent`, `color.accent-text`, `color.primary-action` | |
| `accent-soft` | `color.accent-soft` | |
| `on-accent` | `color.on-accent` | |
| `danger` | `color.danger` | |
| — | `elevation.tile` = `none` | la tile non ha ombra esterna |
| `raised-lg` | `elevation.rest` | |
| `raised-sm` | `elevation.rest-sm` | |
| `pressed-lg` | `elevation.pressed` | |
| `pressed-sm` | `elevation.well` | |
| — | `type.numeral` | aggiunto per il contratto (= label) |

## Parti

Elenco e mappa controllo → parte in `controls.json`. Componenti già presenti nel Design System:
Tile, Key, Pill, Track. Da aggiungere: dots, arc, segment, stepper, swatch-row, sparkline, chip, log, key-row, frame, keypad.
