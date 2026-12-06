// @req STY-040
// Entry point of a style: the bundle registers this module's default export (hosts/entry.ts).
// Copy it to styles/<style>/index.ts, set `id` to the folder name and add one composition per card of the style.
import type { StyleModule } from "../../src/core/style";
import tokens from "./tokens.css?inline";
import parts from "./parts.css?inline";

const style: StyleModule = {
  id: "_template",
  css: `${tokens}\n${parts}`,
  compositions: {
    // "fan": fan,   // styles/<style>/cards/fan.ts
  },
};

export default style;
