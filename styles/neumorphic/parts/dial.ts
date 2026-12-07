// @req CTL-003, CTL-004, A11Y-002, A11Y-003, A11Y-004, PERF-004, PERF-005
// nh-neumorphic-dial: the `dial` part (setpoint). A 270-degree knob; the target follows the pointer locally (`nh-input`),
// `nh-change` is throttled while dragging and sent last on release. `current` is drawn as a marker, never as the target.
import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { ratioOf, snap, throttle, valueAt, valueForKey, type Range } from "./range";
import { CHANGE_THROTTLE_MS } from "./slider";

const SWEEP = 270; // degrees, from 7:30 (-135) to 4:30 (+135)

/** 0..1 position of a pointer on the dial; the gap at the bottom snaps to the nearer end */
export function ratioFromPoint(dx: number, dy: number): number {
  // angle clockwise from 12 o'clock, 0..360
  const a = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
  const fromStart = (a + SWEEP / 2) % 360; // 0 at 7:30
  if (fromStart <= SWEEP) return fromStart / SWEEP;
  return fromStart - SWEEP < (360 - SWEEP) / 2 ? 1 : 0;
}

export class NhNeumorphicDial extends LitElement {
  @property({ type: Number }) value = 0;
  @property({ type: Number }) current?: number;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property() label = "";
  @property() unit = "";
  @property({ attribute: "value-text" }) valueText = "";
  @property({ reflect: true }) state: "off" | "on" | "pending" | "unavailable" | "error" = "on";

  @state() private dragging = false;
  private readonly emit = throttle((v: number) => this.fire("nh-change", v), CHANGE_THROTTLE_MS);

  protected createRenderRoot(): HTMLElement { return this; }

  private get range(): Range { return { min: this.min, max: this.max, step: this.step }; }
  private fire(name: "nh-input" | "nh-change", value: number): void {
    this.dispatchEvent(new CustomEvent(name, { detail: { value }, bubbles: true, composed: true }));
  }
  private move(v: number, final: boolean): void {
    if (v === this.value && !final) return;
    this.value = v;
    this.fire("nh-input", v);
    this.emit(v);
    if (final) this.emit.flush();
  }
  private at(e: PointerEvent): number {
    const r = this.querySelector(".nh-dial")!.getBoundingClientRect();
    return valueAt(ratioFromPoint(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)), this.range);
  }

  private down = (e: PointerEvent): void => {
    if (this.state === "unavailable") return;
    this.dragging = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    this.move(this.at(e), false);
  };
  private moveEv = (e: PointerEvent): void => { if (this.dragging) this.move(this.at(e), false); };
  private up = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.dragging = false;
    this.move(this.at(e), true);
  };
  private key = (e: KeyboardEvent): void => {
    const v = valueForKey(e.key, snap(this.value, this.range), this.range);
    if (v === undefined) return;
    e.preventDefault();
    this.move(v, true);
  };

  protected render() {
    const pct = ratioOf(this.value, this.range) * 100;
    return html`<div
      class="nh-dial"
      style=${`--nh-value: ${pct};`}
      data-state=${this.state}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || nothing}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || `${this.value}${this.unit ? ` ${this.unit}` : ""}`}
      aria-disabled=${this.state === "unavailable" ? "true" : nothing}
      aria-busy=${this.state === "pending" ? "true" : nothing}
      @pointerdown=${this.down}
      @pointermove=${this.moveEv}
      @pointerup=${this.up}
      @pointercancel=${this.up}
      @keydown=${this.key}
    >
      <div class="nh-dial-arc"></div>
      <div class="nh-dial-knob"></div>
      <div class="nh-dial-readout nh-numeral">${this.value}${this.unit}</div>
    </div>`;
  }
}
