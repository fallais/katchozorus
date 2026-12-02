import { describe, expect, it } from "vitest";
import { staminaRegen } from "./stamina";

describe("staminaRegen", () => {
  it("returns an eighth of the maximum, rounded up", () => {
    expect(staminaRegen(16)).toBe(2);
    expect(staminaRegen(17)).toBe(3);
  });

  it("always recovers at least one point", () => {
    expect(staminaRegen(1)).toBe(1);
  });
});
