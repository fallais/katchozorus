import type { Language } from "@/domain/shared/language";

/** Player preferences, kept apart from save files so they apply before any game is loaded. */
export interface Settings {
  readonly language: Language;
  /** A step from 0 (off) to `VOLUME_STEPS`. */
  readonly musicVolume: number;
  /** Sound effects, in the same steps as the music. */
  readonly effectsVolume: number;
}
