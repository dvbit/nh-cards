# <Card name> [MET-007]

- **Checklist row:** <e.g. F3>
- **Type:** `custom:nh-<name>`
- **Styles of the card:** all (`"*"`) | exclusive to: … — **reason** (if exclusive): … [STY-017, STY-020]

## Purpose
One sentence: what it lets whom do.

## Domains and entities
| Domain | Read | Control | Notes |
|---|---|---|---|

## Configuration (identical in every style)
```yaml
type: custom:nh-<name>
entity:
```
| Field | Type | Default | Required | Notes |
|---|---|---|---|---|
| `frame` | `default` \| `none` | `default` | no | common field, supported by every style (CLAUDE.md §6.4) |
| `background` | see docs/01-architecture.md | — | no | common field; remove the row if the card does not support it |

## States
| State | Condition | Notes |
|---|---|---|
| off | | |
| on | | |
| pending | | |
| unavailable | | |
| error | | |

## View-model (semantic controls) [CTL-001]
| Name | Control | Possible cases | Source (attribute / service) | Confirm |
|---|---|---|---|---|
| power | toggle | — | `state` / `fan.toggle` | none |
| speed | level | discrete-few, continuous | `percentage`, `percentage_step` / `fan.set_percentage` | none |
| backdrop | backdrop | — | `background` config | none |

## Compositions per style [CTL-005]
One subsection for every style of the card: layout per size (S / M / L) and the part used for each control.
Mark in **bold** every choice that differs from the style's default map, with the reason.

### <style>
| Control | Part | Sizes where it appears |
|---|---|---|

## Frame and backdrop [STY-015, STY-033]
- **`frame: none`:** what keeps state, tap feedback and focus visible without border, background and shadow, per style; any element that is legible only on the tile's surface.
- **Supports `background`:** yes | no — reason. [STY-022]
- **Default source:** none | area | … (e.g. a room card defaults to the area's picture).
- **What is drawn over the image, per style:** which texts, icons and controls sit on the image, and so rely on the scrim (none if the style's treatment keeps content on `surface`).
- **Treatment exceptions:** any use of a treatment other than the style's `backdrop-treatment`, with the reason.
- Readability on the bright and dark fixtures is checked at G2 and G4 (docs/02-styles.md § 5).

## Actions
| Gesture | Default | Confirm |
|---|---|---|
| tap | | |
| hold | | |
| double tap | | |

## Edge cases
Missing attributes, out-of-range values, missing entity, long texts, extreme control cases (1 step, 100 steps, 12 modes…).

## Accessibility and texts [A11Y-004, I18N-003]
ARIA roles per control, labels. New i18n keys, with the English text (the other four languages are added at C.4):
| Key | English |
|---|---|

## Requirements [MET-045]
Defined at C.1 in `requirements/cards/<card>.yaml` (IDs `CRD-<CARD>-NNN`, CLAUDE.md §16) and approved **by ID** at G1; the tests of C.4 and C.5 name these IDs.
| ID | Statement (shall) | Priority | Verification |
|---|---|---|---|
| CRD-<CARD>-001 | | must | test |

## Gates
- [ ] G1 spec and requirements approved (by ID) [MET-019]
- [ ] G2 mockups approved — <style> [ ] (one per style of the card; also with `frame: none`; with no image, bright and dark fixture if the card supports `background`) [MET-020]
- [ ] G3 logic tests green (each test named `[ID] …`) [MET-022]
- [ ] G4 visual tests green (each test named `[ID] …`) — <style> [ ] (`frame: none` readable; both fixtures if the card supports `background`) [MET-023]
- [ ] G5 HA test passed — <style> [ ] [MET-024]
