// @req STY-005, STY-037, ARC-012
// Style registry: skin + parts + compositions of every style, chosen by `material`.
import type { TemplateResult } from "lit";
import type { Translate } from "./i18n";
import type { ActionResult, Gesture } from "./actions";
import type { Backdrop } from "./backdrop";
import type { CardSize, CardState, CommonConfig, Frame, Hass } from "./types";

/** What a composition receives next to the view-model. */
export interface CompositionContext<C extends CommonConfig = CommonConfig> {
  config: C;
  hass: Hass;
  t: Translate;
  state: CardState;
  size: CardSize;
  frame: Frame;
  mode: "light" | "dark";
  /** the `background` of the card resolved for its slot (undefined: none); compositions never read the source (ARC-015) */
  backdrop?: Backdrop;
  /** runs the card's tap, hold or double-tap action through `hass-action`, honouring `confirm` (SEC-001, SEC-002) */
  act: (gesture: Gesture, opts?: { confirmed?: boolean }) => ActionResult;
}

/** A card's composition in one style: view-model in, template out (ARC-003). */
export type Composition<VM = unknown> = (vm: VM, ctx: CompositionContext) => TemplateResult;

/** Any composition, whatever its view-model: the card element passes the view-model its own logic produced. */
export type AnyComposition = (vm: never, ctx: CompositionContext) => TemplateResult;

/** A style as registered: its id (= `material:` value) and one composition per card. */
export interface StyleModule {
  id: string;
  compositions: Record<string, AnyComposition>;
  /** tokens.css + parts.css of the style, adopted by every card element in its shadow root */
  css?: string;
}

const registry = new Map<string, StyleModule>();

export function registerStyle(style: StyleModule): void {
  registry.set(style.id, style);
}

export const getStyle = (id: string): StyleModule | undefined => registry.get(id);

/** Registered styles, in the alphabetical order of their folders in styles/. */
export const listStyles = (): StyleModule[] => [...registry.values()].sort((a, b) => a.id.localeCompare(b.id));

/** Test helper: empties the registry. */
export const resetStyles = (): void => registry.clear();

export interface MaterialInputs {
  /** `material` of the card */
  card?: string;
  /** `material` of the panel layout */
  layout?: string;
  hass?: Pick<Hass, "themes">;
}

/** The `nh-material` variable of the active HA theme, if the theme sets one. */
export function themeMaterial(hass?: Pick<Hass, "themes">): string | undefined {
  const themes = hass?.themes;
  const name = themes?.theme;
  const value = name ? themes?.themes?.[name]?.["nh-material"] : undefined;
  return typeof value === "string" && value ? value : undefined;
}

/** card `material` → panel layout `material` → HA theme `nh-material` → the first style (STY-005). */
export function resolveMaterial({ card, layout, hass }: MaterialInputs): string | undefined {
  return card || layout || themeMaterial(hass) || listStyles()[0]?.id;
}

/** `data-mode` follows hass.themes.darkMode (STY-037). */
export const modeOf = (hass?: Pick<Hass, "themes">): "light" | "dark" => (hass?.themes?.darkMode ? "dark" : "light");
