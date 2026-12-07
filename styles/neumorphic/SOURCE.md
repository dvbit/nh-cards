# Neumorphic — origin

- **Design System:** «Neumorphism club» — https://claude.ai/artifact/WaPSrkYDvZuPL5HkCYD6dD
- **Mockup canvas:** «NH Neumorphic mockups» — https://claude.ai/artifact/PUi8tzbF4mV43aBtMhTw55 (created at B.6: the 15 parts, light and dark; cards are added in Path C)
- **Principle:** one monochrome ground, every shape extruded from it by a highlight (top-left) and a shade (bottom-right); out means off, in means on; monospaced type; colour only as a signal. The Design System's components are examples of the language, not NH's parts (parts: B.3). [STY-002]

## Alignment of the Design System (B.6, 2026-12-07)
Added to «Neumorphism club», nothing existing changed: `project/nh/tokens.css` and `project/nh/parts.css` (copies of this style's generated `tokens.css` and `parts.css`), the component `NhParts` (guidelines and a live preview of the 15 parts), and the section `project/mapping-to-lovelace.md` ("Mapping to Lovelace": contract, vocabulary, this style's parts and map, and the decisions that differ from the examples). Its `tokens.json` was not touched: the values NH derived (`color.scrim`, `elevation.rest-sm`, `size.icon`, `size.range-height`, `size.compact-below`) are listed in the mapping section. The repository wins on any difference; update both in the same change (ARC-007).

## Design System names → semantic tokens
| Design System | Contract | Notes |
|---|---|---|
| `surface` | `color.ground`, `color.surface`, `color.key-face`, `color.surface-sunk` | one ground: all four are the same value; wells differ by shadow and `line`, not by colour |
| `outline` | `color.line` | 1px boundary of wells and tracks (3.8:1 light, 4.0:1 dark) |
| `text`, `text-muted` | `color.ink`, `color.ink-muted` | 11.7:1 and 6.0:1 light; 11.9:1 and 6.5:1 dark |
| `primary` | `color.accent`, `color.accent-text`, `color.primary-action` | the only colour that means "on" or "selected" |
| `on-primary` | `color.on-accent` | 6.1:1 light, 8.6:1 dark on `primary-action` |
| `danger-ink` | `color.danger` | the source `danger` fails text contrast (3.0:1) and is not used |
| — | `color.accent-soft` | **derived:** `accent` at about 14% alpha |
| — | `color.scrim` | **derived:** `surface` at 80% alpha; checked on the bright and dark fixtures at G-B3 |
| `shadow-raised` | `elevation.tile` | |
| `shadow-raised-sm` | `elevation.rest` | |
| — | `elevation.rest-sm` | **derived:** half strength of `shadow-raised-sm`, for thumbs and small knobs |
| `shadow-inset-sm` | `elevation.pressed` | |
| `shadow-inset` | `elevation.well` | |
| `shadow-inset-lg` | `elevation.on` | a part that is on sinks deeper than under a finger |
| `--font-primary` (Space Mono) | `font.sans` | |
| `--font-mono` (JetBrains Mono) | `font.mono` | numerals and small labels |
| Google Fonts families, weights 400 and 700 | `font.google` | the loader adds one `<link>` with `display=swap` (B.2b); the owner can change families |
| `display-md` | `type.hero` | 28/32, 700, -0.01em |
| `h3` | `type.title` | 16/24, 700 |
| `body` | `type.body` | 14/22, 400 |
| `eyebrow` | `type.label` | 12/16, 700, 0.12em; uppercase and mono family set in the part CSS |
| — | `type.state` | **derived:** `body-sm` in bold, 13/20, 700 |
| `code` | `type.numeral` | 13/20, 400; mono family set in the part CSS |
| `space-2, 4, 5, 6, 7` | `space.1…5` | 4, 8, 12, 16, 24 px; `space-1` (2px) and `space-3` (6px) have no slot |
| `radius-md`, `radius-lg`, `radius-pill`, round shape | `radius.sm`, `radius.tile`, `radius.pill`, `radius.round` | 10, 16, 9999px, 50%; `radius-sm` (6px) and `radius-xl` (24px) have no slot |
| `control-lg` | `size.key` | 44px: NH's touch minimum (CLAUDE.md §9.1), not the Design System's 36px default |
| `control-md` | `size.key-compact` | 36px visual size; the part keeps a 44px hit area through padding |
| — | `size.icon` | **derived:** 20px (the Design System draws on a 16px grid) |
| — | `size.range-height` | **derived:** 16px, to be checked in the gallery (B.4) |
| — | `size.compact-below` | **derived:** 200px of container width, to be measured on the tablet |
| Card has no border | `size.tile-border` | `0` |
| glyph lights in `primary` | `behavior.icon-on` | `same` |
| disabled: 50% opacity | `behavior.unavailable-opacity` | `0.5` |
| photo inside an inset Card | `behavior.backdrop-treatment` | `framed` |

Not carried into the contract (no slot, owner decision at B.2): `primary-strong`, `secondary`, `shadow-raised-lg`, `shadow-glow`, `info`, `success-ink`, `warning-ink`. Spacing and radius steps above.

## Parts
Decided at B.3 (docs/04-procedure.md § 3). The Design System's components are examples only.

## Readability measurements (B.5, 2026-12-07)
Measured on the rendered gallery (Chrome, deviceScaleFactor 2), light and dark. Worst pixel behind each element, not an average. [A11Y-001, A11Y-006, A11Y-007]

| What | Result | Needs |
|---|---|---|
| Caption on `scrim`, bright fixture, light / dark | 11.59 / 6.44 | 4.5 (text), 3 (icons) |
| Caption on `scrim`, dark fixture, light / dark | 7.52 / 12.08 | same |
| `ink`, `ink-muted`, `accent-text`, `danger` on `ground` (`frame: none`), light | 11.70, 6.02, 5.41, 4.91 | 4.5 |
| same, dark | 11.94, 6.46, 8.04, 6.05 | 4.5 |
| `on-accent` on `primary-action`, light / dark | 6.07 / 8.58 | 4.5 |
| `accent` (fill, thumb, arc) and `danger` vs `ground`, light / dark | 5.41, 4.91 / 8.04, 6.05 | 3 |
| Boundary of wells and tracks, before the `color.line` border | 1.12 to 1.35 | 3 (**failed**) |
| Boundary of wells and tracks, with the 1px `color.line` border | 3.82 to 4.02 | 3 |
| Boundary of a raised key or of the tile (shadow only) | 1.21 to 1.34 | 3 (**open**, see below) |

- The `framed` treatment puts only the caption over the image, on the flat `scrim`; the image area carries no text or control. No `blur` or `backdrop-filter` is used anywhere.
- The `unavailable` look (50% opacity) is exempt from contrast, as a disabled control.
- Open: a raised key is identified by its label or glyph (≥ 4.5:1), not by its shadow. Icon-only keys (transport, keypad) rely on the glyph. Giving keys the `line` border too would reach 3:1 and flatten the look: the owner decides at G-B3.
