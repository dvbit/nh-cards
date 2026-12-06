// @req ARC-009, HST-004
// nh-editor: the card editor, generated from the card's schema with HA's ha-form.
import { LitElement, html, nothing } from "lit";
import { cardByName } from "../../src/cards";
import { toFormSchema } from "../../src/core/schema";
import type { Hass } from "../../src/core/types";

export class NhEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  hass?: Hass;
  private _config?: Record<string, unknown>;

  setConfig(config: Record<string, unknown>): void {
    this._config = config;
    this.requestUpdate();
  }

  protected render() {
    const type = String(this._config?.type ?? "");
    const def = cardByName(type.replace(/^custom:nh-/, "").replace(/^nh-/, ""));
    if (!this._config || !def) return html`${nothing}`;
    return html`<ha-form .hass=${this.hass} .data=${this._config} .schema=${toFormSchema(def.schema)} .computeLabel=${(s: { name: string }) => s.name} @value-changed=${this.changed}></ha-form>`;
  }

  private changed = (ev: CustomEvent<{ value: Record<string, unknown> }>): void => {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: ev.detail.value }, bubbles: true, composed: true }));
  };
}
