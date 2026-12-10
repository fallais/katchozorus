/** Background music. Failures to load or play are reported by the adapter, never thrown: the game goes on silently. */
export interface MusicPlayer {
  /** Crossfades to the track, or fades to silence for `null`. Asking for the playing track keeps it going. */
  play(trackId: string | null): void;
  /** From 0 (silent) to 1 (full). */
  setVolume(volume: number): void;
}
