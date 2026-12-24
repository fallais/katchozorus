/** A voice for tunes played note by note. Failures are reported by the adapter, never thrown. */
export interface Instrument {
  /**
   * Sounds a note at once, cutting short the one before, if audio is allowed; otherwise the note is
   * skipped. `pitch` is a MIDI note number.
   */
  sound(pitch: number, seconds: number): void;
  /** Holds a quiet note under the tune until told another pitch, or `null` to let it fade. */
  drone(pitch: number | null): void;
  /** From 0 (silent) to 1 (full). */
  setVolume(volume: number): void;
}
