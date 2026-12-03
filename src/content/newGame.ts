import type { PlayerLocation } from "@/domain/world/location";
import type { ItemId } from "./items";

/** By the bed in the player's cave next to Fernhollow; also where the team is tended to after a loss. */
const HOME: PlayerLocation = { mapId: "fernhollow-cave", x: 3, y: 5, facing: "up" };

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
