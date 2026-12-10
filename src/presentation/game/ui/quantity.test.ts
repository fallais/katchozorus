import { describe, expect, it } from "vitest";
import { stepQuantity } from "./quantity";

describe("stepQuantity", () => {
  it("steps by one up and down, by ten left and right", () => {
    expect(stepQuantity(5, "up", 99)).toBe(6);
    expect(stepQuantity(5, "down", 99)).toBe(4);
    expect(stepQuantity(5, "right", 99)).toBe(15);
    expect(stepQuantity(15, "left", 99)).toBe(5);
  });

  it("stays between one and the most allowed", () => {
    expect(stepQuantity(1, "down", 99)).toBe(1);
    expect(stepQuantity(5, "left", 99)).toBe(1);
    expect(stepQuantity(8, "right", 9)).toBe(9);
    expect(stepQuantity(1, "up", 1)).toBe(1);
  });
});
