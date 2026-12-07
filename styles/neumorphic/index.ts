// @req STY-040, CTL-003
// Entry point of the Neumorphic style: the bundle registers this module's default export (hosts/entry.ts).
// Compositions are added one per card in Path C (styles/neumorphic/cards/<card>.ts).
import type { StyleModule } from "../../src/core/style";
import tokens from "./tokens.css?inline";
import parts from "./parts.css?inline";
import entityTileCss from "./cards/entity-tile.css?inline";
import { entityTile } from "./cards/entity-tile";
import lightCss from "./cards/light.css?inline";
import { light } from "./cards/light";
import { registerParts } from "./parts";

registerParts();

const style: StyleModule = {
  id: "neumorphic",
  css: `${tokens}\n${parts}\n${entityTileCss}\n${lightCss}`,
  compositions: {
    "entity-tile": entityTile, // styles/neumorphic/cards/entity-tile.ts
    light, // styles/neumorphic/cards/light.ts
  },
};

export default style;
