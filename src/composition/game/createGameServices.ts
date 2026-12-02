import { tiledMapDecoder } from "@/infrastructure/maps/tiledMapDecoder";
import type { GameServices } from "@/presentation/game/GameServices";

export function createGameServices(): GameServices {
  return { worldMaps: tiledMapDecoder };
}
