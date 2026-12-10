import { describe, expect, it } from "vitest";
import { WORLD } from "../../../src/content/world";
import { crossingsOf, type MapCrossing } from "../../../src/domain/world/continent";
import type { TileName } from "../tileset";
import { ZONES } from "./index";
import { WILDS } from "./wilds";

const WATER: ReadonlySet<TileName> = new Set(["water", "shallows"]);

const tiles = (id: string): readonly (readonly TileName[])[] | undefined =>
  ZONES.find((zone) => zone.id === id)?.tiles ?? WILDS.find((wild) => wild.id === id)?.tiles;

/** The tile on the zone's own edge where the crossing passes. */
function edgeTile(rows: readonly (readonly TileName[])[], crossing: MapCrossing): TileName {
  const height = rows.length;
  const width = rows[0]?.length ?? 0;
  const cells: Readonly<Record<MapCrossing["edge"], readonly [number, number]>> = {
    north: [crossing.at, 0],
    south: [crossing.at, height - 1],
    west: [0, crossing.at],
    east: [width - 1, crossing.at],
  };
  const [x, y] = cells[crossing.edge];
  const tile = rows[y]?.[x];
  if (tile === undefined) throw new Error(`No tile at ${x},${y}`);
  return tile;
}

describe.each(WORLD.continents.map((continent) => [continent.id, continent] as const))(
  "%s",
  (_, continent) => {
    const ids = [
      ...continent.regions.map((region) => region.mapId),
      ...continent.wilds.map((wild) => wild.id),
    ];

    it("draws every wild at its size on the grid", () => {
      for (const wild of continent.wilds) {
        const rows = WILDS.find((blueprint) => blueprint.id === wild.id)?.tiles;
        expect(rows, wild.id).toBeDefined();
        expect([rows?.[0]?.length, rows?.length], wild.id).toEqual([wild.width, wild.height]);
      }
    });

    it.each(ids)("lets %s's rivers flow on across its edges", (id) => {
      const rows = tiles(id);
      expect(rows, id).toBeDefined();
      if (rows === undefined) return;
      for (const crossing of crossingsOf(continent, id).filter((c) => c.kind === "river")) {
        expect(WATER.has(edgeTile(rows, crossing)), `${id} → ${crossing.neighbour}`).toBe(true);
      }
    });

    it.each(continent.regions.map((region) => region.mapId))(
      "puts %s's ways out on its trail crossings",
      (id) => {
        const zone = ZONES.find((candidate) => candidate.id === id);
        expect(zone, id).toBeDefined();
        const crossings = crossingsOf(continent, id).filter((c) => c.kind === "trail");
        const leaving = zone?.warps.filter((warp) =>
          crossings.some((crossing) => crossing.neighbour === warp.targetMap),
        );
        expect(leaving?.length, id).toBe(crossings.length);
        for (const crossing of crossings) {
          const warp = zone?.warps.find((candidate) => candidate.targetMap === crossing.neighbour);
          expect(warp, `${id} → ${crossing.neighbour}`).toBeDefined();
          if (warp === undefined) continue;
          const vertical = crossing.edge === "west" || crossing.edge === "east";
          const start = vertical ? warp.y : warp.x;
          const size = vertical ? warp.height : warp.width;
          expect(crossing.at, `${id} → ${crossing.neighbour}`).toBeGreaterThanOrEqual(start);
          expect(crossing.at, `${id} → ${crossing.neighbour}`).toBeLessThan(start + size);
        }
      },
    );
  },
);
