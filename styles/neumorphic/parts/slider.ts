// @req CTL-003, CTL-004, A11Y-002, A11Y-003, A11Y-004, PERF-004, PERF-005
// nh-neumorphic-slider: the `slider` part. Level continuous / discrete-many, and duration.
// Light DOM, so parts.css applies inside the card's shadow root. The value follows the pointer locally (`nh-input`);
// `nh-change` (the service call) is throttled while dragging and sent last on release.
import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { ratioOf, snap, throttle, valueAt, valueForKey, type Range } from "./range";

export const CHANGE_THROTTLE_MS = 150;

export class NhNeumorphicSlider extends LitElement {
  @property({ type: Number }) value = 0;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  /** allowed values if discrete */
  @property({ attribute: false }) steps?: number[];
  /** accessible name (the control's label, already translated) */
  @property() label = "";
  /** human text of the value, e.g. "40 %" */
  @property({ attribute: "value-text" }) valueText = "";
  @property({ reflect: true }) state: "off" | "on" | "pending" | "unavailable" | "error" = "on";

  @state() private dragging = false;
  private readonly emit = throttle((v: number) => this.fire("nh-change", v), CHANGE_THROTTLE_MS);

  protected createRenderRoot(): HTMLElement { return this; }

  private get range(): Range { return { min: this.min, max: this.max, step: this.step, steps: this.steps }; }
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
    const track = this.querySelector(".nh-slider-track")!.getBoundingClientRect();
    const half = 14; // half a thumb: the thumb centre travels from half to width - half
    const w = Math.max(1, track.width - 2 * half);
    return valueAt((e.clientX - track.left - half) / w, this.range);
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
    const n = this.steps?.length;
    return html`<div
      class="nh-slider"
      style=${`--nh-value: ${pct};${n ? ` --nh-steps: ${n};` : ""}`}
      data-state=${this.state}
      ?data-steps=${!!n}
      ?data-dragging=${this.dragging}
      role="slider"
      tabindex=${this.state === "unavailable" ? -1 : 0}
      aria-label=${this.label || nothing}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${this.value}
      aria-valuetext=${this.valueText || nothing}
      aria-orientation="horizontal"
      aria-disabled=${this.state === "unavailable" ? "true" : nothing}
      aria-busy=${this.state === "pending" ? "true" : nothing}
      @pointerdown=${this.down}
      @pointermove=${this.moveEv}
      @pointerup=${this.up}
      @pointercancel=${this.up}
      @keydown=${this.key}
    >
      <div class="nh-slider-track"><div class="nh-slider-fill"></div></div>
      <div class="nh-slider-thumb"></div>
    </div>`;
  }
}
