import type { GameSession } from "@/application/game/GameSession";
import type { AccountGateway } from "@/application/ports/AccountGateway";
import type { Instrument } from "@/application/ports/Instrument";
import type { MusicPlayer } from "@/application/ports/MusicPlayer";
import type { SaveLoadError } from "@/application/ports/SaveRepository";
import type { SoundEffects } from "@/application/ports/SoundEffects";
import type { SettingsError } from "@/application/ports/SettingsRepository";
import type { WorldMapDecoder } from "@/application/ports/WorldMapDecoder";
import type { Settings } from "@/application/settings/Settings";
import type { Result } from "@/domain/shared/result";

/** Everything the game needs from outside the presentation layer, injected by the composition root. */
export interface GameServices {
  readonly worldMaps: WorldMapDecoder;
  /** Where the game's files are served from, ending with a slash. */
  readonly assetsBaseUrl: string;
  /** The release, as numbered in the package manifest. */
  readonly version: string;
  /** The optional online account that backs saves up; `null` in builds without accounts. */
  readonly account: AccountGateway | null;
  readonly music: MusicPlayer;
  readonly sounds: SoundEffects;
  /** The voice of the instruments the player carries. */
  readonly instrument: Instrument;
  /** True once if the page was opened from a sign-in link that no longer works. */
  takeSignInFailure(): boolean;
  /** Never fails: falls back to defaults when nothing usable is stored. */
  loadSettings(): Promise<Settings>;
  saveSettings(settings: Settings): Promise<Result<void, SettingsError>>;
  loadSavedGame(): Promise<Result<GameSession | null, SaveLoadError>>;
  startNewGame(starterSpeciesId: string): GameSession;
}
