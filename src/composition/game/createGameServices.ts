import { GameSession, type GameSessionDependencies } from "@/application/game/GameSession";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import { tiledMapDecoder } from "@/infrastructure/maps/tiledMapDecoder";
import { createRuntimeRng, cryptoIdGenerator, systemClock } from "@/infrastructure/runtime/runtime";
import { createLocalSaveRepository } from "@/infrastructure/save/localSaveRepository";
import type { GameServices } from "@/presentation/game/GameServices";

export function createGameServices(): GameServices {
  const dependencies: GameSessionDependencies = {
    catalog,
    rng: createRuntimeRng(),
    ids: cryptoIdGenerator,
    clock: systemClock,
    saves: createLocalSaveRepository(() => window.localStorage),
    rules: NEW_GAME,
  };
  return {
    worldMaps: tiledMapDecoder,
    loadSavedGame: () => GameSession.load(dependencies),
    startNewGame: (starterSpeciesId) =>
      GameSession.startNew(dependencies, { playerName: NEW_GAME.playerName, starterSpeciesId }),
  };
}
