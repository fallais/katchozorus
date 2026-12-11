import { describe, expect, it } from "vitest";
import type { Terrain, Warp, WorldMap } from "@/domain/world/worldMap";
import { approachesTo, Navigator } from "./navigation";

/** `#` blocks, `,` is grass, anything else is open ground. */
function mapFrom(id: string, rows: readonly string[], warps: readonly Warp[] = []): WorldMap {
  const terrain: Terrain[] = rows.flatMap((row) =>
    [...row].map((cell): Terrain =>
      cell === "#" ? "blocked" : cell === "," ? "encounter" : "walkable",
    ),
  );
  return {
    id,
    name: id,
    width: rows[0]?.length ?? 0,
    height: rows.length,
    terrain,
    spawns: new Map([["entry", { x: 0, y: 0, facing: "down" }]]),
    warps,
    interactions: [],
    characters: [],
    setBattles: [],
    gatherSpots: [],
    areas: [],
    encounterTableId: null,
    dark: false,
  };
}

const field = mapFrom(
  "field",
  [".....", ".##..", "....."],
  [{ x: 4, y: 2, width: 1, height: 1, targetMapId: "cave", targetSpawn: "entry" }],
);
const cave = mapFrom("cave", ["..", ".."]);
const navigator = new Navigator(new Map([field, cave].map((map) => [map.id, map])));

describe("approachesTo", () => {
  it("stands on every side of a tile, facing it", () => {
    expect(approachesTo("field", { x: 1, y: 1 })).toEqual([
      { mapId: "field", x: 1, y: 0, facing: "down" },
      { mapId: "field", x: 1, y: 2, facing: "up" },
      { mapId: "field", x: 0, y: 1, facing: "right" },
      { mapId: "field", x: 2, y: 1, facing: "left" },
    ]);
  });

  it("only stands outside a rectangle", () => {
    const sides = approachesTo("field", { x: 0, y: 0, width: 2, height: 1 });
    expect(sides).toHaveLength(6);
    expect(sides.every((side) => side.y !== 0 || side.x < 0 || side.x > 1)).toBe(true);
  });
});

describe("Navigator", () => {
  it("finds the shortest walk around blocked terrain", () => {
    const walk = navigator.walkTo(
      { mapId: "field", x: 0, y: 1 },
      [{ mapId: "field", x: 3, y: 1, facing: "up" }],
      [],
    );
    expect(walk?.directions).toHaveLength(5);
    expect(walk?.facing).toBe("up");
  });

  it("walks through warps to other maps", () => {
    const walk = navigator.walkTo(
      { mapId: "field", x: 0, y: 0 },
      [{ mapId: "cave", x: 1, y: 1, facing: "down" }],
      [],
    );
    expect(walk?.directions).toHaveLength(8);
    expect(navigator.landing({ mapId: "field", x: 4, y: 2 })).toEqual({
      mapId: "cave",
      x: 0,
      y: 0,
    });
  });

  it("goes around whoever stands in the way, and gives up when walled in", () => {
    const goal = [{ mapId: "field", x: 0, y: 2, facing: "down" as const }];
    const around = navigator.walkTo({ mapId: "field", x: 0, y: 0 }, goal, [
      { mapId: "field", x: 0, y: 1 },
    ]);
    expect(around?.directions).toHaveLength(8);
    const walledIn = navigator.walkTo({ mapId: "field", x: 0, y: 0 }, goal, [
      { mapId: "field", x: 0, y: 1 },
      { mapId: "field", x: 1, y: 0 },
    ]);
    expect(walledIn).toBeNull();
  });

  it("does not move when already there", () => {
    const walk = navigator.walkTo(
      { mapId: "cave", x: 1, y: 0 },
      [{ mapId: "cave", x: 1, y: 0, facing: "left" }],
      [],
    );
    expect(walk).toEqual({ directions: [], facing: "left" });
  });
});
