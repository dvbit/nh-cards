import { describe, expect, it } from "vitest";
import { Subscriptions } from "../../src/core/hass-subscriptions";
import { mockHass } from "../mock-hass";

describe("subscriptions", () => {
  it("[PERF-001] subscribes over the WebSocket and unsubscribes everything on release", async () => {
    const hass = mockHass();
    const subs = new Subscriptions();
    await subs.add(hass, { type: "logbook/event_stream" }, () => {});
    await subs.add(hass, { type: "history/stream" }, () => {});
    expect(subs.active).toBe(2);
    await subs.release();
    expect(subs.active).toBe(0);
    expect(hass.subscriptions.every((s) => s.unsubscribed)).toBe(true);
  });

  it("[PERF-001] a subscription that resolves after the release is unsubscribed at once", async () => {
    const hass = mockHass();
    const subs = new Subscriptions();
    const pending = subs.add(hass, { type: "history/stream" }, () => {});
    await subs.release();
    await pending;
    expect(hass.subscriptions[0]!.unsubscribed).toBe(true);
    expect(subs.active).toBe(0);
  });
});
