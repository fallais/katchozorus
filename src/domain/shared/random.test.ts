import { describe, expect, it } from "vitest";
import { sequenceRng } from "../testing/fixtures";
import { createSeededRng, pickWeighted, randomInt } from "./random";

describe("createSeededRng", () => {
  it("is deterministic for a given seed", () => {
    const a = createSeededRng(42);
    const b = createSeededRng(42);
    const rollsA = Array.from({ length: 5 }, () => a.next());
    const rollsB = Array.from({ length: 5 }, () => b.next());
    expect(rollsA).toEqual(rollsB);
  });

  it("stays within [0, 1)", () => {
    const rng = createSeededRng(7);
    for (let i = 0; i < 10_000; i += 1) {
      const value = rng.next();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe("randomInt", () => {
  it("covers both bounds inclusively", () => {
    expect(randomInt(sequenceRng(0), 3, 5)).toBe(3);
    expect(randomInt(sequenceRng(0.9999), 3, 5)).toBe(5);
  });

  it("rejects inverted ranges", () => {
    expect(() => randomInt(sequenceRng(0), 5, 3)).toThrow(RangeError);
  });
});

describe("pickWeighted", () => {
  const entries = [
    { id: "common", weight: 3 },
    { id: "rare", weight: 1 },
  ];

  it("selects according to cumulative weight", () => {
    expect(pickWeighted(sequenceRng(0), entries).id).toBe("common");
    expect(pickWeighted(sequenceRng(0.74), entries).id).toBe("common");
    expect(pickWeighted(sequenceRng(0.76), entries).id).toBe("rare");
  });

  it("rejects empty lists and non-positive weights", () => {
    expect(() => pickWeighted(sequenceRng(0), [])).toThrow(RangeError);
    expect(() => pickWeighted(sequenceRng(0), [{ weight: 0 }])).toThrow(RangeError);
  });
});
