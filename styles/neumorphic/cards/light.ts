// @req CRD-LIGHT-002, CRD-LIGHT-003, CRD-LIGHT-004, CRD-LIGHT-006, CRD-LIGHT-007, CRD-LIGHT-008, CRD-LIGHT-010, CRD-LIGHT-011, CRD-LIGHT-012, CRD-LIGHT-014, CRD-LIGHT-015
// @req STY-009, STY-016, CTL-003, CTL-005, A11Y-002, A11Y-004, A11Y-008
// Light in Neumorphic. Follows the approved drawing (canvas "NH Neumorphic: Light"): the style's own parts, the layout in
// cards/light.css, nothing else. It reads only the view-model and the composition context (ARC-003).
//   S: one row (icon, name, switch).   M: icon and name, then state well and switch, then the brightness slider.
//   L: as M, plus the temperature swatches (one row) and the colour swatches (two rows of four).
//   With a background (M, L): name and state sit on the scrim inside the framed image, the controls stay on the surface.
// A control the light cannot do is absent from the view-model, so it is absent here; one that cannot work now (the light is off,
// unavailable or in error) is drawn in the part's inactive look and does nothing (CRD-LIGHT-008).
import { html, nothing, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { actionFor } from "../../../src/core/actions";
import { gestureHandlers } from "../../../src/core/gestures";
import type { Backdrop } from "../../../src/core/backdrop";
import type { Composition } from "../../../src/core/style";
import type { Color, ColorPreset, Level } from "../../../src/controls";
import type { LightViewModel } from "../../../src/cards/light/logic";
import { icon } from "./icons";

const cap = (s: string): string => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

/** The sRGB of a black-body colour temperature (Tanner Helland's fit), as the CSS colour of a swatch. Content, not skin (D1). */
export function kelvinColour(kelvin: number): string {
  const t = kelvin / 100;
  const clamp = (x: number): number => Math.round(Math.max(0, Math.min(255, x)));
  const r = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -0.1332047592;
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * (t - 60) ** -0.0755148492;
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return `rgb(${clamp(r)} ${clamp(g)} ${clamp(b)})`;
}

/** The colour a swatch shows: the kelvin value, or the hue at the preset's saturation. */
export const swatchColour = (value: ColorPreset["value"]): string =>
  typeof value === "number" ? kelvinColour(value) : `hsl(${value[0]} ${value[1]}% 50%)`;

export const light: Composition<LightViewModel> = (vm, ctx) => {
  const { t, size, state } = ctx;
  const glyph = icon(vm.icon);
  const name = html`<span class="nh-title et-name">${vm.title}</span>`;
  const flag = state === "pending" || state === "unavailable" || state === "error" ? state : undefined;
  const label = `${vm.title}, ${vm.status.text}`;

  // ---- the control (power) ---------------------------------------------------------------------------------------------------
  const power = (): TemplateResult => {
    const busy = state === "pending" ? "true" : undefined;
    const disabled = !vm.power.available ? "true" : undefined;
    return html`<button class="nh-switch" type="button" role="switch" aria-checked=${vm.power.on ? "true" : "false"} data-state=${flag ?? nothing}
      aria-busy=${busy ?? nothing} aria-disabled=${disabled ?? nothing} aria-label=${label}
      @click=${() => { if (vm.power.available && !vm.power.pending) vm.power.toggle(); }}><span class="nh-switch-thumb"></span></button>`;
  };

  // ---- the state well --------------------------------------------------------------------------------------------------------
  const well = (): TemplateResult => html`<div class="nh-well" data-tone=${vm.status.tone}><span class="nh-dot"></span><span class="nh-state-text">${vm.status.text}</span></div>`;

  // ---- brightness: the slider part -------------------------------------------------------------------------------------------
  // inactive (off, unavailable, error) is the part's `unavailable` look; a command in flight is its `pending` look
  const controlState = (c: { available: boolean; pending: boolean }): "on" | "pending" | "unavailable" =>
    !c.available ? "unavailable" : c.pending ? "pending" : "on";
  const slider = (b: Level): TemplateResult => html`<nh-neumorphic-slider .value=${b.value} .min=${b.min} .max=${b.max} .step=${b.step}
    .label=${cap(t("light.brightness"))} .valueText=${`${b.value} ${b.unit}`} .state=${controlState(b)}
    @nh-change=${(e: CustomEvent<{ value: number }>) => b.set(e.detail.value)}></nh-neumorphic-slider>`;

  // ---- colour: a swatch row, one radio per preset ----------------------------------------------------------------------------
  const swatches = (c: Color, groupLabel: string, cls: string): TemplateResult => {
    const inactive = controlState(c) === "unavailable";
    return html`<div class="nh-swatch-row ${cls}" role="radiogroup" aria-label=${groupLabel}>${(c.presets ?? []).map((p) => html`<button class="nh-swatch"
      type="button" role="radio" aria-checked=${p.active ? "true" : "false"} aria-label=${p.label} style=${styleMap({ "--nh-swatch": swatchColour(p.value) })}
      data-state=${inactive ? "unavailable" : nothing} aria-disabled=${inactive ? "true" : nothing}
      @click=${() => { if (c.available) c.set(p.value); }}></button>`)}</div>`;
  };

  // ---- the controls under the head, in the order the drawing has them -------------------------------------------------------
  const controls = (): TemplateResult | typeof nothing => {
    if (size === "s") return nothing;
    const parts: unknown[] = [
      vm.brightness ? slider(vm.brightness) : nothing,
      size === "l" && vm.temperature ? swatches(vm.temperature, cap(t("light.temperature")), "lt-temps") : nothing,
      size === "l" && vm.hue ? swatches(vm.hue, cap(t("light.hue")), "lt-hues") : nothing,
    ].filter((p) => p !== nothing);
    return parts.length ? html`<div class="lt-controls">${parts}</div>` : nothing;
  };

  // ---- the background: image set in a frame, name and state on the scrim ------------------------------------------------------
  const frame = (b: Backdrop): TemplateResult => {
    if (b.status !== "ready" || !b.src) {
      // loading, missing or failed: a flat sunken frame that still says the name and the state (CRD-LIGHT-010)
      return html`<div class="nh-backdrop-frame" data-status=${b.status}><div class="nh-backdrop-inner"><div class="et-cap"><span class="nh-state-text">${vm.title}</span><span class="nh-state-text">${vm.status.text}</span></div></div></div>`;
    }
    const focus = { "--nh-focus-x": `${b.focus.x}%`, "--nh-focus-y": `${b.focus.y}%` };
    return html`<div class="nh-backdrop-frame" data-status="ready" style=${styleMap(focus)}>
      <img class="nh-backdrop-image" src=${b.src} alt=${b.label ?? ""} loading="lazy" decoding="async" aria-hidden=${b.label ? nothing : "true"} />
      <div class="nh-backdrop-caption">${state === "error" ? nothing : html`<span class="nh-dot" data-tone=${vm.status.tone}></span>`}${name}<span class="nh-state-text">${vm.status.text}</span></div>
    </div>`;
  };

  // ---- the body ---------------------------------------------------------------------------------------------------------------
  let main: TemplateResult;
  if (size === "s") {
    main = html`<div class="et-head">${glyph}${name}${power()}</div>`;
  } else if (ctx.backdrop) {
    main = html`${frame(ctx.backdrop)}<div class="et-foot">${glyph}${power()}</div>${controls()}`;
  } else {
    main = html`<div class="et-head">${glyph}${name}</div><div class="et-foot">${well()}${power()}</div>${controls()}`;
  }

  // ---- gestures on the tile body: tap toggles, hold opens more-info (the Light's defaults, CRD-LIGHT-002) ----------------------
  const tapAction = actionFor(ctx.config, "tap").action;
  const g = gestureHandlers(ctx, () => {
    if (tapAction === "toggle") {
      if (vm.power.available && !vm.power.pending) vm.power.toggle(); // local pending at once (PERF-004)
    } else ctx.act("tap");
  });

  return html`<article class="nh-tile et lt" data-size=${size} data-state=${state} aria-label=${label}
    @pointerdown=${g.onPointerDown} @pointerup=${g.onPointerUp} @pointercancel=${g.onPointerCancel} @click=${g.onClick}
    >${main}</article>`;
};
