import { describe, expect, it } from "vitest";
import { facedSign, neighbor, planStep } from "./movement";
import type { WorldMap } from "./worldMap";

const map: WorldMap = {
  id: "test",
  name: "Test",
  width: 3,
  height: 2,
  terrain: ["walkable", "blocked", "encounter", "walkable", "walkable", "walkable"],
  spawns: new Map(),
  warps: [],
  signs: [{ x: 1, y: 0, text: "Hi" }],
  encounterTableId: null,
};

describe("neighbor", () => {
  it("moves one tile in the given direction", () => {
    expect(neighbor({ x: 1, y: 1 }, "up")).toEqual({ x: 1, y: 0 });
    expect(neighbor({ x: 1, y: 1 }, "left")).toEqual({ x: 0, y: 1 });
  });
});

describe("planStep", () => {
  it("walks onto open and encounter terrain", () => {
    expect(planStep(map, { x: 0, y: 1 }, "right")).toEqual({
      kind: "walk",
      to: { x: 1, y: 1 },
      terrain: "walkable",
    });
    expect(planStep(map, { x: 2, y: 1 }, "up")).toEqual({
      kind: "walk",
      to: { x: 2, y: 0 },
      terrain: "encounter",
    });
  });

  it("is blocked by solid tiles and map edges", () => {
    expect(planStep(map, { x: 1, y: 1 }, "up")).toEqual({ kind: "blocked" });
    expect(planStep(map, { x: 0, y: 0 }, "left")).toEqual({ kind: "blocked" });
    expect(planStep(map, { x: 0, y: 1 }, "down")).toEqual({ kind: "blocked" });
  });
});

describe("facedSign", () => {
  it("finds the sign in front of the player", () => {
    expect(facedSign(map, { x: 1, y: 1 }, "up")?.text).toBe("Hi");
    expect(facedSign(map, { x: 0, y: 0 }, "right")?.text).toBe("Hi");
    expect(facedSign(map, { x: 1, y: 1 }, "down")).toBeUndefined();
  });
});
