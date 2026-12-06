// @req HST-001, HST-004, LAY-002, LAY-006, LAY-007, PNL-001, SEC-005, STY-044
// nh-panel: the full-screen app registered in the HA sidebar by custom_components/nh. It receives hass, panel and narrow from HA,
// reads the layout, evaluates visibility conditions and mounts views and cards. No chrome of its own yet: the panel elements
// (navigation, header, views) are developed with Path C, one composition per style (H1–H5).
import { LitElement, css, html, nothing } from "lit";
import { html as shtml, unsafeStatic } from "lit/static-html.js";
import { visible, type Condition } from "../../src/core/conditions";
import { applyFontVars, type FontSetting } from "../../src/core/fonts";
import { translatorFor } from "../../src/core/i18n";
import type { BackgroundConfig, Hass } from "../../src/core/types";

export interface Slot {
  card: string;
  visible?: Condition | Condition[];
  [key: string]: unknown;
}

export interface View {
  id: string;
  title?: string | Record<string, string>;
  visible?: Condition | Condition[];
  background?: BackgroundConfig;
  slots?: Slot[];
  source?: "areas";
}

export interface Layout {
  material?: string;
  /** `system` (no external font request) or { sans, mono, google }: replaces the style's fonts (STY-044) */
  font?: FontSetting;
  views?: View[];
}

export interface PanelInfo {
  config?: { layout?: Layout };
}

const TAG = /^nh-[a-z0-9-]+$/;

export class NhPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    panel: { attribute: false },
    _view: { state: true },
  };

  hass?: Hass;
  narrow = false;
  panel?: PanelInfo;
  private _view?: string;

  static styles = css`
    :host { display: block; min-height: 100%; background: var(--nh-color-ground, var(--primary-background-color)); color: var(--primary-text-color); }
    nav { display: flex; gap: var(--nh-space-4, 8px); padding: var(--nh-space-4, 8px); flex-wrap: wrap; }
    .slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: var(--nh-space-6, 16px); padding: var(--nh-space-6, 16px); }
  `;

  protected willUpdate(): void {
    const error = applyFontVars(this, this.layout.font);
    if (error) console.warn(`[nh] layout font ignored: ${error}`);
  }

  private get layout(): Layout {
    return this.panel?.config?.layout ?? {};
  }

  private titleOf(view: View): string {
    const lang = this.hass?.locale?.language ?? this.hass?.language ?? "en";
    if (typeof view.title === "string") return view.title;
    return view.title?.[lang.split("-")[0] ?? "en"] ?? view.title?.en ?? view.id;
  }

  protected render() {
    const hass = this.hass;
    if (!hass) return html`${nothing}`;
    const t = translatorFor(hass);
    const ctx = { hass };
    const views = (this.layout.views ?? []).filter((v) => visible(v.visible, ctx));
    if (!views.length) return html`<p class="empty">${t("panel.empty")}</p>`;
    const current = views.find((v) => v.id === this._view) ?? views[0]!;
    const slots = (current.slots ?? []).filter((s) => TAG.test(s.card) && visible(s.visible, ctx));
    return html`
      <nav>${views.map((v) => html`<button ?aria-current=${v.id === current.id} @click=${() => (this._view = v.id)}>${this.titleOf(v)}</button>`)}</nav>
      <div class="slots">${slots.map((s) => this.mount(s, hass))}</div>
    `;
  }

  /** A slot's card config is its own: it never inherits its view's background (LAY-007). */
  private mount(slot: Slot, hass: Hass) {
    const { card, visible: _visible, ...config } = slot;
    void _visible;
    const tag = unsafeStatic(card);
    return shtml`<${tag} .hass=${hass} .layoutMaterial=${this.layout.material} .config=${{ type: `custom:${card}`, ...config }}></${tag}>`;
  }
}
