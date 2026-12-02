import type { PlayerLocation } from "@/domain/world/location";
import type { ItemId } from "./items";

/** Outside the player's hut in Fernhollow camp; also where the team is tended to after a loss. */
const HOME: PlayerLocation = { mapId: "verdant-hollow", x: 28, y: 31, facing: "down" };

export const NEW_GAME = {
  playerName: "Ari",
  starterLevel: 5,
  startingInventory: { "amber-lure": 5, "fern-salve": 3, "cycad-nut": 2 } satisfies Partial<
    Record<ItemId, number>
  >,
  startingMoney: 500,
  startLocation: HOME,
  home: HOME,
} as const;
