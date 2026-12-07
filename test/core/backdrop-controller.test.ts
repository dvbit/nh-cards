import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BackdropController, withNonce } from "../../src/core/backdrop-controller";
import { entity, mockHass } from "../mock-hass";

const slot = { width: 300, height: 200, dpr: 1 };
const hass = mockHass({ states: { "camera.garden": entity("camera.garden", "idle", { entity_picture: "/api/camera_proxy/camera.garden?token=t" }) } });
const flush = async () => { for (let i = 0; i < 5; i++) await Promise.resolve(); };

describe("backdrop controller", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const setup = (bg: Parameters<BackdropController["resolve"]>[0] = { image: "/local/a.jpg" }) => {
    const load = vi.fn<(url: string) => Promise<void>>(async () => undefined);
    const changed = vi.fn();
    const c = new BackdropController(changed, load);
    return { c, load, changed, resolve: (b = bg) => c.resolve(b, hass, slot) };
  };

  it("[PERF-014] requests nothing before the card is visible, then loads once", async () => {
    const { c, load, resolve } = setup();
    expect(resolve()).toMatchObject({ status: "loading", src: undefined });
    c.sync();
    await flush();
    expect(load).not.toHaveBeenCalled();
    c.setVisible(true);
    await flush();
    expect(load).toHaveBeenCalledTimes(1);
    expect(load).toHaveBeenCalledWith("/local/a.jpg");
  });

  it("[ARC-015] once the frame is decoded the control is ready and carries its URL; the card renders again", async () => {
    const { c, changed, resolve } = setup();
    resolve(); c.sync(); c.setVisible(true);
    await flush();
    expect(changed).toHaveBeenCalledTimes(1);
    expect(resolve()).toMatchObject({ status: "ready", src: "/local/a.jpg" });
  });

  it("[STY-023] a failed load gives status missing and no src: the card stays complete", async () => {
    const { c, changed, load, resolve } = setup();
    load.mockRejectedValueOnce(new Error("404"));
    resolve(); c.sync(); c.setVisible(true);
    await flush();
    expect(changed).toHaveBeenCalled();
    expect(resolve()).toMatchObject({ status: "missing", src: undefined });
  });

  it("[ARC-015] a source with no picture is missing at once and nothing is requested", async () => {
    const { c, load, resolve } = setup({ entity: "camera.unknown" });
    expect(resolve()).toMatchObject({ status: "missing" });
    c.sync(); c.setVisible(true);
    await flush();
    expect(load).not.toHaveBeenCalled();
  });

  it("[ARC-015] no background: no control and no request", async () => {
    const { c, load } = setup();
    expect(c.resolve(undefined, hass, slot)).toBeUndefined();
    expect(c.resolve(false, hass, slot)).toBeUndefined();
    c.sync(); c.setVisible(true);
    await flush();
    expect(load).not.toHaveBeenCalled();
  });

  it("[PERF-016] a camera snapshot reloads only at the interval, with a cache-busting token, keeping the previous frame until then", async () => {
    const { c, load, resolve } = setup({ entity: "camera.garden", refresh: 30 });
    const first = resolve();
    c.sync(); c.setVisible(true);
    await flush();
    const url = first!.src ?? "";
    expect(url).toBe("");
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(29_000);
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(load).toHaveBeenCalledTimes(2);
    expect(load.mock.calls[1]![0]).toMatch(/[?&]_nh=1$/);
    expect(resolve()).toMatchObject({ status: "ready" });
  });

  it("[PERF-016] a hidden card makes no request and keeps no timer", async () => {
    const { c, load, resolve } = setup({ entity: "camera.garden", refresh: 30 });
    resolve(); c.sync(); c.setVisible(true);
    await flush();
    c.setVisible(false);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(load).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("[PERF-016] disposing the controller ends its timer", async () => {
    const { c, resolve } = setup({ entity: "camera.garden", refresh: 30 });
    resolve(); c.sync(); c.setVisible(true);
    await flush();
    c.dispose();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("[PERF-014] a picture that changes (cover art) loads the new one and keeps showing the old one until it is decoded", async () => {
    const { c, load, resolve } = setup({ image: "/local/a.jpg" });
    resolve(); c.sync(); c.setVisible(true);
    await flush();
    let release!: () => void;
    load.mockImplementationOnce(() => new Promise<undefined>((r) => { release = () => r(undefined); }));
    expect(resolve({ image: "/local/b.jpg" })).toMatchObject({ status: "ready", src: "/local/a.jpg" });
    c.sync();
    await flush();
    expect(load).toHaveBeenLastCalledWith("/local/b.jpg");
    expect(resolve({ image: "/local/b.jpg" })).toMatchObject({ src: "/local/a.jpg" });
    release();
    await flush();
    expect(resolve({ image: "/local/b.jpg" })).toMatchObject({ status: "ready", src: "/local/b.jpg" });
  });

  it("[PERF-016] the first load keeps the plain URL; reloads add a token", () => {
    expect(withNonce("/a.jpg", 0)).toBe("/a.jpg");
    expect(withNonce("/a.jpg?token=t", 2)).toBe("/a.jpg?token=t&_nh=2");
  });
});
