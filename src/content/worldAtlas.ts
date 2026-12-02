import { createAtlas } from "@/domain/world/atlas";

/**
 * The first continent. Each zone is placed so the trail leaving one map meets the trail entering
 * its neighbour; a test checks this against the shipped maps.
 */
export const WORLD_ATLAS = createAtlas([
  { mapId: "saltreef-coast", name: "Saltreef Coast", x: 0, y: 2, width: 56, height: 44 },
  { mapId: "mirefen", name: "Mirefen", x: 56, y: 4, width: 60, height: 44 },
  { mapId: "redcrag-badlands", name: "Redcrag Badlands", x: 116, y: 0, width: 68, height: 48 },
  { mapId: "verdant-hollow", name: "Verdant Hollow", x: 54, y: 48, width: 64, height: 44 },
]);
