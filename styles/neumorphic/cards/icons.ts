// @req CRD-ENTITYTILE-013, A11Y-004
// The icons of the Neumorphic style: line glyphs on a 24 px grid, drawn with currentColor so the state colour comes from the tile.
// A card gives an icon as an `mdi:` name (config, entity or domain default). The names the Entity Tile uses by default are drawn here;
// any other name is handed to Home Assistant's own <ha-icon> when it exists, and falls back to a plain glyph when it does not.
import { html, nothing, svg as svgTag, type SVGTemplateResult, type TemplateResult } from "lit";

const svg = (body: SVGTemplateResult): TemplateResult => html`<svg class="nh-key-icon et-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const GLYPHS: Record<string, () => TemplateResult> = {
  "mdi:lightbulb": () => svg(svgTag`<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`),
  // the same drawing off and on: the state colour (muted or accent) tells them apart, the way the tile does for every glyph
  "mdi:lightbulb-outline": () => GLYPHS["mdi:lightbulb"]!(),
  "mdi:lock": () => svg(svgTag`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`),
  "mdi:lock-open-variant": () => svg(svgTag`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>`),
  "mdi:toggle-switch": () => svg(svgTag`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="2.5"/>`),
  "mdi:toggle-switch-outline": () => svg(svgTag`<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="8" cy="12" r="2.5"/>`),
  "mdi:help-circle": () => svg(svgTag`<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>`),
};

/** The glyph for an `mdi:` name. A lock shows its open variant when it is unlocked. */
export function icon(name: string, opts: { unlocked?: boolean } = {}): TemplateResult | typeof nothing {
  const key = name === "mdi:lock" && opts.unlocked ? "mdi:lock-open-variant" : name;
  const own = GLYPHS[key];
  if (own) return own();
  if (typeof customElements !== "undefined" && customElements.get("ha-icon")) {
    return html`<ha-icon class="nh-key-icon et-icon" icon=${name} aria-hidden="true"></ha-icon>`;
  }
  return GLYPHS["mdi:help-circle"]!();
}
