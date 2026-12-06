// @req ARC-009, ARC-016
// Config schemas used by setConfig and by the editor. Small and dependency-free: a schema is a list of fields.
import type { CommonConfig } from "./types";

export type FieldKind = "string" | "entity" | "entities" | "select" | "boolean" | "number" | "action" | "background";

export interface Field {
  name: string;
  kind: FieldKind;
  required?: boolean;
  options?: readonly string[];
}

export type Schema = readonly Field[];

export type Validation<T> = { ok: true; config: T } | { ok: false; message: string };

/** Fields every card accepts (ARC-009). */
export const commonSchema: Schema = [
  { name: "entity", kind: "entity" },
  { name: "entities", kind: "entities" },
  { name: "name", kind: "string" },
  { name: "icon", kind: "string" },
  { name: "size", kind: "select", options: ["s", "m", "l"] },
  { name: "material", kind: "string" },
  { name: "frame", kind: "select", options: ["default", "none"] },
  { name: "background", kind: "background" },
  { name: "tap_action", kind: "action" },
  { name: "hold_action", kind: "action" },
  { name: "double_tap_action", kind: "action" },
  { name: "confirm", kind: "select", options: ["none", "tap", "hold", "pin"] },
];

export const REFRESH_MIN_SECONDS = 10; // starting value, revisited with the tablet measurements (PERF-019)

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Validates a `background` value (ARC-016). Returns the error message, or undefined when valid. */
export function backgroundError(bg: unknown): string | undefined {
  if (bg === undefined || bg === false) return undefined;
  if (!isObject(bg)) return "background: expected an object or false";
  const sources = ["image", "entity", "area"].filter((k) => bg[k] !== undefined);
  if (sources.length !== 1) return "background: exactly one of image, entity or area is required";
  for (const k of sources) if (typeof bg[k] !== "string" || bg[k] === "") return `background.${k}: expected a non-empty string`;
  if (bg.focus !== undefined) {
    const f = bg.focus;
    const ok = isObject(f) && [f.x, f.y].every((n) => typeof n === "number" && n >= 0 && n <= 100);
    if (!ok) return "background.focus: x and y must be numbers from 0 to 100";
  }
  if (bg.refresh !== undefined) {
    if (bg.entity === undefined) return "background.refresh: only allowed with entity";
    const r = bg.refresh;
    if (typeof r !== "number" || !(r === 0 || r >= REFRESH_MIN_SECONDS)) return `background.refresh: must be 0 or at least ${REFRESH_MIN_SECONDS} seconds`;
  }
  const extra = Object.keys(bg).filter((k) => !["image", "entity", "area", "focus", "refresh"].includes(k));
  if (extra.length) return `background: unknown field ${extra[0]}`;
  return undefined;
}

function fieldError(f: Field, v: unknown): string | undefined {
  if (v === undefined) return f.required ? `${f.name}: required` : undefined;
  switch (f.kind) {
    case "string":
    case "entity":
      return typeof v === "string" ? undefined : `${f.name}: expected a string`;
    case "entities":
      return Array.isArray(v) && v.every((x) => typeof x === "string") ? undefined : `${f.name}: expected a list of entity ids`;
    case "select":
      return typeof v === "string" && (f.options ?? []).includes(v) ? undefined : `${f.name}: expected one of ${(f.options ?? []).join(", ")}`;
    case "boolean":
      return typeof v === "boolean" ? undefined : `${f.name}: expected true or false`;
    case "number":
      return typeof v === "number" ? undefined : `${f.name}: expected a number`;
    case "action":
      return isObject(v) && typeof v.action === "string" ? undefined : `${f.name}: expected an object with an action`;
    case "background":
      return backgroundError(v);
  }
}

/** Validates a card's config against the common schema plus the card's own fields. */
export function validate<T extends CommonConfig>(config: unknown, own: Schema = []): Validation<T> {
  if (!isObject(config)) return { ok: false, message: "config: expected an object" };
  const fields = [...commonSchema, ...own];
  for (const f of fields) {
    const msg = fieldError(f, config[f.name]);
    if (msg) return { ok: false, message: msg };
  }
  const known = new Set(["type", ...fields.map((f) => f.name)]);
  const unknown = Object.keys(config).find((k) => !known.has(k));
  if (unknown) return { ok: false, message: `${unknown}: unknown field` };
  return { ok: true, config: config as T };
}

/** Schema in the shape of Home Assistant's `ha-form`, used by the generated editor. */
export function toFormSchema(own: Schema = []): Record<string, unknown>[] {
  return [...commonSchema, ...own]
    .filter((f) => f.kind !== "background" && f.kind !== "action")
    .map((f) => {
      const base = { name: f.name, required: !!f.required };
      switch (f.kind) {
        case "entity":
          return { ...base, selector: { entity: {} } };
        case "entities":
          return { ...base, selector: { entity: { multiple: true } } };
        case "select":
          return { ...base, selector: { select: { options: [...(f.options ?? [])], mode: "dropdown" } } };
        case "boolean":
          return { ...base, selector: { boolean: {} } };
        case "number":
          return { ...base, selector: { number: { mode: "box" } } };
        default:
          return { ...base, selector: { text: {} } };
      }
    });
}
