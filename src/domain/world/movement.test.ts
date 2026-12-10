import { describe, expect, it } from "vitest";
import {
  facedCharacter,
  facedGatherSpot,
  facedInteraction,
  facedSetBattle,
  neighbor,
  planStep,
} from "./movement";
import type { MapPresence, WorldMap } from "./worldMap";

const map: WorldMap = {
  id: "test",
  name: "Test",
  width: 3,
  height: 2,
  terrain: ["walkable", "blocked", "encounter", "walkable", "walkable", "walkable"],
  spawns: new Map(),
  warps: [],
  interactions: [{ x: 1, y: 0, textKey: "hi", effect: "read" }],
  characters: [{ x: 0, y: 0, id: "elder", facing: "down", appearsAfter: null, leavesAfter: null }],
  setBattles: [{ id: "beast", x: 1, y: 1, width: 2, height: 1, facing: "left" }],
  gatherSpots: [],
  areas: [],
  encounterTableId: null,
  dark: false,
};

const present = (setBattles: readonly string[] = []): MapPresence => ({
  characters: map.characters,
  setBattles: new Set(setBattles),
});

describe("neighbor", () => {
  it("moves one tile in the given direction", () => {
    expect(neighbor({ x: 1, y: 1 }, "up")).toEqual({ x: 1, y: 0 });
    expect(neighbor({ x: 1, y: 1 }, "left")).toEqual({ x: 0, y: 1 });
  });
});

describe("planStep", () => {
  it("walks onto open and encounter terrain", () => {
    expect(planStep(map, { x: 0, y: 1 }, "right", present())).toEqual({
      kind: "walk",
      to: { x: 1, y: 1 },
      terrain: "walkable",
    });
    expect(planStep(map, { x: 2, y: 1 }, "up", present())).toEqual({
      kind: "walk",
      to: { x: 2, y: 0 },
      terrain: "encounter",
    });
  });

  it("is blocked by people standing in the way, but not by those the story has moved away", () => {
    expect(planStep(map, { x: 0, y: 1 }, "up", present())).toEqual({ kind: "blocked" });
    const nobody: MapPresence = { characters: [], setBattles: new Set() };
    expect(planStep(map, { x: 0, y: 1 }, "up", nobody).kind).toBe("walk");
  });

  it("is blocked by a set battle's creature only while it waits there", () => {
    expect(planStep(map, { x: 0, y: 1 }, "right", present(["beast"]))).toEqual({
      kind: "blocked",
    });
    expect(planStep(map, { x: 2, y: 0 }, "down", present(["beast"]))).toEqual({
      kind: "blocked",
    });
    expect(planStep(map, { x: 0, y: 1 }, "right", present(["other"]))).toEqual({
      kind: "walk",
      to: { x: 1, y: 1 },
      terrain: "walkable",
    });
  });

  it("is blocked by gathering spots, regrown or not", () => {
    const withSpot: WorldMap = { ...map, gatherSpots: [{ id: "f", nodeId: "ferns", x: 2, y: 0 }] };
    expect(planStep(withSpot, { x: 2, y: 1 }, "up", present())).toEqual({ kind: "blocked" });
    expect(facedGatherSpot(withSpot, { x: 2, y: 1 }, "up")).toEqual(withSpot.gatherSpots[0]);
    expect(facedGatherSpot(withSpot, { x: 2, y: 1 }, "left")).toBeUndefined();
  });

  it("is blocked by solid tiles and map edges", () => {
    expect(planStep(map, { x: 1, y: 1 }, "up", present())).toEqual({ kind: "blocked" });
    expect(planStep(map, { x: 0, y: 0 }, "left", present())).toEqual({ kind: "blocked" });
    expect(planStep(map, { x: 0, y: 1 }, "down", present())).toEqual({ kind: "blocked" });
  });
});

describe("facedCharacter", () => {
  it("finds who the player is facing", () => {
    expect(facedCharacter(map.characters, { x: 0, y: 1 }, "up")?.id).toBe("elder");
    expect(facedCharacter(map.characters, { x: 0, y: 1 }, "right")).toBeUndefined();
  });
});

describe("facedInteraction", () => {
  it("finds what is in front of the player", () => {
    expect(facedInteraction(map, { x: 1, y: 1 }, "up")?.textKey).toBe("hi");
    expect(facedInteraction(map, { x: 0, y: 0 }, "right")?.textKey).toBe("hi");
    expect(facedInteraction(map, { x: 1, y: 1 }, "down")).toBeUndefined();
  });
});

describe("facedSetBattle", () => {
  it("finds a waiting creature from any side of the space it fills", () => {
    const waiting = new Set(["beast"]);
    expect(facedSetBattle(map, { x: 0, y: 1 }, "right", waiting)?.id).toBe("beast");
    expect(facedSetBattle(map, { x: 2, y: 0 }, "down", waiting)?.id).toBe("beast");
    expect(facedSetBattle(map, { x: 0, y: 1 }, "up", waiting)).toBeUndefined();
  });

  it("finds nothing once the creature has gone", () => {
    expect(facedSetBattle(map, { x: 0, y: 1 }, "right", new Set())).toBeUndefined();
  });
});
