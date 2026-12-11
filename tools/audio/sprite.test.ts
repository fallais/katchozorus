import { describe, expect, it } from "vitest";
import {
  layoutSprite,
  levelToPeak,
  SPRITE_GAP_SAMPLES,
  SPRITE_SAMPLE_RATE,
  spriteModule,
} from "./sprite";

describe("layoutSprite", () => {
  it("places each sound after the last one and a gap", () => {
    const cues = layoutSprite([
      ["a", SPRITE_SAMPLE_RATE],
      ["b", SPRITE_SAMPLE_RATE / 2],
    ]);
    expect(cues).toEqual([
      ["a", { start: 0, duration: 1 }],
      ["b", { start: 1 + SPRITE_GAP_SAMPLES / SPRITE_SAMPLE_RATE, duration: 0.5 }],
    ]);
  });
});

describe("levelToPeak", () => {
  it("scales the loudest sample to the asked peak", () => {
    const levelled = levelToPeak(Int16Array.from([100, -200, 50]), -6);
    expect(Math.max(...levelled.map(Math.abs))).toBe(Math.round(32_767 * 10 ** (-6 / 20)));
    expect(levelled[0]).toBe(-Math.round((levelled[1] ?? 0) / 2));
  });

  it("leaves silence silent", () => {
    expect(levelToPeak(Int16Array.from([0, 0]), -6)).toEqual(Int16Array.from([0, 0]));
  });
});

describe("spriteModule", () => {
  it("writes one cue per line", () => {
    expect(spriteModule([["hit", { start: 0.5, duration: 0.25 }]])).toContain(
      "  hit: { start: 0.5, duration: 0.25 },",
    );
  });
});
