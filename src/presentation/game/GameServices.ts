import type { GameSession } from "@/application/game/GameSession";
import type { SaveLoadError } from "@/application/ports/SaveRepository";
import type { SettingsError } from "@/application/ports/SettingsRepository";
import type { WorldMapDecoder } from "@/application/ports/WorldMapDecoder";
import type { Settings } from "@/application/settings/Settings";
import type { Result } from "@/domain/shared/result";

/** Everything the game needs from outside the presentation layer, injected by the composition root. */
export interface GameServices {
  readonly worldMaps: WorldMapDecoder;
  /** Never fails: falls back to defaults when nothing usable is stored. */
  loadSettings(): Promise<Settings>;
  saveSettings(settings: Settings): Promise<Result<void, SettingsError>>;
  loadSavedGame(): Promise<Result<GameSession | null, SaveLoadError>>;
  startNewGame(starterSpeciesId: string): GameSession;
}
