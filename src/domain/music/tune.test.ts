import { describe, expect, it } from "vitest";
import {
  isAnsweredAt,
  isFinished,
  PERFORMANCE_START,
  pressKey,
  tuneKeys,
  tuneTimeline,
  type Performance,
  type Tune,
  type TuneKey,
} from "./tune";

const tune: Tune = {
  id: "call",
  tempo: 120,
  phrases: [
    [
      { pitch: 60, beats: 1 },
      { pitch: 64, beats: 1 },
      { pitch: 64, beats: 2 },
    ],
    [
      { pitch: 62, beats: 1 },
      { pitch: 67, beats: 4 },
    ],
  ],
  home: { mapId: "flats", area: "Water Holes" },
  drone: 48,
};

describe("tuneKeys", () => {
  it("follows the melody up and down, holds repeats, and carries on across phrases", () => {
    expect(tuneKeys(tune)).toEqual([
      ["hold", "up", "hold"],
      ["down", "up"],
    ]);
  });
});

describe("pressKey", () => {
  const play = (keys: readonly TuneKey[], from: Performance = PERFORMANCE_START): Performance =>
    keys.reduce((at, key) => pressKey(tune, at, key).next, from);

  it("sounds the note for the right key and moves on", () => {
    const pressed = pressKey(tune, PERFORMANCE_START, "hold");
    expect(pressed).toEqual({
      kind: "note",
      note: { pitch: 60, beats: 1 },
      phraseDone: false,
      next: { phrase: 0, note: 1 },
    });
  });

  it("ends a phrase on its last note and the tune on its last phrase", () => {
    const last = pressKey(tune, { phrase: 0, note: 2 }, "hold");
    expect(last).toMatchObject({ kind: "note", phraseDone: true, next: { phrase: 1, note: 0 } });
    const end = play(["hold", "up", "hold", "down", "up"]);
    expect(isFinished(tune, end)).toBe(true);
    expect(isFinished(tune, play(["hold", "up", "hold", "down"]))).toBe(false);
  });

  it("starts the phrase over on a wrong key, keeping the phrases already played", () => {
    expect(pressKey(tune, { phrase: 0, note: 1 }, "down")).toEqual({
      kind: "slip",
      next: { phrase: 0, note: 0 },
    });
    expect(pressKey(tune, { phrase: 1, note: 1 }, "hold")).toEqual({
      kind: "slip",
      next: { phrase: 1, note: 0 },
    });
  });

  it("refuses keys once the tune is over", () => {
    expect(() => pressKey(tune, { phrase: 2, note: 0 }, "up")).toThrow(RangeError);
  });
});

describe("tuneTimeline", () => {
  it("places every note in seconds at the tune's tempo", () => {
    expect(tuneTimeline(tune).map(({ at, seconds }) => [at, seconds])).toEqual([
      [0, 0.5],
      [0.5, 0.5],
      [1, 1],
      [2, 0.5],
      [2.5, 2],
    ]);
  });
});

describe("isAnsweredAt", () => {
  it("is answered only in its own place", () => {
    expect(isAnsweredAt(tune, "flats", "Water Holes")).toBe(true);
    expect(isAnsweredAt(tune, "flats", null)).toBe(false);
    expect(isAnsweredAt(tune, "fens", "Water Holes")).toBe(false);
    expect(isAnsweredAt({ ...tune, home: null }, "flats", "Water Holes")).toBe(false);
  });
});
