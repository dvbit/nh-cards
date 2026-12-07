// @req STY-019
// Which cards are registered: the ones src/cards/index.ts imports (`./<card>/logic`). A card whose logic is written but not
// registered yet (step C.4) does not need its compositions yet; registering it (step C.5) is what asks for them.
export function registeredCards(indexSource) {
  return [...indexSource.matchAll(/from\s+["']\.\/([a-z0-9-]+)\/logic["']/g)].map((m) => m[1]);
}
