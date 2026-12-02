import { describe, expect, it } from "vitest";
import {
  CREATURE_TYPES,
  effectiveness,
  NOT_VERY_EFFECTIVE,
  SUPER_EFFECTIVE,
  typeMultiplier,
} from "./creatureType";

describe("type chart", () => {
  it("forms the starter triangle: aquatic > volcanic > swamp > aquatic", () => {
    expect(typeMultiplier("aquatic", "volcanic")).toBe(SUPER_EFFECTIVE);
    expect(typeMultiplier("volcanic", "swamp")).toBe(SUPER_EFFECTIVE);
    expect(typeMultiplier("swamp", "aquatic")).toBe(SUPER_EFFECTIVE);
    expect(typeMultiplier("volcanic", "aquatic")).toBe(NOT_VERY_EFFECTIVE);
    expect(typeMultiplier("swamp", "volcanic")).toBe(NOT_VERY_EFFECTIVE);
    expect(typeMultiplier("aquatic", "swamp")).toBe(NOT_VERY_EFFECTIVE);
  });

  it("is neutral for unrelated pairs", () => {
    expect(typeMultiplier("predator", "aquatic")).toBe(1);
  });

  it("gives every type exactly two weaknesses", () => {
    for (const defender of CREATURE_TYPES) {
      const weaknesses = CREATURE_TYPES.filter(
        (attacker) => typeMultiplier(attacker, defender) === SUPER_EFFECTIVE,
      );
      expect(weaknesses, defender).toHaveLength(2);
    }
  });
});

describe("effectiveness", () => {
  it("multiplies across dual types", () => {
    expect(effectiveness("volcanic", ["swamp", "iceAge"])).toBe(4);
    expect(effectiveness("aquatic", ["volcanic", "aquatic"])).toBe(1);
    expect(effectiveness("predator", ["armored", "sky"])).toBe(0.25);
  });

  it("treats typeless moves as neutral", () => {
    expect(effectiveness(null, ["armored"])).toBe(1);
  });
});
