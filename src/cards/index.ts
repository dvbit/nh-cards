// @req ARC-018, ARC-008
// Every card definition, by name. The hosts register one element nh-<name> for each.
import type { CardDefinition } from "../core/card-element";
import { devTestCard } from "./dev-test/logic";
import { entityTileCard } from "./entity-tile/logic";
import { lightCard } from "./light/logic";

export const cards: readonly CardDefinition[] = [devTestCard as unknown as CardDefinition, entityTileCard as unknown as CardDefinition, lightCard as unknown as CardDefinition];

export const cardByName = (name: string): CardDefinition | undefined => cards.find((c) => c.name === name);
