// @req HST-003, HST-004, ARC-013, ARC-018
// The single bundle: registers the styles found in styles/, one element nh-<card> per card (with the Lovelace adapter), the editor and the panel.
import { cards } from "../src/cards";
import { createCardElement } from "../src/core/card-element";
import { define } from "../src/core/define";
import { registerStyle, type StyleModule } from "../src/core/style";
import { BaseCard, announceCard } from "./lovelace/base-card";
import { NhEditor } from "./lovelace/editor";
import { NhPanel } from "./panel/nh-panel";

// styles/<style>/index.ts, default export a StyleModule; folders starting with "_" are templates (STY-038)
const modules = import.meta.glob<{ default: StyleModule }>("../styles/[!_]*/index.ts", { eager: true });
for (const m of Object.values(modules)) registerStyle(m.default);

for (const def of cards) {
  createCardElement(def, BaseCard);
  announceCard(def.name, def.name);
}

define("nh-editor", NhEditor);
define("nh-panel", NhPanel);
