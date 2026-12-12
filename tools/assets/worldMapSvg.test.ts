import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ENCOUNTER_TABLES } from "../../src/content/encounters";
import { WORLD } from "../../src/content/world";
import { worldSvgPath } from "./worldMapPaths";
import { drawWorldMapSvg } from "./worldMapSvg";

const maps = resolve(process.cwd(), "public/assets/maps");

describe("vector world maps", () => {
  it.each(WORLD.continents.map((continent) => [continent.id, continent] as const))(
    "%s matches the shipped maps (run `pnpm assets` after changing the world)",
    (id, continent) => {
      const path = worldSvgPath(id);
      expect(existsSync(path), path).toBe(true);
      expect(readFileSync(path, "utf8")).toBe(drawWorldMapSvg(maps, continent));
    },
  );

  it("names every region, and the wild levels of those with wildlife", () => {
    for (const continent of WORLD.continents) {
      const svg = drawWorldMapSvg(join(maps), continent);
      for (const region of continent.regions) expect(svg).toContain(`>${region.name}</text>`);
      const withWildlife = continent.regions.filter((region) =>
        Object.hasOwn(ENCOUNTER_TABLES, region.mapId),
      );
      expect(svg.match(/>Lv \d+–\d+<\/text>/g) ?? [], continent.id).toHaveLength(
        withWildlife.length,
      );
    }
  });
});
