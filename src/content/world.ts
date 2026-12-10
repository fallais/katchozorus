import { createContinent, createWorld, type Region } from "@/domain/world/continent";
import type { Theme } from "./themes";

export interface ContentRegion extends Region {
  readonly theme: Theme;
}

const region = (definition: ContentRegion): ContentRegion => definition;

/**
 * The home continent, where the journey starts. Each region is placed so the trail leaving one map
 * meets the trail entering its neighbour; a test checks this against the shipped maps.
 */
const LAURASIA = createContinent({
  id: "laurasia",
  name: "Laurasia",
  period: "jurassic",
  regions: [
    region({
      mapId: "saltreef-coast",
      name: "Saltreef Coast",
      theme: "shore",
      interiors: [],
      x: 0,
      y: 2,
      width: 56,
      height: 44,
    }),
    region({
      mapId: "tidewalk-isle",
      name: "Tidewalk Isle",
      theme: "shore",
      interiors: [],
      x: 0,
      y: 46,
      width: 54,
      height: 40,
    }),
    region({
      mapId: "mirefen",
      name: "Mirefen",
      theme: "marsh",
      interiors: [],
      x: 56,
      y: 4,
      width: 60,
      height: 44,
    }),
    region({
      mapId: "redcrag-badlands",
      name: "Redcrag Badlands",
      theme: "badlands",
      interiors: [],
      x: 116,
      y: 0,
      width: 68,
      height: 48,
    }),
    region({
      mapId: "verdant-hollow",
      name: "Verdant Hollow",
      theme: "jungle",
      interiors: [{ mapId: "fernhollow-cave", entrance: { x: 45, y: 28 } }],
      x: 54,
      y: 48,
      width: 64,
      height: 44,
    }),
    region({
      mapId: "longneck-plains",
      name: "Longneck Plains",
      theme: "plains",
      interiors: [],
      x: 118,
      y: 48,
      width: 66,
      height: 44,
    }),
    region({
      mapId: "lastwater-basin",
      name: "Lastwater Basin",
      theme: "plains",
      interiors: [],
      x: 118,
      y: 92,
      width: 64,
      height: 44,
    }),
    region({
      mapId: "greypine-heights",
      name: "Greypine Heights",
      theme: "highland",
      interiors: [],
      x: 184,
      y: 40,
      width: 60,
      height: 48,
    }),
    region({
      mapId: "ashmere-woods",
      name: "Ashmere Woods",
      theme: "highland",
      interiors: [],
      x: 244,
      y: 40,
      width: 56,
      height: 44,
    }),
    region({
      mapId: "emberstrand",
      name: "Emberstrand",
      theme: "shore",
      interiors: [],
      x: 244,
      y: 84,
      width: 56,
      height: 44,
    }),
    region({
      mapId: "stillwater-lagoon",
      name: "Stillwater Lagoon",
      theme: "shore",
      interiors: [],
      x: 184,
      y: 0,
      width: 60,
      height: 40,
    }),
  ],
});

export const WORLD = createWorld([LAURASIA]);

export const REGIONS: readonly ContentRegion[] = WORLD.continents.flatMap(
  (continent) => continent.regions,
);
