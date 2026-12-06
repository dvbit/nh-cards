// @req STY-040, CTL-003
// Entry point of the Neumorphic style: the bundle registers this module's default export (hosts/entry.ts).
// Compositions are added one per card in Path C (styles/neumorphic/cards/<card>.ts).
import type { StyleModule } from "../../src/core/style";
import tokens from "./tokens.css?inline";
import parts from "./parts.css?inline";
import { registerParts } from "./parts";

registerParts();

const style: StyleModule = {
  id: "neumorphic",
  css: `${tokens}\n${parts}`,
  compositions: {
    // "fan": fan,   // styles/neumorphic/cards/fan.ts
  },
};

export default style;
