// @req CRD-ENTITYTILE-003, CRD-ENTITYTILE-006, CRD-ENTITYTILE-008, CRD-ENTITYTILE-009, CRD-ENTITYTILE-010, CRD-ENTITYTILE-011, CRD-ENTITYTILE-014
// @req STY-009, STY-016, CTL-003, CTL-005, SEC-002, SEC-003, A11Y-002, A11Y-004, A11Y-008
// Entity Tile in Neumorphic. Follows the approved drawing (canvas "NH Neumorphic: Entity Tile"): the style's own parts, the
// layout in cards/entity-tile.css, nothing else. It reads only the view-model and the composition context (ARC-003).
//   S: one row (icon, name, switch / short confirm-hold).   M: icon and name, then state well and control.
//   L: as M, the state read large without an image; a lock with a code swaps its content for the keypad.
//   With a background (M, L): name and state sit on the scrim inside the framed image, the control stays on the surface.
import { html, nothing, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { actionFor } from "../../../src/core/actions";
import { gestureHandlers } from "../../../src/core/gestures";
import type { Backdrop } from "../../../src/core/backdrop";
import type { Composition } from "../../../src/core/style";
import type { EntityTileViewModel } from "../../../src/cards/entity-tile/logic";
import { icon } from "./icons";

const cap = (s: string): string => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

/** The state a part carries for its own look: only the ones that change it (the others are the part's default). */
const partState = (state: string): "off" | "on" | "pending" | "unavailable" | "error" =>
  state === "pending" || state === "unavailable" || state === "error" ? state : state === "on" ? "on" : "off";

export const entityTile: Composition<EntityTileViewModel> = (vm, ctx) => {
  const { t, size, state } = ctx;
  const isLock = ctx.config.entity?.startsWith("lock.") ?? false;
  const gate = vm.power.confirm; // none | tap | hold | pin
  const unlocked = isLock && state === "off";
  const glyph = icon(vm.icon, { unlocked });
  const name = html`<span class="nh-title et-name">${vm.title}</span>`;
  const flag = state === "pending" || state === "unavailable" || state === "error" ? state : undefined;
  const label = `${vm.title}, ${vm.status.text}`;

  // ---- the control (power) ---------------------------------------------------------------------------------------------------
  const power = (): TemplateResult => {
    const busy = state === "pending" ? "true" : undefined;
    const disabled = !vm.power.available ? "true" : undefined;
    if (!isLock && (gate === "none" || gate === "tap")) {
      return html`<button class="nh-switch" type="button" role="switch" aria-checked=${vm.power.on ? "true" : "false"} data-state=${flag ?? nothing}
        aria-busy=${busy ?? nothing} aria-disabled=${disabled ?? nothing} aria-label=${label}
        @click=${() => { if (vm.power.available && !vm.power.pending) vm.power.toggle(); }}><span class="nh-switch-thumb"></span></button>`;
    }
    // a lock asks for a code: the key opens the keypad on L, and the tile's more-info on S and M (D4)
    if (gate === "pin") {
      const open = size === "l" && vm.keypad;
      return html`<button class="nh-key" type="button" aria-label=${t("confirm.enter_code")} aria-disabled=${disabled ?? nothing} data-state=${flag ?? nothing}
        @click=${(e: Event) => {
          if (!vm.power.available) return;
          if (!open) { ctx.act("tap", { confirmed: true }); return; }
          const tile = (e.currentTarget as HTMLElement).closest(".et");
          tile?.setAttribute("data-keypad", "");
          queueMicrotask(() => tile?.querySelector<HTMLElement>(".et-keypad .nh-key")?.focus());
        }}>${cap(t("confirm.enter_code"))}</button>`;
    }
    // hold (or tap) to confirm: the ConfirmGate part (SEC-002); the label names the command that will run next
    const unlockNext = state !== "off";
    const long = t(unlockNext ? "confirm.unlock" : "confirm.lock");
    const text = size === "s" ? t(unlockNext ? "confirm.unlock_short" : "confirm.lock_short") : cap(long);
    return html`<nh-neumorphic-confirm-hold .label=${text} .state=${partState(flag ?? "off")} @nh-confirmed=${() => vm.power.toggle()}></nh-neumorphic-confirm-hold>`;
  };

  // ---- the state well --------------------------------------------------------------------------------------------------------
  const well = (): TemplateResult => html`<div class="nh-well" data-tone=${vm.status.tone}><span class="nh-dot"></span><span class="nh-state-text">${vm.status.text}</span></div>`;

  // ---- the background: image set in a frame, name and state on the scrim ------------------------------------------------------
  const frame = (b: Backdrop): TemplateResult => {
    if (b.status !== "ready" || !b.src) {
      // loading, missing or failed: a flat sunken frame that still says the name and the state (CRD-ENTITYTILE-009)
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
    main = html`${frame(ctx.backdrop)}<div class="et-foot">${glyph}${power()}</div>`;
  } else if (isLock) {
    main = html`<div class="et-head">${glyph}${name}${well()}</div><div class="et-foot et-wide">${power()}</div>`;
  } else {
    const hero = size === "l";
    main = html`<div class="et-head">${glyph}${name}</div>
      ${hero ? html`<div class="et-hero"><span class="nh-hero">${vm.status.text}</span></div>` : nothing}
      <div class="et-foot">${hero ? html`<span></span>` : well()}${power()}</div>`;
  }

  // ---- the keypad, inside the tall L tile (D4); its state (open or not) is the tile's data-keypad attribute -------------------
  const keypad = size === "l" && vm.keypad
    ? html`<div class="et-keypad">
        <div class="et-head">${glyph}${name}<button class="nh-key" type="button" aria-label=${cap(t("keypad.cancel"))}
          @click=${(e: Event) => { const tile = (e.currentTarget as HTMLElement).closest(".et"); tile?.removeAttribute("data-keypad"); tile?.querySelector<HTMLElement>(".et-main .nh-key")?.focus(); }}>✕</button></div>
        <nh-neumorphic-keypad .length=${vm.keypad.length} .state=${partState(flag ?? "on")}
          .labels=${{ clear: cap(t("keypad.clear")), enter: cap(t("keypad.enter")), display: cap(t("keypad.display")) }}
          @nh-submit=${(e: CustomEvent<{ code: string }>) => {
            (e.currentTarget as HTMLElement).closest(".et")?.removeAttribute("data-keypad");
            vm.keypad?.submit(e.detail.code); // straight to the service, never kept (SEC-003)
          }}></nh-neumorphic-keypad>
      </div>`
    : nothing;

  // ---- gestures on the tile body: tap, hold, double tap -----------------------------------------------------------------------
  const tapAction = actionFor(ctx.config, "tap").action;
  const g = gestureHandlers(ctx, () => {
    if (tapAction === "toggle" && gate === "none") {
      if (vm.power.available && !vm.power.pending) vm.power.toggle(); // local pending at once (PERF-004)
    } else if (tapAction === "more-info") ctx.act("tap", { confirmed: true }); // opening the dialog is not what the gate protects
    else ctx.act("tap"); // anything else, a lock's toggle included, still waits for the control's gate (SEC-002)
  });

  return html`<article class="nh-tile et" data-size=${size} data-state=${state} data-kind=${isLock ? "lock" : "switch"} aria-label=${label}
    @pointerdown=${g.onPointerDown} @pointerup=${g.onPointerUp} @pointercancel=${g.onPointerCancel} @click=${g.onClick}
    ><div class="et-main">${main}</div>${keypad}</article>`;
};
