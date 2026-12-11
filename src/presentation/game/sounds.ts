import type { SoundEffectId } from "@/content/soundEffects";

/** What scenes need from the sound effects: only the game's own sounds can be asked for. */
export interface SoundPlayer {
  play(effect: SoundEffectId): void;
}
