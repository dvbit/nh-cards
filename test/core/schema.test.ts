import { describe, expect, it } from "vitest";
import { backgroundError, toFormSchema, validate } from "../../src/core/schema";

describe("schema", () => {
  it("[ARC-009] accepts the common configuration and rejects unknown fields", () => {
    expect(validate({ type: "custom:nh-x", entity: "light.a", name: "A", size: "m", frame: "none", material: "m", confirm: "hold", tap_action: { action: "toggle" } }).ok).toBe(true);
    expect(validate({ entity: "light.a", colour: "red" })).toEqual({ ok: false, message: "colour: unknown field" });
    expect(validate({ size: "xl" }).ok).toBe(false);
    expect(validate("nope").ok).toBe(false);
  });

  it("[ARC-009] validates the card's own fields next to the common ones", () => {
    expect(validate({ label: "x" }, [{ name: "label", kind: "string" }]).ok).toBe(true);
    expect(validate({ label: 3 }, [{ name: "label", kind: "string" }]).ok).toBe(false);
    expect(validate({}, [{ name: "label", kind: "string", required: true }])).toEqual({ ok: false, message: "label: required" });
  });

  it("[ARC-009] generates the editor form schema from the same fields", () => {
    const names = toFormSchema([{ name: "label", kind: "string" }]).map((f) => f.name);
    expect(names).toContain("entity");
    expect(names).toContain("label");
    expect(names).not.toContain("background");
  });

  it("[ARC-016] accepts exactly one of image, entity or area, and false", () => {
    expect(backgroundError({ image: "/local/a.jpg" })).toBeUndefined();
    expect(backgroundError({ entity: "camera.garden", refresh: 60, focus: { x: 50, y: 35 } })).toBeUndefined();
    expect(backgroundError({ area: "kitchen" })).toBeUndefined();
    expect(backgroundError(false)).toBeUndefined();
    expect(backgroundError({})).toMatch(/exactly one/);
    expect(backgroundError({ image: "a", area: "b" })).toMatch(/exactly one/);
  });

  it("[ARC-016] limits focus to 0–100 and refresh to 0 or at least 10 s, only with entity", () => {
    expect(backgroundError({ image: "a", focus: { x: 101, y: 0 } })).toMatch(/focus/);
    expect(backgroundError({ entity: "camera.a", refresh: 5 })).toMatch(/refresh/);
    expect(backgroundError({ entity: "camera.a", refresh: 0 })).toBeUndefined();
    expect(backgroundError({ entity: "camera.a", refresh: 10 })).toBeUndefined();
    expect(backgroundError({ image: "a", refresh: 60 })).toMatch(/only allowed with entity/);
    expect(backgroundError({ image: "a", blur: 3 })).toMatch(/unknown field/);
  });
});
