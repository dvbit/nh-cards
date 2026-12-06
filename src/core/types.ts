// @req ARC-005
// The minimal Home Assistant interface the core needs. src/ never imports Lovelace or HA frontend types (ARC-005).

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown> & { entity_picture?: string; friendly_name?: string };
  last_changed?: string;
  last_updated?: string;
}

export interface HassArea {
  area_id: string;
  name?: string;
  picture?: string | null;
}

export interface HassConnection {
  subscribeMessage<T>(callback: (message: T) => void, subscribeMessage: Record<string, unknown>): Promise<() => Promise<void> | void>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  areas?: Record<string, HassArea>;
  user?: { id: string; name?: string; is_admin?: boolean };
  language?: string;
  locale?: { language?: string };
  themes?: { darkMode?: boolean; theme?: string; themes?: Record<string, Record<string, unknown>> };
  connection?: HassConnection;
  callService?(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>;
}

export type CardSize = "s" | "m" | "l";
export type Frame = "default" | "none";

export interface FocusPoint {
  x: number;
  y: number;
}

/** `background` as written in YAML (docs/01-architecture.md). */
export type BackgroundConfig =
  | false
  | { image?: string; entity?: string; area?: string; focus?: FocusPoint; refresh?: number };

export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

/** Common configuration of every card (ARC-009). */
export interface CommonConfig {
  type?: string;
  entity?: string;
  entities?: string[];
  name?: string;
  icon?: string;
  size?: CardSize;
  material?: string;
  frame?: Frame;
  background?: BackgroundConfig;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  confirm?: "none" | "tap" | "hold" | "pin";
}

export type CardState = "off" | "on" | "pending" | "unavailable" | "error";
