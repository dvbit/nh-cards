import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DOUBLE_MS, HOLD_MS, gestureHandlers } from "../../src/core/gestures";
import type { CommonConfig } from "../../src/core/types";

function setup(config: CommonConfig = {}) {
  const act = vi.fn(() => "fired" as const);
  const tap = vi.fn();
  const h = gestureHandlers({ config, act }, tap);
  const tile = document.createElement("article");
  const btn = document.createElement("button");
  tile.append(btn);
  document.body.append(tile);
  const fire = (type: string, on: Element = tile) => on.dispatchEvent(new MouseEvent(type, { bubbles: true, composed: true }));
  const bind = () => {
    tile.addEventListener("pointerdown", h.onPointerDown as EventListener);
    tile.addEventListener("pointerup", h.onPointerUp as EventListener);
    tile.addEventListener("pointercancel", h.onPointerCancel as EventListener);
    tile.addEventListener("click", h.onClick as EventListener);
  };
  bind();
  return { act, tap, tile, btn, fire };
}

describe("tile gestures", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ""; });

  it("[CRD-ENTITYTILE-008] a tap on the body runs the tap handler at once when there is no double tap", () => {
    const { tap, fire } = setup();
    fire("click");
    expect(tap).toHaveBeenCalledTimes(1);
  });

  it("[CRD-ENTITYTILE-008] a gesture that starts on a control belongs to the control", () => {
    const { tap, act, fire, btn } = setup({ hold_action: { action: "more-info" } });
    fire("pointerdown", btn);
    vi.advanceTimersByTime(HOLD_MS + 10);
    fire("click", btn);
    expect(tap).not.toHaveBeenCalled();
    expect(act).not.toHaveBeenCalled();
  });

  it("[CRD-ENTITYTILE-008] a hold fires hold_action after HOLD_MS, and the click that ends it is not a tap", () => {
    const { tap, act, fire } = setup({ hold_action: { action: "more-info" } });
    fire("pointerdown");
    vi.advanceTimersByTime(HOLD_MS - 1);
    expect(act).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(act).toHaveBeenCalledWith("hold");
    fire("pointerup"); fire("click");
    expect(tap).not.toHaveBeenCalled();
  });

  it("[CRD-ENTITYTILE-008] released early, nothing is held and the tap goes through", () => {
    const { tap, act, fire } = setup({ hold_action: { action: "more-info" } });
    fire("pointerdown");
    vi.advanceTimersByTime(HOLD_MS - 100);
    fire("pointerup"); fire("click");
    vi.advanceTimersByTime(HOLD_MS);
    expect(act).not.toHaveBeenCalled();
    expect(tap).toHaveBeenCalledTimes(1);
  });

  it("[CRD-ENTITYTILE-008] with no hold action, pressing starts no timer", () => {
    const { fire } = setup({ hold_action: { action: "none" } });
    fire("pointerdown");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("[CRD-ENTITYTILE-008] with a double-tap action, one click waits and then taps; two clicks fire the double tap only", () => {
    const one = setup({ double_tap_action: { action: "more-info" } });
    one.fire("click");
    expect(one.tap).not.toHaveBeenCalled();
    vi.advanceTimersByTime(DOUBLE_MS);
    expect(one.tap).toHaveBeenCalledTimes(1);

    const two = setup({ double_tap_action: { action: "more-info" } });
    two.fire("click"); two.fire("click");
    vi.advanceTimersByTime(DOUBLE_MS * 2);
    expect(two.act).toHaveBeenCalledWith("double_tap");
    expect(two.tap).not.toHaveBeenCalled();
  });

  it("[PERF-002] no gesture leaves a timer running", () => {
    const { fire } = setup({ hold_action: { action: "more-info" }, double_tap_action: { action: "more-info" } });
    fire("pointerdown"); fire("pointercancel"); fire("click");
    vi.advanceTimersByTime(HOLD_MS + DOUBLE_MS);
    expect(vi.getTimerCount()).toBe(0);
  });
});
