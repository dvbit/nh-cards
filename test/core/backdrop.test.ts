import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BackdropLoader, MAX_DECODED_EDGE, resolveBackdrop, sizeFor, sizedUrl } from "../../src/core/backdrop";
import { entity, mockHass } from "../mock-hass";

const slot = { width: 300, height: 200, dpr: 2 };

describe("backdrop resolver", () => {
  it("[ARC-015] resolves image, entity and area sources into the backdrop control", () => {
    const hass = mockHass({
      states: { "camera.garden": entity("camera.garden", "idle", { entity_picture: "/api/camera_proxy/camera.garden?token=t" }), "person.a": entity("person.a", "home") },
      areas: { kitchen: { area_id: "kitchen", picture: "/api/image/serve/abc/original" }, hall: { area_id: "hall", picture: null } },
    });
    expect(resolveBackdrop({ image: "/local/a.jpg" }, hass, slot)).toMatchObject({ kind: "backdrop", source: "image", src: "/local/a.jpg", status: "loading", refresh: 0, focus: { x: 50, y: 50 } });
    expect(resolveBackdrop({ entity: "camera.garden", refresh: 60, focus: { x: 50, y: 35 } }, hass, slot)).toMatchObject({ source: "entity", src: "/api/camera_proxy/camera.garden?token=t", refresh: 60, focus: { x: 50, y: 35 } });
    expect(resolveBackdrop({ area: "kitchen" }, hass, slot)).toMatchObject({ source: "area", src: "/api/image/serve/abc/1024x1024" });
    expect(resolveBackdrop({ area: "kitchen" }, hass, slot, { loaded: true })?.status).toBe("ready");
  });

  it("[ARC-015, STY-023] no picture means status missing and no src; no background means no control", () => {
    const hass = mockHass({ states: { "person.a": entity("person.a", "home") }, areas: { hall: { area_id: "hall", picture: null } } });
    expect(resolveBackdrop({ entity: "person.a" }, hass, slot)).toMatchObject({ status: "missing" });
    expect(resolveBackdrop({ entity: "person.a" }, hass, slot)?.src).toBeUndefined();
    expect(resolveBackdrop({ entity: "camera.unknown" }, hass, slot)?.status).toBe("missing");
    expect(resolveBackdrop({ area: "hall" }, hass, slot)?.status).toBe("missing");
    expect(resolveBackdrop(false, hass, slot)).toBeUndefined();
    expect(resolveBackdrop(undefined, hass, slot)).toBeUndefined();
  });

  it("[ARC-015] refresh only applies to entity sources", () => {
    const hass = mockHass();
    expect(resolveBackdrop({ image: "/a.jpg" }, hass, slot)?.refresh).toBe(0);
  });

  it("[PERF-013] requests no more than the slot needs at the device pixel ratio, never above the ceiling", () => {
    expect(sizeFor({ width: 300, height: 200, dpr: 2 })).toEqual({ width: 600, height: 400 });
    const big = sizeFor({ width: 4000, height: 2000, dpr: 2 });
    expect(Math.max(big.width, big.height)).toBe(MAX_DECODED_EDGE);
    expect(big.width / big.height).toBeCloseTo(2);
    expect(sizedUrl("/api/image/serve/abc/original", { width: 300, height: 200 })).toBe("/api/image/serve/abc/512x512");
    expect(sizedUrl("/local/a.jpg", { width: 300, height: 200 })).toBe("/local/a.jpg");
  });
});

describe("backdrop loader", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const make = (refresh: number, load = vi.fn(async () => {})) => {
    const frames: string[] = [];
    const missing = vi.fn();
    const loader = new BackdropLoader({ refresh, url: (n) => `/snap?n=${n}`, load, onFrame: (u) => frames.push(u), onMissing: missing });
    return { loader, load, frames, missing };
  };

  it("[PERF-017, PERF-014] requests nothing before it is visible and nothing while hidden", async () => {
    const { loader, load } = make(10);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(load).not.toHaveBeenCalled();
    loader.setVisible(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(load).toHaveBeenCalledTimes(1);
    loader.setVisible(false); // the view is no longer active
    await vi.advanceTimersByTimeAsync(60_000);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("[PERF-017, PERF-016] reloads only at the configured interval while visible", async () => {
    const { loader, load, frames } = make(10);
    loader.setVisible(true);
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(9_999);
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(load).toHaveBeenCalledTimes(2);
    expect(frames).toEqual(["/snap?n=0", "/snap?n=1"]);
    loader.dispose();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("[PERF-017] refresh 0 loads once and sets no timer", async () => {
    const { loader, load } = make(0);
    loader.setVisible(true);
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(3_600_000);
    expect(load).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("[PERF-016] one request at a time, and the next interval starts after the frame is decoded", async () => {
    let release: () => void = () => {};
    const slow = vi.fn(() => new Promise<void>((r) => (release = r)));
    const { loader, frames } = make(10, slow);
    loader.setVisible(true);
    await vi.advanceTimersByTimeAsync(30_000); // the first request is still decoding
    expect(slow).toHaveBeenCalledTimes(1);
    expect(frames).toEqual([]);
    release();
    await vi.advanceTimersByTimeAsync(0);
    expect(frames).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(slow).toHaveBeenCalledTimes(2);
  });

  it("[PERF-016, STY-023] a failed load reports missing and keeps no timer storm; a state change reloads without a timer", async () => {
    const fail = vi.fn(async () => { throw new Error("404"); });
    const { loader, missing } = make(0, fail);
    loader.setVisible(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(missing).toHaveBeenCalledTimes(1);
    loader.pictureChanged();
    await vi.advanceTimersByTimeAsync(0);
    expect(fail).toHaveBeenCalledTimes(2);
    expect(vi.getTimerCount()).toBe(0);
  });
});
