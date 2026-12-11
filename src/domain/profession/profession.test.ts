import { describe, expect, it } from "vitest";
import {
  gainProfessionXp,
  MAX_PROFESSION_LEVEL,
  MAX_PROFESSION_XP,
  NO_PROFESSION_XP,
  professionLevel,
  professionProgress,
  professionXpForLevel,
  SELF_TAUGHT_CAPS,
  teachProfession,
  workXp,
  type ProfessionCaps,
} from "./profession";

const MASTERED: ProfessionCaps = {
  herbalism: MAX_PROFESSION_LEVEL,
  mining: MAX_PROFESSION_LEVEL,
  digging: MAX_PROFESSION_LEVEL,
};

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
    expect(professionProgress(0, 10)).toEqual({ level: 1, into: 0, span: 10, needsMaster: false });
    expect(professionProgress(35, 10)).toEqual({ level: 3, into: 5, span: 30, needsMaster: false });
  });

  it("stops at the cap, where a master can take it further until the last level", () => {
    expect(professionProgress(professionXpForLevel(10), 10)).toEqual({
      level: 10,
      into: 0,
      span: null,
      needsMaster: true,
    });
    expect(professionProgress(MAX_PROFESSION_XP, MAX_PROFESSION_LEVEL)).toEqual({
      level: MAX_PROFESSION_LEVEL,
      into: 0,
      span: null,
      needsMaster: false,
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
    const growth = gainProfessionXp(NO_PROFESSION_XP, SELF_TAUGHT_CAPS, "herbalism", 35);
    expect(growth).toEqual({
      professions: { herbalism: 35, mining: 0, digging: 0 },
      xp: 35,
      levelBefore: 1,
      levelAfter: 3,
      needsMaster: false,
    });
  });

  it("stops at the last level and keeps the same object when nothing changes", () => {
    const nearTop = { herbalism: MAX_PROFESSION_XP - 5, mining: 0, digging: 0 };
    expect(gainProfessionXp(nearTop, MASTERED, "herbalism", 20)).toMatchObject({
      xp: 5,
      needsMaster: false,
    });
    const full = { herbalism: MAX_PROFESSION_XP, mining: 0, digging: 0 };
    expect(gainProfessionXp(full, MASTERED, "herbalism", 20).professions).toBe(full);
    expect(gainProfessionXp(NO_PROFESSION_XP, MASTERED, "mining", 0).professions).toBe(
      NO_PROFESSION_XP,
    );
  });

  it("holds experience at the cap until a master lifts it", () => {
    const nearCap = { herbalism: professionXpForLevel(10) - 5, mining: 0, digging: 0 };
    const growth = gainProfessionXp(nearCap, SELF_TAUGHT_CAPS, "herbalism", 50);
    expect(growth).toMatchObject({ xp: 5, levelBefore: 9, levelAfter: 10, needsMaster: true });
    expect(gainProfessionXp(growth.professions, SELF_TAUGHT_CAPS, "herbalism", 50).xp).toBe(0);
    const taught = teachProfession(SELF_TAUGHT_CAPS, { profession: "herbalism", upTo: 20 });
    expect(gainProfessionXp(growth.professions, taught, "herbalism", 50)).toMatchObject({
      xp: 50,
      needsMaster: false,
    });
  });

  it("rejects negative or fractional amounts", () => {
    expect(() => gainProfessionXp(NO_PROFESSION_XP, SELF_TAUGHT_CAPS, "mining", -1)).toThrow(
      RangeError,
    );
    expect(() => gainProfessionXp(NO_PROFESSION_XP, SELF_TAUGHT_CAPS, "mining", 1.5)).toThrow(
      RangeError,
    );
  });
});

describe("teachProfession", () => {
  it("lifts one profession's cap", () => {
    expect(teachProfession(SELF_TAUGHT_CAPS, { profession: "mining", upTo: 20 })).toEqual({
      herbalism: 10,
      mining: 20,
      digging: 10,
    });
  });

  it("never lowers a cap", () => {
    const taught = { herbalism: 20, mining: 10, digging: 10 };
    expect(teachProfession(taught, { profession: "herbalism", upTo: 20 })).toBe(taught);
    expect(teachProfession(taught, { profession: "herbalism", upTo: 10 })).toBe(taught);
  });

  it("rejects caps outside the levels a master teaches", () => {
    expect(() => teachProfession(SELF_TAUGHT_CAPS, { profession: "mining", upTo: 9 })).toThrow(
      RangeError,
    );
    expect(() =>
      teachProfession(SELF_TAUGHT_CAPS, { profession: "mining", upTo: MAX_PROFESSION_LEVEL + 1 }),
    ).toThrow(RangeError);
  });
});
