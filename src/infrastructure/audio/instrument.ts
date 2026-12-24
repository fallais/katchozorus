import type { Instrument } from "@/application/ports/Instrument";

/** Where notes are made; one voice, so a new note takes over from the one before. */
export interface ToneOutput {
  sound(frequency: number, seconds: number): void;
  /** Holds a quiet note under the others until told another, or `null`. */
  drone(frequency: number | null): void;
  setVolume(volume: number): void;
}

export interface InstrumentDependencies {
  /** Settles once the platform lets audio play, typically after the player's first input. */
  readonly output: Promise<ToneOutput>;
  report(error: unknown): void;
}

const CONCERT_A = { pitch: 69, frequency: 440 } as const;
const SEMITONES_PER_OCTAVE = 12;

/** The frequency of a MIDI note number, in equal temperament. */
export const frequencyOf = (pitch: number): number =>
  CONCERT_A.frequency * 2 ** ((pitch - CONCERT_A.pitch) / SEMITONES_PER_OCTAVE);

/** Notes are synthesized, so there is nothing to load: only audio being allowed is waited for. */
export function createInstrument(dependencies: InstrumentDependencies): Instrument {
  let volume = 1;
  let ready: ToneOutput | null = null;

  dependencies.output.then((output) => {
    output.setVolume(volume);
    ready = output;
  }, dependencies.report);

  return {
    sound(pitch, seconds) {
      if (ready === null || volume === 0 || seconds <= 0) return;
      ready.sound(frequencyOf(pitch), seconds);
    },
    drone(pitch) {
      if (ready === null) return;
      ready.drone(pitch === null || volume === 0 ? null : frequencyOf(pitch));
    },
    setVolume(value) {
      volume = value;
      ready?.setVolume(value);
    },
  };
}
