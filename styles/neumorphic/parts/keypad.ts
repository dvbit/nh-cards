// @req SEC-002, SEC-003, CTL-003, A11Y-002, A11Y-003, A11Y-004
// nh-neumorphic-keypad: the `keypad` part. Collects a code and hands it to `nh-submit`; the digits live only in this element,
// are never written to config, attributes or the DOM text (the display shows one dot per digit) and are cleared on submit.
import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";

export interface KeypadLabels { clear: string; enter: string; display: string }

export class NhNeumorphicKeypad extends LitElement {
  /** if set, the code is submitted as soon as it has this many digits */
  @property({ type: Number }) length?: number;
  @property({ attribute: false }) labels: KeypadLabels = { clear: "", enter: "", display: "" };
  @property({ reflect: true }) state: "off" | "on" | "pending" | "unavailable" | "error" = "on";

  @state() private count = 0;
  private code = "";

  protected createRenderRoot(): HTMLElement { return this; }
  disconnectedCallback(): void { this.reset(); super.disconnectedCallback(); }

  private reset(): void { this.code = ""; this.count = 0; }
  private add(d: string): void {
    if (this.state === "unavailable" || this.state === "pending") return;
    this.code += d;
    this.count = this.code.length;
    if (this.length && this.code.length >= this.length) this.submit();
  }
  private submit(): void {
    if (!this.code) return;
    const code = this.code;
    this.reset();
    this.dispatchEvent(new CustomEvent("nh-submit", { detail: { code }, bubbles: true, composed: true }));
  }

  protected render() {
    const dots = "•".repeat(this.count);
    return html`<div class="nh-keypad" data-state=${this.state} aria-busy=${this.state === "pending" ? "true" : nothing}>
      <div class="nh-well nh-keypad-display" role="status" aria-label=${this.labels.display || nothing}>${dots || html`&nbsp;`}</div>
      <div class="nh-keypad-keys">
        ${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => html`<button class="nh-key" type="button" @click=${() => this.add(d)}>${d}</button>`)}
        <button class="nh-key" type="button" aria-label=${this.labels.clear || nothing} @click=${() => this.reset()}>⌫</button>
        <button class="nh-key" type="button" @click=${() => this.add("0")}>0</button>
        <button class="nh-key" data-variant="primary" type="button" aria-label=${this.labels.enter || nothing} @click=${() => this.submit()}>↵</button>
      </div>
    </div>`;
  }
}
