import { GameSession, type GameSessionDependencies } from "@/application/game/GameSession";
import { loadSettings } from "@/application/settings/loadSettings";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import {
  createBetterAuthAccountGateway,
  takeSignInFailure,
} from "@/infrastructure/auth/betterAuthAccountGateway";
import { tiledMapDecoder } from "@/infrastructure/maps/tiledMapDecoder";
import { createRuntimeRng, cryptoIdGenerator, systemClock } from "@/infrastructure/runtime/runtime";
import { createGameSaves } from "@/application/save/gameSaves";
import { createHttpCloudSaveRepository } from "@/infrastructure/save/httpCloudSaveRepository";
import { createLocalSaveRepository } from "@/infrastructure/save/localSaveRepository";
import { createLocalSettingsRepository } from "@/infrastructure/settings/localSettingsRepository";
import { preferredLanguage } from "@/infrastructure/settings/preferredLanguage";
import { FORMER_KEYS, withRenamedKeys } from "@/infrastructure/storage/renamedKeys";
import type { GameServices } from "@/presentation/game/GameServices";

export function createGameServices(): GameServices {
  const storage = withRenamedKeys(() => window.localStorage, FORMER_KEYS);
  const settings = createLocalSettingsRepository(storage);
  const dependencies: GameSessionDependencies = {
    catalog,
    rng: createRuntimeRng(),
    ids: cryptoIdGenerator,
    clock: systemClock,
    saves: createGameSaves(
      createLocalSaveRepository(storage),
      createHttpCloudSaveRepository((input, init) => fetch(input, init)),
    ),
    rules: NEW_GAME,
  };
  let signInFailed = takeSignInFailure(window.location, window.history);
  return {
    worldMaps: tiledMapDecoder,
    account: createBetterAuthAccountGateway(),
    takeSignInFailure: () => {
      const failed = signInFailed;
      signInFailed = false;
      return failed;
    },
    loadSettings: () =>
      loadSettings(settings, { language: preferredLanguage(navigator.languages) }),
    saveSettings: (value) => settings.save(value),
    loadSavedGame: () => GameSession.load(dependencies),
    startNewGame: (starterSpeciesId) =>
      GameSession.startNew(dependencies, { playerName: NEW_GAME.playerName, starterSpeciesId }),
  };
}
