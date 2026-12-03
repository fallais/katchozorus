import { describe, expect, it } from "vitest";
import { DIRECTIONS, opposite } from "./direction";

describe("opposite", () => {
  it("turns every direction around, and back again", () => {
    expect(opposite("up")).toBe("down");
    expect(opposite("left")).toBe("right");
    for (const direction of DIRECTIONS) expect(opposite(opposite(direction))).toBe(direction);
  });
});
