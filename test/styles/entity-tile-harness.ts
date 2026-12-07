// Renders the real Entity Tile (logic + the Neumorphic composition + its parts) in jsdom, for the structure tests and for the
// browser tests, which serialize the result and look at the pixels. Not a mock of the card: the same element the bundle registers.
import { vi } from "vitest";
import { createCardElement, type NhCardElement } from "../../src/core/card-element";
import { registerStyle, resetStyles } from "../../src/core/style";
import { entityTileCard } from "../../src/cards/entity-tile/logic";
import { registerParts } from "../../styles/neumorphic/parts";
import { entityTile } from "../../styles/neumorphic/cards/entity-tile";
import { entity, mockHass, type MockHass } from "../mock-hass";
import type { CommonConfig, HassEntity } from "../../src/core/types";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "..", "styles", "neumorphic");
/** The CSS the bundle gives every card of the style: tokens, parts, composition (what styles/neumorphic/index.ts concatenates). */
export const STYLE_CSS = ["tokens.css", "parts.css", "cards/entity-tile.css"].map((f) => readFileSync(join(dir, f), "utf8")).join("\n");

let ready = false;
export function prepare(): void {
  if (ready) return;
  ready = true;
  registerParts();
  createCardElement(entityTileCard);
}

export const SWITCH_STATES = ["off", "on", "pending", "unavailable", "error"] as const;
export type Scenario = { entity: string; state: string; attributes?: HassEntity["attributes"] };

export interface Rendered { el: NhCardElement; hass: MockHass; root: HTMLElement; $: (sel: string) => Element | null; $$: (sel: string) => Element[] }

/** Mounts a tile. `pending` and `error` come from the logic, the way they do in HA: a command and then silence, or a rejected call. */
export async function mount(opts: {
  entity: string; state: string; attributes?: HassEntity["attributes"];
  config?: CommonConfig; dark?: boolean; reject?: string; images?: boolean;
}): Promise<Rendered> {
  prepare();
  resetStyles();
  registerStyle({ id: "neumorphic", css: STYLE_CSS, compositions: { "entity-tile": entityTile as never } });
  if (opts.images) vi.stubGlobal("Image", class { decoding = ""; set src(_v: string) { /* decoded at once */ } decode = () => Promise.resolve(); });
  const hass = mockHass({ states: { [opts.entity]: entity(opts.entity, opts.state, { friendly_name: opts.entity.startsWith("lock.") ? "Front door" : "Hall light", ...opts.attributes }) }, themes: { darkMode: !!opts.dark } });
  if (opts.reject) hass.callService = async () => { throw new Error(opts.reject); };
  const el = document.createElement("nh-entity-tile") as NhCardElement;
  document.body.append(el);
  el.setConfig({ entity: opts.entity, ...opts.config });
  el.hass = hass;
  await el.updateComplete;
  if (opts.images) { await new Promise((r) => setTimeout(r, 0)); await el.updateComplete; }
  const root = el.shadowRoot!.querySelector(".nh-root") as HTMLElement;
  return { el, hass, root, $: (s) => root.querySelector(s), $$: (s) => [...root.querySelectorAll(s)] };
}

export function cleanup(): void {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
}

export { entity };
