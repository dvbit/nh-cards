// @req SEC-001, SEC-002, SEC-003
// Gestures become HA's native `hass-action` event; controls only call view-model functions.
// The ConfirmGate: an action with confirm != "none" does not fire until the part reports it confirmed.
// A PIN is never read from the config: it is asked at runtime by the keypad and goes straight to the service.
import type { ActionConfig, CommonConfig } from "./types";

export type Gesture = "tap" | "hold" | "double_tap";
export type Confirm = NonNullable<CommonConfig["confirm"]>;
export type ActionResult = "fired" | "needs-confirm" | "none";

const KEYS: Record<Gesture, "tap_action" | "hold_action" | "double_tap_action"> = {
  tap: "tap_action",
  hold: "hold_action",
  double_tap: "double_tap_action",
};

/** The action configured for a gesture. Defaults: tap opens more-info, hold and double tap do nothing. */
export function actionFor(config: CommonConfig, gesture: Gesture): ActionConfig {
  return config[KEYS[gesture]] ?? { action: gesture === "tap" ? "more-info" : "none" };
}

/** True when the action must be confirmed first (locks, alarm, gates, garage doors, outdoor covers: SEC-002). */
export const needsConfirm = (confirm: Confirm | undefined): boolean => !!confirm && confirm !== "none";

/**
 * Fires `hass-action` on `node` for a gesture. With confirm set, nothing is fired until `confirmed` is true;
 * the caller (a style's part) then shows the ConfirmGate in its own language and calls again with `confirmed: true`.
 */
export function runAction(node: EventTarget, config: CommonConfig, gesture: Gesture, opts: { confirmed?: boolean } = {}): ActionResult {
  const action = actionFor(config, gesture);
  if (action.action === "none") return "none";
  if (needsConfirm(config.confirm) && !opts.confirmed) return "needs-confirm";
  node.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true, detail: { config, action: gesture } }));
  return "fired";
}
