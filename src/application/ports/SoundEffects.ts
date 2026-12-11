/** Short sounds for the game's events. Failures are reported by the adapter, never thrown. */
export interface SoundEffects {
  /** Plays at once if the sounds are ready and audio is allowed; otherwise the sound is skipped. */
  play(effectId: string): void;
  /** From 0 (silent) to 1 (full). */
  setVolume(volume: number): void;
}
