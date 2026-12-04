# <Card name>

- **Checklist row:** <e.g. F3>
- **Type:** `custom:nh-<name>`
- **Styles of the card:** all (`"*"`) | exclusive to: … — **reason** (if exclusive): …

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

## States
| State | Condition | Notes |
|---|---|---|
| off | | |
| on | | |
| pending | | |
| unavailable | | |
| error | | |

## View-model (semantic controls)
| Name | Control | Possible cases | Source (attribute / service) | Confirm |
|---|---|---|---|---|
| power | toggle | — | `state` / `fan.toggle` | none |
| speed | level | discrete-few, continuous | `percentage`, `percentage_step` / `fan.set_percentage` | none |

## Compositions per style
One subsection for every style of the card: layout per size (S / M / L) and the part used for each control.
Mark in **bold** every choice that differs from the style's default map, with the reason.

### rams
| Control | Part | Sizes where it appears |
|---|---|---|

### neumorphic
| Control | Part | Sizes where it appears |
|---|---|---|

## Actions
| Gesture | Default | Confirm |
|---|---|---|
| tap | | |
| hold | | |
| double tap | | |

## Edge cases
Missing attributes, out-of-range values, missing entity, long texts, extreme control cases (1 step, 100 steps, 12 modes…).

## Accessibility and texts
ARIA roles per control, labels. New i18n keys, with the English text (the other four languages are added at C.4):
| Key | English |
|---|---|

## Gates
- [ ] G1 spec approved
- [ ] G2 mockups approved — rams [ ] · neumorphic [ ]
- [ ] G3 logic tests green
- [ ] G4 visual tests green — rams [ ] · neumorphic [ ]
- [ ] G5 HA test passed — rams [ ] · neumorphic [ ]
