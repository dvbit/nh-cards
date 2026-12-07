import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs helper without types
import { registeredCards } from "../../scripts/registered-cards.mjs";

describe("registered cards (catalog check)", () => {
  it("[STY-019] a card counts once src/cards/index.ts imports its logic; logic that is only written does not", () => {
    const index = `import { devTestCard } from "./dev-test/logic";\nimport { fanCard } from './fan/logic';\n// import { lightCard } from "./light/logic"; is not an import statement anyone wrote here\nexport const cards = [];`;
    expect(registeredCards(index)).toEqual(["dev-test", "fan", "light"]);
  });

  it("[STY-019] an index without card imports registers nothing", () => {
    expect(registeredCards("export const cards = [];")).toEqual([]);
  });
});
