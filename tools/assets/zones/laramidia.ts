import type { WildBlueprint } from "./wilds";
import { canvasOf } from "./zone";
import { ZoneBuilder } from "./ZoneBuilder";

/** The shallow sea north of the Chalk Coast, pale over the chalk. */
function northernSeaway(): WildBlueprint {
  const id = "northern-seaway";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 68)
    .blob([10, 40], [18, 8], "shallows", { roughness: 0.3 })
    .blob([60, 20], [5, 3], "shallows", { roughness: 0.3 })
    .blob([60, 20], [2, 1.2], "sand", { roughness: 0.2 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** The seaway south of the great river's mouth and the giants' plains. */
function southernSeaway(): WildBlueprint {
  const id = "southern-seaway";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 69)
    .blob([30, 0], [40, 8], "shallows", { roughness: 0.3 })
    .blob([30, 0], [24, 4], "sand", { roughness: 0.3 })
    .blob([130, 24], [6, 3], "shallows", { roughness: 0.3 })
    .scatter("palm-base", { on: ["sand"], density: 0.05, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** Bare red dunes south of the Flaming Cliffs, where nothing grows. */
function sandSea(): WildBlueprint {
  const id = "sand-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "dune", 70)
    .blob([40, 6], [20, 5], "desert-scrub", { only: ["dune"] })
    .blob([70, 30], [6, 4], "sandstone", { roughness: 0.4 })
    .blob([16, 30], [5, 3], "sandstone", { roughness: 0.4 })
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.015 });
  return { id, ground: "dune", tiles: zone.rows() };
}

export function laramidiaWilds(): readonly WildBlueprint[] {
  return [northernSeaway(), southernSeaway(), sandSea()];
}
