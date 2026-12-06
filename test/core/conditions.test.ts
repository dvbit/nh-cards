import { describe, expect, it } from "vitest";
import { evaluate, visible, type Condition } from "../../src/core/conditions";
import { entity, mockHass } from "../mock-hass";

const hass = mockHass({
  states: { "binary_sensor.door": entity("binary_sensor.door", "on"), "sensor.t": entity("sensor.t", "21.5"), "input_number.limit": entity("input_number.limit", "20") },
  user: { id: "admin-id" },
});
const at = (h: number, m = 0) => new Date(2026, 11, 1, h, m); // 2026-12-01 is a Tuesday
const ctx = { hass, now: at(12), matchMedia: (q: string) => q === "(min-width: 800px)" };

describe("conditions", () => {
  it("[LAY-006] state: state and state_not, a missing entity is false", () => {
    expect(evaluate({ condition: "state", entity: "binary_sensor.door", state: "on" }, ctx)).toBe(true);
    expect(evaluate({ condition: "state", entity: "binary_sensor.door", state: ["off", "on"] }, ctx)).toBe(true);
    expect(evaluate({ condition: "state", entity: "binary_sensor.door", state_not: "on" }, ctx)).toBe(false);
    expect(evaluate({ condition: "state", entity: "binary_sensor.nope", state: "on" }, ctx)).toBe(false);
  });

  it("[LAY-006] numeric_state: above and below, numbers or entity ids", () => {
    expect(evaluate({ condition: "numeric_state", entity: "sensor.t", above: 20, below: 22 }, ctx)).toBe(true);
    expect(evaluate({ condition: "numeric_state", entity: "sensor.t", above: "input_number.limit" }, ctx)).toBe(true);
    expect(evaluate({ condition: "numeric_state", entity: "sensor.t", below: 21 }, ctx)).toBe(false);
    expect(evaluate({ condition: "numeric_state", entity: "binary_sensor.door", above: 0 }, ctx)).toBe(false);
  });

  it("[LAY-006] user and screen", () => {
    expect(evaluate({ condition: "user", users: ["admin-id"] }, ctx)).toBe(true);
    expect(evaluate({ condition: "user", users: ["other"] }, ctx)).toBe(false);
    expect(evaluate({ condition: "screen", media_query: "(min-width: 800px)" }, ctx)).toBe(true);
    expect(evaluate({ condition: "screen", media_query: "(max-width: 400px)" }, ctx)).toBe(false);
  });

  it("[LAY-006] time: after, before, across midnight, and weekday", () => {
    const c = (h: number, m: number, cond: Condition) => evaluate(cond, { ...ctx, now: at(h, m) });
    expect(c(12, 0, { condition: "time", after: "08:00", before: "18:00" })).toBe(true);
    expect(c(19, 0, { condition: "time", after: "08:00", before: "18:00" })).toBe(false);
    expect(c(23, 30, { condition: "time", after: "22:00", before: "06:00" })).toBe(true);
    expect(c(3, 0, { condition: "time", after: "22:00", before: "06:00" })).toBe(true);
    expect(c(12, 0, { condition: "time", after: "22:00", before: "06:00" })).toBe(false);
    expect(c(12, 0, { condition: "time", weekday: ["tue"] })).toBe(true);
    expect(c(12, 0, { condition: "time", weekday: ["sat", "sun"] })).toBe(false);
  });

  it("[LAY-006] and, or, not", () => {
    const yes: Condition = { condition: "state", entity: "binary_sensor.door", state: "on" };
    const no: Condition = { condition: "state", entity: "binary_sensor.door", state: "off" };
    expect(evaluate({ condition: "and", conditions: [yes, yes] }, ctx)).toBe(true);
    expect(evaluate({ condition: "and", conditions: [yes, no] }, ctx)).toBe(false);
    expect(evaluate({ condition: "or", conditions: [no, yes] }, ctx)).toBe(true);
    expect(evaluate({ condition: "not", conditions: [no] }, ctx)).toBe(true);
    expect(evaluate({ condition: "not", conditions: [no, yes] }, ctx)).toBe(false);
  });

  it("[LAY-006] visible: no conditions means visible, a list needs all of them, an unknown type is false", () => {
    expect(visible(undefined, ctx)).toBe(true);
    expect(visible([{ condition: "user", users: ["admin-id"] }, { condition: "state", entity: "binary_sensor.door", state: "off" }], ctx)).toBe(false);
    expect(evaluate({ condition: "weather" } as unknown as Condition, ctx)).toBe(false);
  });
});
