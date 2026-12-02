import type { GameSession } from "@/application/game/GameSession";
import type { WorldMapDecoder } from "@/application/ports/WorldMapDecoder";

/** Everything the game needs from outside the presentation layer, injected by the composition root. */
export interface GameServices {
  readonly worldMaps: WorldMapDecoder;
  startNewGame(starterSpeciesId: string): GameSession;
}
