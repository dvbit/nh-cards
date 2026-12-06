import { describe, expect, it } from "vitest";
import { actionFor, needsConfirm, runAction } from "../../src/core/actions";

const node = () => {
  const el = document.createElement("div");
  const events: CustomEvent[] = [];
  el.addEventListener("hass-action", (e) => events.push(e as CustomEvent));
  return { el, events };
};

describe("actions", () => {
  it("[SEC-001] a gesture fires the native hass-action event with the config and the gesture", () => {
    const { el, events } = node();
    const config = { entity: "light.a", tap_action: { action: "toggle" } };
    expect(runAction(el, config, "tap")).toBe("fired");
    expect(events).toHaveLength(1);
    expect(events[0]!.detail).toEqual({ config, action: "tap" });
    expect(events[0]!.bubbles && events[0]!.composed).toBe(true);
  });

  it("[SEC-001] tap defaults to more-info; hold and double tap default to nothing", () => {
    const { el, events } = node();
    expect(actionFor({}, "tap")).toEqual({ action: "more-info" });
    expect(runAction(el, {}, "hold")).toBe("none");
    expect(runAction(el, { hold_action: { action: "none" } }, "hold")).toBe("none");
    expect(events).toHaveLength(0);
  });

  it("[SEC-002] with confirm set, nothing fires until the part reports the action confirmed", () => {
    const { el, events } = node();
    const config = { entity: "lock.front", confirm: "hold" as const, tap_action: { action: "toggle" } };
    expect(needsConfirm("hold") && needsConfirm("pin") && needsConfirm("tap")).toBe(true);
    expect(needsConfirm("none") || needsConfirm(undefined)).toBe(false);
    expect(runAction(el, config, "tap")).toBe("needs-confirm");
    expect(events).toHaveLength(0);
    expect(runAction(el, config, "tap", { confirmed: true })).toBe("fired");
    expect(events).toHaveLength(1);
  });

  it("[SEC-003] a PIN is never part of the event: only the config and the gesture travel", () => {
    const { el, events } = node();
    runAction(el, { confirm: "pin", tap_action: { action: "toggle" } }, "tap", { confirmed: true });
    expect(Object.keys(events[0]!.detail)).toEqual(["config", "action"]);
  });
});
