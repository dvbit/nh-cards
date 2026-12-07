// Renders the real Light (logic + the Neumorphic composition + its parts) in jsdom, for the structure tests and for the browser
// tests, which serialize the result and look at the pixels. Not a mock of the card: the same element the bundle registers.
import { vi } from "vitest";
import { createCardElement, type NhCardElement } from "../../src/core/card-element";
import { registerStyle, resetStyles } from "../../src/core/style";
import { lightCard } from "../../src/cards/light/logic";
import { registerParts } from "../../styles/neumorphic/parts";
import { light } from "../../styles/neumorphic/cards/light";
import { entity, mockHass, withStates, type MockHass } from "../mock-hass";
import type { CommonConfig, HassEntity } from "../../src/core/types";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "..", "styles", "neumorphic");
/** The CSS the bundle gives every card of the style: tokens, parts, compositions (what styles/neumorphic/index.ts concatenates). */
export const STYLE_CSS = ["tokens.css", "parts.css", "cards/entity-tile.css", "cards/light.css"].map((f) => readFileSync(join(dir, f), "utf8")).join("\n");

let ready = false;
export function prepare(): void {
  if (ready) return;
  ready = true;
  registerParts();
  createCardElement(lightCard);
}

/** What the Light can do, as the entity says it (supported_color_modes). */
export const CAPS = {
  onoff: { supported_color_modes: ["onoff"] },
  dim: { supported_color_modes: ["brightness"] },
  temp: { supported_color_modes: ["color_temp"] },
  hue: { supported_color_modes: ["hs"] },
  full: { supported_color_modes: ["color_temp", "hs"] },
} as const;

export const ENTITY = "light.living_room";

/** A light that is on at 60 %, in colour temperature mode at the second preset (3100 K) or in colour mode at 225 degrees. */
export const ON_TEMP = { ...CAPS.full, brightness: 153, color_mode: "color_temp", color_temp_kelvin: 3100, min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500 };
export const ON_HUE = { ...CAPS.full, brightness: 153, color_mode: "hs", hs_color: [225, 100], min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500 };
export const OFF = { ...CAPS.full, min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500 };

export interface Rendered { el: NhCardElement; hass: MockHass; root: HTMLElement; $: (sel: string) => Element | null; $$: (sel: string) => Element[]; set: (state: string, attributes?: HassEntity["attributes"]) => Promise<void> }

/** Mounts a Light. `pending` and `error` come from the logic, the way they do in HA: a command, then an answer or silence. */
export async function mount(opts: {
  state: string; attributes?: HassEntity["attributes"]; config?: CommonConfig; dark?: boolean; reject?: string; images?: boolean;
}): Promise<Rendered> {
  prepare();
  resetStyles();
  registerStyle({ id: "neumorphic", css: STYLE_CSS, compositions: { light: light as never } });
  if (opts.images) vi.stubGlobal("Image", class { decoding = ""; set src(_v: string) { /* decoded at once */ } decode = () => Promise.resolve(); });
  const make = (state: string, attributes?: HassEntity["attributes"]) => entity(ENTITY, state, { friendly_name: "Living room", ...attributes });
  const hass = mockHass({ states: { [ENTITY]: make(opts.state, opts.attributes) }, themes: { darkMode: !!opts.dark } });
  if (opts.reject) hass.callService = async () => { throw new Error(opts.reject); };
  const el = document.createElement("nh-light") as NhCardElement;
  document.body.append(el);
  el.setConfig({ entity: ENTITY, ...opts.config });
  el.hass = hass;
  await el.updateComplete;
  if (opts.images) { await new Promise((r) => setTimeout(r, 0)); await el.updateComplete; }
  const root = el.shadowRoot!.querySelector(".nh-root") as HTMLElement;
  const set = async (state: string, attributes?: HassEntity["attributes"]): Promise<void> => {
    el.hass = withStates(hass, [make(state, attributes)]);
    await el.updateComplete;
  };
  return { el, hass, root, $: (s) => root.querySelector(s), $$: (s) => [...root.querySelectorAll(s)], set };
}

export function cleanup(): void {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
}

export { entity };
