# Neumorphic

One single surface, two shadows with light from 315°, one orange that means **on**. Out = off, in = on.

- Design System: «GlassHome Neumorphic» · mockup canvas: to be created (links in `SOURCE.md`)
- Typical layout: key on the left, title and pill on the right, track or reading at the bottom.

## Parts gallery

| Light | Dark |
|---|---|
| ![Neumorphic gallery, light](screenshots/gallery-light.png) | ![Neumorphic gallery, dark](screenshots/gallery-dark.png) |

## How it draws the controls

| Control | Part |
|---|---|
| toggle | key, extruded / pressed |
| state | recessed pill |
| reading | hero (bold) |
| level | track · dots (one key per step, ≤ 6 steps) |
| setpoint | arc |
| mode-select | arc (≤ 6 options) · segment (more) |
| action | key |

Full map: `controls.json`.

## Home Assistant theme

`theme.yaml` (theme **NH Neumorphic**) gives HA's own UI and native cards this style's colours, radii, shadows and font, and makes NH follow this style by default. Generated from the tokens; copy it into `<config>/themes/`.

## Cards

| Card | Light | Dark | Example |
|---|---|---|---|
| *(no card closed yet)* | | | |
