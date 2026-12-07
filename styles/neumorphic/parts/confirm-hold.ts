// @req SEC-002, CTL-003, A11Y-002, A11Y-003, A11Y-004, PERF-004
// nh-neumorphic-confirm-hold: the ConfirmGate part, hold-to-confirm. The key fills while held (transform only); when the
// time is up it fires `nh-confirmed` once. Released early, nothing fires. Works with the keyboard (hold Space or Enter).
// The PIN variant is not drawn here: the composition shows the `keypad` part when `confirm` is "pin".
import { LitElement, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";

export class NhNeumorphicConfirmHold extends LitElement {
  /** the translated label, e.g. "hold to confirm" */
  @property() label = "";
  @property({ type: Number, attribute: "hold-ms" }) holdMs = 800;
  @property({ reflect: true }) state: "off" | "on" | "pending" | "unavailable" | "error" = "off";

  @state() private holding = false;
  private timer: ReturnType<typeof setTimeout> | undefined;

  protected createRenderRoot(): HTMLElement { return this; }
  disconnectedCallback(): void { this.cancel(); super.disconnectedCallback(); }

  private begin(): void {
    if (this.holding || this.state === "unavailable" || this.state === "pending") return;
    this.holding = true;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.holding = false;
      this.dispatchEvent(new CustomEvent("nh-confirmed", { bubbles: true, composed: true }));
    }, this.holdMs);
  }
  private cancel(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
    this.holding = false;
  }
  private keyDown = (e: KeyboardEvent): void => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); this.begin(); }
  };
  private keyUp = (e: KeyboardEvent): void => { if (e.key === " " || e.key === "Enter") this.cancel(); };

  protected render() {
    return html`<button
      class="nh-confirm-hold"
      type="button"
      style=${`--nh-hold: ${this.holding ? 100 : 0}; --nh-hold-ms: ${this.holdMs}ms;`}
      data-state=${this.state}
      ?data-holding=${this.holding}
      aria-label=${this.label || nothing}
      aria-busy=${this.state === "pending" ? "true" : nothing}
      ?disabled=${this.state === "unavailable"}
      @pointerdown=${() => this.begin()}
      @pointerup=${() => this.cancel()}
      @pointerleave=${() => this.cancel()}
      @pointercancel=${() => this.cancel()}
      @contextmenu=${(e: Event) => e.preventDefault()}
      @keydown=${this.keyDown}
      @keyup=${this.keyUp}
      @blur=${() => this.cancel()}
    >
      <span class="nh-confirm-hold-fill"></span>
      <span class="nh-confirm-hold-label">${this.label}</span>
    </button>`;
  }
}
