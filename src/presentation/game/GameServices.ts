import type { GameSession } from "@/application/game/GameSession";
import type { SaveLoadError } from "@/application/ports/SaveRepository";
import type { WorldMapDecoder } from "@/application/ports/WorldMapDecoder";
import type { Result } from "@/domain/shared/result";

/** Everything the game needs from outside the presentation layer, injected by the composition root. */
export interface GameServices {
  readonly worldMaps: WorldMapDecoder;
  loadSavedGame(): Promise<Result<GameSession | null, SaveLoadError>>;
  startNewGame(starterSpeciesId: string): GameSession;
}
