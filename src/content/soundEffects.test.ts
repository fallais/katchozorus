import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SOUND_EFFECTS } from "./soundEffects";
import { SOUND_SPRITE } from "./soundSprite";

describe("sound effects", () => {
  it("each have a cue in the shipped sprite, in order and apart", () => {
    expect(Object.keys(SOUND_SPRITE)).toEqual([...SOUND_EFFECTS]);
    let end = 0;
    for (const id of SOUND_EFFECTS) {
      const { start, duration } = SOUND_SPRITE[id];
      expect(start, id).toBeGreaterThanOrEqual(end);
      expect(duration, id).toBeGreaterThan(0);
      end = start + duration;
    }
    expect(existsSync("public/assets/audio/effects.webm")).toBe(true);
  });
});
