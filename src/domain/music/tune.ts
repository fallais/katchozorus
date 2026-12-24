/**
 * A melody the player performs on an instrument, one key press per note. The keys follow the
 * melody's shape, so playing it is tracing its rise and fall.
 */

export interface TuneNote {
  /** As a MIDI note number: 69 is the A above middle C, and one more is a semitone up. */
  readonly pitch: number;
  /** How long the note is held, in beats. */
  readonly beats: number;
}

/** The named place where something answers the tune. */
export interface TuneHome {
  readonly mapId: string;
  readonly area: string;
}

export interface Tune {
  readonly id: string;
  /** Beats per minute. */
  readonly tempo: number;
  /** Played one after the other; a slip sends the player back to the start of its phrase. */
  readonly phrases: readonly (readonly TuneNote[])[];
  readonly home: TuneHome | null;
  /** A note held quietly under the tune when it is played back, as a MIDI note number. */
  readonly drone: number | null;
}

/** Higher than the note before, lower, or the same; the very first note is held. */
export type TuneKey = "up" | "down" | "hold";

function keyAfter(previous: TuneNote | undefined, note: TuneNote): TuneKey {
  if (previous === undefined || note.pitch === previous.pitch) return "hold";
  return note.pitch > previous.pitch ? "up" : "down";
}

/** The key each note asks for, phrase by phrase; a phrase's first note follows on from the last. */
export function tuneKeys(tune: Tune): readonly (readonly TuneKey[])[] {
  let previous: TuneNote | undefined;
  return tune.phrases.map((phrase) =>
    phrase.map((note) => {
      const key = keyAfter(previous, note);
      previous = note;
      return key;
    }),
  );
}

/** The next note to play: which phrase, and which note in it. */
export interface Performance {
  readonly phrase: number;
  readonly note: number;
}

export const PERFORMANCE_START: Performance = { phrase: 0, note: 0 };

export const isFinished = (tune: Tune, at: Performance): boolean =>
  at.phrase >= tune.phrases.length;

export type KeyOutcome =
  /** The right key: the note sounds. `phraseDone` marks the last note of a phrase. */
  | {
      readonly kind: "note";
      readonly note: TuneNote;
      readonly phraseDone: boolean;
      readonly next: Performance;
    }
  /** The wrong key: the phrase starts over. */
  | { readonly kind: "slip"; readonly next: Performance };

/** Presses a key at a point of the performance. Throws once the tune is finished. */
export function pressKey(tune: Tune, at: Performance, key: TuneKey): KeyOutcome {
  const note = tune.phrases[at.phrase]?.[at.note];
  const expected = tuneKeys(tune)[at.phrase]?.[at.note];
  if (note === undefined || expected === undefined) {
    throw new RangeError(`Tune "${tune.id}" has no note at ${at.phrase}:${at.note}`);
  }
  if (key !== expected) return { kind: "slip", next: { phrase: at.phrase, note: 0 } };
  const phraseDone = at.note + 1 >= (tune.phrases[at.phrase]?.length ?? 0);
  return {
    kind: "note",
    note,
    phraseDone,
    next: phraseDone
      ? { phrase: at.phrase + 1, note: 0 }
      : { phrase: at.phrase, note: at.note + 1 },
  };
}

export const noteSeconds = (tune: Tune, note: TuneNote): number => (note.beats * 60) / tune.tempo;

export interface TimedNote {
  readonly phrase: number;
  readonly note: number;
  readonly pitch: number;
  /** Seconds from the start of the tune. */
  readonly at: number;
  readonly seconds: number;
}

/** Every note in order with the time it falls on, for playing the tune back in its own rhythm. */
export function tuneTimeline(tune: Tune): readonly TimedNote[] {
  let at = 0;
  return tune.phrases.flatMap((phrase, phraseIndex) =>
    phrase.map((note, noteIndex) => {
      const seconds = noteSeconds(tune, note);
      const timed = { phrase: phraseIndex, note: noteIndex, pitch: note.pitch, at, seconds };
      at += seconds;
      return timed;
    }),
  );
}

/** Whether the tune is answered where the player stands. */
export const isAnsweredAt = (tune: Tune, mapId: string, area: string | null): boolean =>
  tune.home !== null && tune.home.mapId === mapId && tune.home.area === area;
