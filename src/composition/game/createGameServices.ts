import { GameSession, type GameSessionDependencies } from "@/application/game/GameSession";
import { createGameSaves } from "@/application/save/gameSaves";
import { loadSettings } from "@/application/settings/loadSettings";
import { DEFAULT_MUSIC_VOLUME } from "@/application/settings/volume";
import { catalog } from "@/content/catalog";
import { NEW_GAME } from "@/content/newGame";
import {
  createBetterAuthAccountGateway,
  takeSignInFailure,
} from "@/infrastructure/auth/betterAuthAccountGateway";
import { createHttpMusicSource } from "@/infrastructure/audio/httpMusicSource";
import { createMusicPlayer } from "@/infrastructure/audio/musicPlayer";
import { webAudioDecoder, webAudioOutput } from "@/infrastructure/audio/webAudioOutput";
import { readClientEnv } from "@/infrastructure/config/clientEnv";
import { tiledMapDecoder } from "@/infrastructure/maps/tiledMapDecoder";
import { createRuntimeRng, cryptoIdGenerator, systemClock } from "@/infrastructure/runtime/runtime";
import { createHttpCloudSaveRepository } from "@/infrastructure/save/httpCloudSaveRepository";
import { createLocalSaveRepository } from "@/infrastructure/save/localSaveRepository";
import { createLocalSettingsRepository } from "@/infrastructure/settings/localSettingsRepository";
import { preferredLanguage } from "@/infrastructure/settings/preferredLanguage";
import { FORMER_KEYS, withRenamedKeys } from "@/infrastructure/storage/renamedKeys";
import type { GameServices } from "@/presentation/game/GameServices";
import packageManifest from "../../../package.json";

export function createGameServices(): GameServices {
  const env = readClientEnv({
    NEXT_PUBLIC_EDITION: process.env.NEXT_PUBLIC_EDITION,
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH,
  });
  const online = env.NEXT_PUBLIC_EDITION === "full";
  const storage = withRenamedKeys(() => window.localStorage, FORMER_KEYS);
  const settings = createLocalSettingsRepository(storage);
  const dependencies: GameSessionDependencies = {
    catalog,
    rng: createRuntimeRng(),
    ids: cryptoIdGenerator,
    clock: systemClock,
    saves: createGameSaves(
      createLocalSaveRepository(storage),
      online ? createHttpCloudSaveRepository((input, init) => fetch(input, init)) : null,
    ),
    rules: NEW_GAME,
  };
  const assetsBaseUrl = `${env.NEXT_PUBLIC_BASE_PATH}/`;
  const music = createMusicPlayer({
    fetchTrack: createHttpMusicSource(assetsBaseUrl, (url) => fetch(url)),
    decode: webAudioDecoder((options) => new OfflineAudioContext(options)),
    output: webAudioOutput(window, () => new AudioContext(), reportError),
    report: (trackId, error) =>
      reportError(new Error(`Music "${trackId}" could not play`, { cause: error })),
  });
  let signInFailed = online && takeSignInFailure(window.location, window.history);
  return {
    worldMaps: tiledMapDecoder,
    assetsBaseUrl,
    version: packageManifest.version,
    account: online ? createBetterAuthAccountGateway() : null,
    music,
    takeSignInFailure: () => {
      const failed = signInFailed;
      signInFailed = false;
      return failed;
    },
    loadSettings: () =>
      loadSettings(settings, {
        language: preferredLanguage(navigator.languages),
        musicVolume: DEFAULT_MUSIC_VOLUME,
      }),
    saveSettings: (value) => settings.save(value),
    loadSavedGame: () => GameSession.load(dependencies),
    startNewGame: (starterSpeciesId) =>
      GameSession.startNew(dependencies, { playerName: NEW_GAME.playerName, starterSpeciesId }),
  };
}
