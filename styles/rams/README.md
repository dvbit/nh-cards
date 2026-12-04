# Rams

*Weniger, aber besser.* Matte warm greys, one orange that means **on**, one yellow for the single primary action of a view, nothing that doesn't serve a purpose.

- Design System: «GlassHome Rams» · mockup canvas: «GlassHome — Rams theme» (links in `SOURCE.md`)
- Typical layout: legend top left, key top right, title and LED in the middle, reading or scale at the bottom.

## Parts gallery

| Light | Dark |
|---|---|
| ![Rams gallery, light](screenshots/gallery-light.png) | ![Rams gallery, dark](screenshots/gallery-dark.png) |

## How it draws the controls

| Control | Part |
|---|---|
| toggle | key |
| state | indicator (LED + word) |
| reading | hero (light, tabular figures) |
| level | scale with needle (snaps to the steps when discrete) |
| setpoint | scale + stepper |
| mode-select | knob (≤ 6 options) · legend-row (more) |
| action | key · yellow key for the primary one |

Full map: `controls.json`.

## Home Assistant theme

`theme.yaml` (theme **NH Rams**) gives HA's own UI and native cards this style's colours, radii, shadows and font, and makes NH follow this style by default. Generated from the tokens; copy it into `<config>/themes/`.

## Cards

| Card | Light | Dark | Example |
|---|---|---|---|
| *(no card closed yet)* | | | |
