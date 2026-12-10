import { describe, expect, it } from "vitest";
import {
  gainProfessionXp,
  MAX_PROFESSION_LEVEL,
  MAX_PROFESSION_XP,
  NO_PROFESSION_XP,
  professionLevel,
  professionProgress,
  professionXpForLevel,
  workXp,
} from "./profession";

describe("profession levels", () => {
  it("asks one more step of experience for each level", () => {
    expect([1, 2, 3, 4, 10].map(professionXpForLevel)).toEqual([0, 10, 30, 60, 450]);
  });

  it("rejects levels outside the range", () => {
    expect(() => professionXpForLevel(0)).toThrow(RangeError);
    expect(() => professionXpForLevel(MAX_PROFESSION_LEVEL + 1)).toThrow(RangeError);
    expect(() => professionXpForLevel(2.5)).toThrow(RangeError);
  });

  it("reads the level from experience, stopping at the cap", () => {
    expect(professionLevel(0)).toBe(1);
    expect(professionLevel(9)).toBe(1);
    expect(professionLevel(10)).toBe(2);
    expect(professionLevel(29)).toBe(2);
    expect(professionLevel(MAX_PROFESSION_XP)).toBe(MAX_PROFESSION_LEVEL);
    expect(professionLevel(MAX_PROFESSION_XP * 2)).toBe(MAX_PROFESSION_LEVEL);
  });
});

describe("professionProgress", () => {
  it("tells how far into its level a profession is", () => {
    expect(professionProgress(0)).toEqual({ level: 1, into: 0, span: 10 });
    expect(professionProgress(35)).toEqual({ level: 3, into: 5, span: 30 });
    expect(professionProgress(MAX_PROFESSION_XP)).toEqual({
      level: MAX_PROFESSION_LEVEL,
      into: 0,
      span: null,
    });
  });
});

describe("workXp", () => {
  it("teaches fully near the work's level, by half when well above, then nothing", () => {
    expect(workXp(10, 5, 3)).toBe(10);
    expect(workXp(10, 5, 9)).toBe(10);
    expect(workXp(10, 5, 10)).toBe(5);
    expect(workXp(11, 5, 14)).toBe(6);
    expect(workXp(10, 5, 15)).toBe(0);
  });
});

describe("gainProfessionXp", () => {
  it("adds experience to one profession and reports the levels crossed", () => {
    const growth = gainProfessionXp(NO_PROFESSION_XP, "herbalism", 35);
    expect(growth).toEqual({
      professions: { herbalism: 35, mining: 0 },
      xp: 35,
      levelBefore: 1,
      levelAfter: 3,
    });
  });

  it("stops at the cap and keeps the same object when nothing changes", () => {
    const capped = { herbalism: MAX_PROFESSION_XP - 5, mining: 0 };
    expect(gainProfessionXp(capped, "herbalism", 20).xp).toBe(5);
    const full = { herbalism: MAX_PROFESSION_XP, mining: 0 };
    expect(gainProfessionXp(full, "herbalism", 20).professions).toBe(full);
    expect(gainProfessionXp(NO_PROFESSION_XP, "mining", 0).professions).toBe(NO_PROFESSION_XP);
  });

  it("rejects negative or fractional amounts", () => {
    expect(() => gainProfessionXp(NO_PROFESSION_XP, "mining", -1)).toThrow(RangeError);
    expect(() => gainProfessionXp(NO_PROFESSION_XP, "mining", 1.5)).toThrow(RangeError);
  });
});
