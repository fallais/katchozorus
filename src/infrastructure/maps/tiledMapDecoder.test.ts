import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { GATHER_NODES } from "@/content/gatherNodes";
import { NEW_GAME } from "@/content/newGame";
import { QUESTS } from "@/content/quests";
import { SET_BATTLES } from "@/content/setBattles";
import { REGIONS, WORLD } from "@/content/world";
import type { QuestLog } from "@/domain/quest/quest";
import { continentOf, findRegion, onContinent } from "@/domain/world/continent";
import { DIRECTIONS } from "@/domain/world/direction";
import { facedSetBattle, neighbor, planStep } from "@/domain/world/movement";
import { charactersPresent } from "@/domain/world/presence";
import type { Area, MapCharacter, TilePosition, Warp, WorldMap } from "@/domain/world/worldMap";
import { areaAt, terrainAt, warpAt } from "@/domain/world/worldMap";
import { tiledMapDecoder } from "./tiledMapDecoder";

const prop = (name: string, value: string | boolean) => ({ name, value });

// 3×2 map. GID 1 = plain, 2 = collides, 3 = encounter. Second layer blocks (2,1).
const fixture = (overrides: Record<string, unknown> = {}) => ({
  orientation: "orthogonal",
  infinite: false,
  width: 3,
  height: 2,
  tilewidth: 16,
  tileheight: 16,
  properties: [prop("name", "Test Map"), prop("encounterTable", "verdant-hollow")],
  tilesets: [
    {
      firstgid: 1,
      tilecount: 3,
      tiles: [
        { id: 1, properties: [prop("collides", true)] },
        { id: 2, properties: [prop("encounter", true)] },
      ],
    },
  ],
  layers: [
    {
      type: "tilelayer",
      name: "ground",
      width: 3,
      height: 2,
      data: [1, 2, 3, 1, 1, 0x80000000 + 3],
    },
    { type: "tilelayer", name: "over", width: 3, height: 2, data: [0, 0, 0, 0, 0, 2] },
    {
      type: "objectgroup",
      name: "objects",
      objects: [
        { id: 1, name: "start", type: "spawn", x: 8, y: 24, properties: [prop("facing", "up")] },
        {
          id: 2,
          type: "warp",
          x: 0,
          y: 0,
          width: 16,
          height: 16,
          properties: [prop("targetMap", "elsewhere"), prop("targetSpawn", "door")],
        },
        { id: 3, type: "sign", x: 24, y: 8, properties: [prop("textKey", "town.hello")] },
        { id: 5, type: "rest", x: 40, y: 24, properties: [prop("textKey", "town.home")] },
        { id: 6, name: "Camp", type: "area", x: 16, y: 0, width: 32, height: 32 },
        {
          id: 7,
          type: "character",
          x: 24,
          y: 24,
          properties: [prop("character", "tavo"), prop("facing", "left")],
        },
      ],
    },
  ],
  ...overrides,
});

const decodeOk = (raw: unknown): WorldMap => {
  const result = tiledMapDecoder.decode("test", raw);
  if (!result.ok) throw new Error(result.error.join("\n"));
  return result.value;
};

const decodeErrors = (raw: unknown): readonly string[] => {
  const result = tiledMapDecoder.decode("test", raw);
  return result.ok ? [] : result.error;
};

describe("tiledMapDecoder", () => {
  it("derives terrain from tile properties across layers, ignoring flip flags", () => {
    const map = decodeOk(fixture());
    expect(map.terrain).toEqual([
      "walkable",
      "blocked",
      "encounter",
      "walkable",
      "walkable",
      "blocked",
    ]);
    expect(terrainAt(map, -1, 0)).toBe("blocked");
  });

  it("ignores collision on overhead layers", () => {
    const overhead = {
      type: "tilelayer",
      name: "above",
      width: 3,
      height: 2,
      data: [2, 2, 2, 2, 2, 2],
      properties: [prop("overhead", true)],
    };
    const map = decodeOk(fixture({ layers: [...fixture().layers, overhead] }));
    expect(map.terrain).toEqual([
      "walkable",
      "blocked",
      "encounter",
      "walkable",
      "walkable",
      "blocked",
    ]);
  });

  it("reads spawns, warps, interactions and map properties in tile units", () => {
    const map = decodeOk(fixture());
    expect(map.name).toBe("Test Map");
    expect(map.encounterTableId).toBe("verdant-hollow");
    expect(map.dark).toBe(false);
    expect(map.spawns.get("start")).toEqual({ x: 0, y: 1, facing: "up" });
    expect(warpAt(map, 0, 0)).toMatchObject({ targetMapId: "elsewhere", targetSpawn: "door" });
    expect(map.interactions).toEqual([
      { x: 1, y: 0, textKey: "town.hello", effect: "read" },
      { x: 2, y: 1, textKey: "town.home", effect: "rest" },
    ]);
    expect(map.characters).toEqual([
      { x: 1, y: 1, id: "tavo", facing: "left", appearsAfter: null, leavesAfter: null },
    ]);
    expect(areaAt(map, 2, 1)).toEqual({ x: 1, y: 0, width: 2, height: 2, name: "Camp" });
    expect(areaAt(map, 0, 0)).toBeUndefined();
  });

  it("rejects maps missing a name or using unknown encounter tables", () => {
    expect(decodeErrors(fixture({ properties: [] }))).toContainEqual(
      expect.stringContaining('"name"'),
    );
    expect(
      decodeErrors(fixture({ properties: [prop("name", "X"), prop("encounterTable", "nope")] })),
    ).toContainEqual(expect.stringContaining('unknown encounter table "nope"'));
  });

  it("rejects unknown characters and characters standing where they cannot be reached", () => {
    const withCharacter = (
      x: number,
      y: number,
      id = "tavo",
      bounds: readonly ReturnType<typeof prop>[] = [],
    ) =>
      fixture({
        layers: [
          ...fixture().layers.filter((layer) => layer.type === "tilelayer"),
          {
            type: "objectgroup",
            name: "objects",
            objects: [
              {
                id: 1,
                type: "warp",
                x: 0,
                y: 0,
                width: 16,
                height: 16,
                properties: [prop("targetMap", "elsewhere"), prop("targetSpawn", "door")],
              },
              {
                id: 2,
                type: "character",
                x,
                y,
                properties: [prop("character", id), prop("facing", "down"), ...bounds],
              },
            ],
          },
        ],
      });
    expect(
      decodeErrors(withCharacter(24, 24, "tavo", [prop("leavesAfter", "no-such-quest")])),
    ).toContainEqual(expect.stringContaining('unknown quest "no-such-quest"'));
    expect(decodeErrors(withCharacter(24, 24, "nobody"))).toContainEqual(
      expect.stringContaining('known "character"'),
    );
    expect(decodeErrors(withCharacter(24, 8))).toContainEqual(expect.stringContaining("blocked"));
    expect(decodeErrors(withCharacter(8, 8))).toContainEqual(expect.stringContaining("warp"));
  });

  it("reads set battles, and rejects unknown or misplaced ones", () => {
    const withSetBattle = (x: number, y: number, extra: Record<string, unknown> = {}) =>
      fixture({
        layers: [
          ...fixture().layers.filter((layer) => layer.type === "tilelayer"),
          {
            type: "objectgroup",
            name: "objects",
            objects: [
              {
                id: 1,
                type: "warp",
                x: 0,
                y: 0,
                width: 16,
                height: 16,
                properties: [prop("targetMap", "elsewhere"), prop("targetSpawn", "door")],
              },
              {
                id: 2,
                type: "setBattle",
                x,
                y,
                width: 16,
                height: 16,
                properties: [prop("setBattle", "rift-allosaurus"), prop("facing", "left")],
                ...extra,
              },
            ],
          },
        ],
      });
    expect(decodeOk(withSetBattle(0, 16)).setBattles).toEqual([
      { id: "rift-allosaurus", x: 0, y: 1, width: 1, height: 1, facing: "left" },
    ]);
    expect(decodeErrors(withSetBattle(16, 0))).toContainEqual(expect.stringContaining("blocked"));
    expect(decodeErrors(withSetBattle(0, 0))).toContainEqual(expect.stringContaining("warp"));
    expect(decodeErrors(withSetBattle(32, 16, { width: 32 }))).toContainEqual(
      expect.stringContaining("outside the map"),
    );
    expect(
      decodeErrors(withSetBattle(0, 16, { properties: [prop("setBattle", "nobody")] })),
    ).toContainEqual(expect.stringContaining('known "setBattle"'));
    expect(
      decodeErrors(
        withSetBattle(0, 16, {
          properties: [prop("setBattle", "rift-allosaurus"), prop("facing", "up")],
        }),
      ),
    ).toContainEqual(expect.stringContaining('"facing" left or right'));
  });

  it("reads gathering spots, and rejects unknown or misplaced ones", () => {
    const withSpot = (x: number, y: number, extra: Record<string, unknown> = {}) =>
      fixture({
        layers: [
          ...fixture().layers,
          {
            type: "objectgroup",
            name: "spots",
            objects: [
              {
                id: 1,
                name: "ferns-1",
                type: "gather",
                x,
                y,
                properties: [prop("node", "fern-patch")],
                ...extra,
              },
            ],
          },
        ],
      });
    expect(decodeOk(withSpot(40, 8)).gatherSpots).toEqual([
      { id: "ferns-1", nodeId: "fern-patch", x: 2, y: 0 },
    ]);
    expect(decodeErrors(withSpot(24, 8))).toContainEqual(expect.stringContaining("blocked tile"));
    expect(decodeErrors(withSpot(8, 8))).toContainEqual(expect.stringContaining("on a warp"));
    expect(decodeErrors(withSpot(40, 8, { name: "" }))).toContainEqual(
      expect.stringContaining("needs a name"),
    );
    expect(
      decodeErrors(withSpot(40, 8, { properties: [prop("node", "gold-mine")] })),
    ).toContainEqual(expect.stringContaining('known "node"'));
    const twice = fixture({
      layers: [
        ...fixture().layers,
        {
          type: "objectgroup",
          name: "spots",
          objects: [1, 2].map((id) => ({
            id,
            name: "same",
            type: "gather",
            x: 40,
            y: 8,
            properties: [prop("node", "fern-patch")],
          })),
        },
      ],
    });
    expect(decodeErrors(twice)).toContainEqual(expect.stringContaining("placed twice"));
  });

  it("reads whether a map is dark", () => {
    const dark = (value: string | boolean) =>
      fixture({ properties: [prop("name", "X"), prop("dark", value)] });
    expect(decodeOk(dark(true)).dark).toBe(true);
    expect(decodeErrors(dark("yes"))).toContainEqual(expect.stringContaining('"dark"'));
  });

  it("rejects unknown object types and incomplete objects", () => {
    const objects = [
      { id: 1, type: "npc", x: 0, y: 0 },
      { id: 2, type: "spawn", x: 0, y: 0, properties: [prop("facing", "north")], name: "a" },
      { id: 3, type: "warp", x: 0, y: 0, width: 16, height: 16 },
      { id: 4, type: "sign", x: 99, y: 0 },
      { id: 5, type: "area", x: 0, y: 0, width: 16, height: 16 },
      { id: 6, name: "Flat", type: "area", x: 0, y: 0, width: 16, height: 0 },
    ];
    const errors = decodeErrors(
      fixture({
        layers: [...fixture().layers.slice(0, 2), { type: "objectgroup", name: "o", objects }],
      }),
    );
    expect(errors).toHaveLength(6);
  });

  it("rejects layers that do not match the map size", () => {
    const layers = [{ type: "tilelayer", name: "ground", width: 3, height: 2, data: [1, 1] }];
    expect(decodeErrors(fixture({ layers }))).toContainEqual(expect.stringContaining("map size"));
  });

  it("rejects non-Tiled payloads", () => {
    expect(decodeErrors({ hello: "world" }).length).toBeGreaterThan(0);
    expect(decodeErrors(fixture({ infinite: true })).length).toBeGreaterThan(0);
  });
});

/** Whether some encounter grass belongs to the area, not to an earlier one overlapping it. */
function hasGrass(map: WorldMap, area: Area): boolean {
  for (let y = area.y; y < area.y + area.height; y += 1) {
    for (let x = area.x; x < area.x + area.width; x += 1) {
      if (areaAt(map, x, y) === area && terrainAt(map, x, y) === "encounter") return true;
    }
  }
  return false;
}

/** A quest log where `done` are the only quests completed. */
const storyAfter = (done: readonly string[]): QuestLog =>
  Object.fromEntries(done.map((id) => [id, { state: "completed" }] as const));

/** Where characters stand when the game starts, and once every quest is done. */
const STORY_POINTS = [
  ["at the start", storyAfter([])],
  ["at the end", storyAfter(QUESTS.map((quest) => quest.id))],
] as const;

/** Exits a character stands in the way of until the story moves them. */
const STORY_GATES = [
  { mapId: "redcrag-badlands", to: "smoke-road", opensAfter: "the-song-for-the-road" },
  { mapId: "stepping-isles", to: "chalk-coast", opensAfter: "the-other-line" },
  { mapId: "greatriver", to: "titan-plains", opensAfter: "the-crossing" },
  { mapId: "titan-plains", to: "grey-band", opensAfter: "the-grey-band" },
  { mapId: "stillwater-lagoon", to: "page-stair", opensAfter: "the-first-hand" },
] as const;

const isGated = (mapId: string, warp: Warp, quests: QuestLog): boolean =>
  STORY_GATES.some(
    (gate) =>
      gate.mapId === mapId && gate.to === warp.targetMapId && quests[gate.opensAfter] === undefined,
  );

/** Tiles a player can walk to from `start`, keyed "x,y", with characters where the story has them. */
function reachableFrom(
  map: WorldMap,
  start: TilePosition,
  quests: QuestLog,
  waiting: ReadonlySet<string> = new Set(),
): ReadonlySet<string> {
  const key = ({ x, y }: TilePosition) => `${x},${y}`;
  const characters = charactersPresent(map.characters, quests);
  const seen = new Set([key(start)]);
  const queue = [start];
  for (let next = queue.shift(); next; next = queue.shift()) {
    for (const direction of DIRECTIONS) {
      const plan = planStep(map, next, direction, { characters, setBattles: waiting });
      if (plan.kind === "walk" && !seen.has(key(plan.to))) {
        seen.add(key(plan.to));
        queue.push(plan.to);
      }
    }
  }
  return seen;
}

describe("shipped maps", () => {
  const directory = join(process.cwd(), "public/assets/maps");
  const maps = new Map(
    readdirSync(directory)
      .filter((file) => file.endsWith(".tmj"))
      .map((file) => {
        const id = file.replace(/\.tmj$/, "");
        return [id, decodeOk(JSON.parse(readFileSync(join(directory, file), "utf8")))] as const;
      }),
  );

  /** Where the player arrives through an exit the story still keeps shut. */
  const behindGate = (mapId: string, spawn: string, quests: QuestLog): boolean =>
    STORY_GATES.some(
      (gate) =>
        gate.mapId === mapId &&
        quests[gate.opensAfter] === undefined &&
        (maps.get(gate.to)?.warps ?? []).some(
          (warp) => warp.targetMapId === mapId && warp.targetSpawn === spawn,
        ),
    );

  it("exist", () => {
    expect(maps.size).toBeGreaterThan(0);
  });

  it.each([...maps.keys()])("%s has reachable spawns and valid warps", (id) => {
    const map = maps.get(id) as WorldMap;
    for (const [name, spawn] of map.spawns) {
      expect(terrainAt(map, spawn.x, spawn.y), `spawn ${name}`).not.toBe("blocked");
    }
    for (const warp of map.warps) {
      const target = maps.get(warp.targetMapId);
      expect(target, `warp to ${warp.targetMapId}`).toBeDefined();
      expect(target?.spawns.has(warp.targetSpawn), `spawn ${warp.targetSpawn}`).toBe(true);
      expect(terrainAt(map, warp.x, warp.y)).not.toBe("blocked");
    }
  });

  it.each(REGIONS.map((region) => [region.mapId, region] as const))(
    "%s is on its continent at its real size and name",
    (id, region) => {
      const map = maps.get(id);
      expect(map, `map ${id}`).toBeDefined();
      expect([map?.width, map?.height]).toEqual([region.width, region.height]);
      expect(map?.name).toBe(region.name);
    },
  );

  it("places every map on a continent", () => {
    for (const id of maps.keys()) expect(findRegion(WORLD, id), id).toBeDefined();
  });

  it("lays each continent out so each exit meets the trail it leads to", () => {
    for (const [id, map] of maps) {
      const continent = continentOf(WORLD, id);
      expect(continent, id).toBeDefined();
      if (continent === undefined) continue;
      for (const warp of map.warps) {
        const target = maps.get(warp.targetMapId)?.spawns.get(warp.targetSpawn);
        // Roads between continents are journeys, not shared edges.
        if (continentOf(WORLD, warp.targetMapId) !== continent) continue;
        const from = onContinent(continent, id, warp);
        const to = target && onContinent(continent, warp.targetMapId, target);
        expect(from && to, `${id} → ${warp.targetMapId}`).toBeTruthy();
        if (!from || !to) continue;
        // The arrival spot is one step inside the next map, just across the shared edge.
        const dx = Math.max(from.x - to.x, 0, to.x - (from.x + warp.width - 1));
        const dy = Math.max(from.y - to.y, 0, to.y - (from.y + warp.height - 1));
        expect(dx + dy, `${id} → ${warp.targetMapId}`).toBeLessThanOrEqual(2);
      }
    }
  });

  it("has every place a quest sends the player to, reachable from the map's spawns", () => {
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind !== "visit" && objective.kind !== "perform") continue;
        const map = maps.get(objective.mapId);
        expect(map, `${quest.id}: ${objective.mapId}`).toBeDefined();
        if (map === undefined) continue;
        const area = map.areas.find((candidate) => candidate.name === objective.area);
        expect(area, `${quest.id}: ${objective.area}`).toBeDefined();
        const reached = [...map.spawns.values()].some((spawn) =>
          [...reachableFrom(map, spawn, storyAfter(quest.requires))].some((key) => {
            const [x = -1, y = -1] = key.split(",").map(Number);
            return areaAt(map, x, y) === area;
          }),
        );
        expect(reached, `${quest.id}: ${objective.area}`).toBe(true);
      }
    }
  });

  it("never puts a spawn inside a place a quest sends the player to, since arriving there does not count", () => {
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind !== "visit") continue;
        const map = maps.get(objective.mapId);
        if (map === undefined) continue;
        for (const [name, spawn] of map.spawns) {
          expect(areaAt(map, spawn.x, spawn.y)?.name, `${quest.id}: ${name}`).not.toBe(
            objective.area,
          );
        }
      }
    }
  });

  it.each([
    ["start", NEW_GAME.startLocation],
    ["home", NEW_GAME.home],
  ] as const)("puts the new-game %s on open ground", (_, location) => {
    const map = maps.get(location.mapId);
    expect(map, location.mapId).toBeDefined();
    if (map) expect(terrainAt(map, location.x, location.y)).not.toBe("blocked");
  });

  it.each(
    [...maps.keys()].flatMap((id) =>
      STORY_POINTS.map(([when, quests]) => [id, when, quests] as const),
    ),
  )("%s lets every spawn reach every exit and interaction %s", (id, _, quests) => {
    const map = maps.get(id) as WorldMap;
    // While a gate inside the map is shut, what lies past it is for the far side to reach.
    const shut = map.warps.some((warp) => isGated(id, warp, quests));
    const fromAnywhere = new Set(
      [...map.spawns.values()].flatMap((spawn) => [...reachableFrom(map, spawn, quests)]),
    );
    for (const [name, spawn] of map.spawns) {
      if (behindGate(id, name, quests)) continue;
      const reachable = reachableFrom(map, spawn, quests);
      const reaches = shut ? fromAnywhere : reachable;
      for (const warp of map.warps) {
        if (isGated(id, warp, quests)) continue;
        expect(reachable.has(`${warp.x},${warp.y}`), `${name} → ${warp.targetMapId}`).toBe(true);
      }
      for (const interaction of map.interactions) {
        const faceable = DIRECTIONS.some((direction) => {
          const from = neighbor(interaction, direction);
          return reaches.has(`${from.x},${from.y}`);
        });
        expect(faceable, `${name} → ${interaction.textKey}`).toBe(true);
      }
      for (const spot of map.gatherSpots) {
        const faceable = DIRECTIONS.some((direction) => {
          const from = neighbor(spot, direction);
          return reaches.has(`${from.x},${from.y}`);
        });
        expect(faceable, `${name} → ${spot.id}`).toBe(true);
      }
    }
  });

  it("gives every habitat an area with grass to meet its creatures in", () => {
    for (const [tableId, table] of Object.entries(ENCOUNTER_TABLES)) {
      const users = [...maps.values()].filter((map) => map.encounterTableId === tableId);
      for (const habitat of Object.keys("habitats" in table ? table.habitats : {})) {
        const grassy = users.some((map) =>
          map.areas.some((area) => area.name === habitat && hasGrass(map, area)),
        );
        expect(grassy, `${tableId}: ${habitat}`).toBe(true);
      }
    }
  });

  it("never shows a character in two places at once", () => {
    const placements = [...maps.values()].flatMap((map) => map.characters);
    const handOver = (from: MapCharacter, to: MapCharacter): boolean =>
      from.leavesAfter !== null && from.leavesAfter === to.appearsAfter;
    placements.forEach((placement, i) => {
      for (const other of placements.slice(i + 1)) {
        if (other.id !== placement.id) continue;
        const where = `${placement.id} at ${placement.x},${placement.y} and ${other.x},${other.y}`;
        expect(handOver(placement, other) || handOver(other, placement), where).toBe(true);
      }
    });
  });

  it.each(GATHER_NODES.map((node) => node.id))("places %s somewhere in the world", (id) => {
    const placed = [...maps.values()].some((map) => map.gatherSpots.some((s) => s.nodeId === id));
    expect(placed, id).toBe(true);
  });

  it.each(SET_BATTLES.map((setBattle) => setBattle.id))(
    "places %s once, where it can be faced without cutting off any exit",
    (id) => {
      const placed = [...maps.values()].filter((map) => map.setBattles.some((s) => s.id === id));
      expect(placed, id).toHaveLength(1);
      const map = placed[0];
      if (map === undefined) return;
      const waiting = new Set([id]);
      const quests = STORY_POINTS[1][1];
      for (const [name, spawn] of map.spawns) {
        const reachable = reachableFrom(map, spawn, quests, waiting);
        for (const warp of map.warps) {
          expect(reachable.has(`${warp.x},${warp.y}`), `${name} → ${warp.targetMapId}`).toBe(true);
        }
        const faceable = [...reachable].some((key) => {
          const [x = -1, y = -1] = key.split(",").map(Number);
          return DIRECTIONS.some((direction) => facedSetBattle(map, { x, y }, direction, waiting));
        });
        expect(faceable, `${name} → ${id}`).toBe(true);
      }
    },
  );

  it.each(STORY_GATES)("keeps $mapId shut to $to until $opensAfter", (gate) => {
    const map = maps.get(gate.mapId);
    expect(map, gate.mapId).toBeDefined();
    if (map === undefined) return;
    const exits = map.warps.filter((warp) => warp.targetMapId === gate.to);
    expect(exits.length, gate.to).toBeGreaterThan(0);
    const allBut = storyAfter(QUESTS.map((q) => q.id).filter((q) => q !== gate.opensAfter));
    for (const [name, spawn] of map.spawns) {
      if (behindGate(gate.mapId, name, allBut)) continue;
      const before = reachableFrom(map, spawn, allBut);
      const after = reachableFrom(map, spawn, STORY_POINTS[1][1]);
      for (const exit of exits) {
        expect(before.has(`${exit.x},${exit.y}`), `${name} before`).toBe(false);
        expect(after.has(`${exit.x},${exit.y}`), `${name} after`).toBe(true);
      }
    }
  });
});
