import type { WildBlueprint } from "./wilds";
import { canvasOf } from "./zone";
import { ZoneBuilder } from "./ZoneBuilder";

/** Ice as deep as hills, north-west of the steppe, with nothing alive on it. */
function iceSheet(): WildBlueprint {
  const id = "ice-sheet";
  const zone = new ZoneBuilder(...canvasOf(id), "snow", 74)
    .border("ice-cliff", 1, 3)
    .blob([24, 16], [12, 3], "ice-cliff", { roughness: 0.5 })
    .blob([58, 28], [16, 3], "ice-cliff", { roughness: 0.5 })
    .blob([40, 38], [9, 2], "ice-cliff", { roughness: 0.5 })
    .scatter("snow-boulder", { on: ["snow"], density: 0.01 });
  return { id, ground: "snow", tiles: zone.rows() };
}

/** Closed woods between the swamp and the ice, thinning to snow in the north. */
function farWoods(): WildBlueprint {
  const id = "far-woods";
  const zone = new ZoneBuilder(...canvasOf(id), "grass", 75)
    .blob([22, 2], [26, 9], "snow", { roughness: 0.3 })
    .scatter("snow-pine-base", { on: ["snow"], density: 0.3, clearance: 0 })
    .scatter("tree-base", { on: ["grass"], density: 0.45, clearance: 0 });
  return { id, ground: "grass", tiles: zone.rows() };
}

/** Hills of dust the wind blows off the ice, east of the Longgrass. */
function dustHills(): WildBlueprint {
  const id = "dust-hills";
  const zone = new ZoneBuilder(...canvasOf(id), "clay", 76)
    .blob([22, 2], [26, 6], "snow", { roughness: 0.3 })
    .blob([16, 24], [12, 7], "dry-grass", { only: ["clay"] })
    .blob([34, 34], [7, 4], "rock-wall", { roughness: 0.4 })
    .scatter("clay-boulder", { on: ["clay"], density: 0.02 });
  return { id, ground: "clay", tiles: zone.rows() };
}

/** The warm sea the whales went back to. */
function whaleSea(): WildBlueprint {
  const id = "whale-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 77)
    .blob([30, 0], [44, 5], "shallows", { roughness: 0.3 })
    .blob([30, 0], [36, 3], "sand", { roughness: 0.3 })
    .blob([62, 26], [7, 4], "shallows", { roughness: 0.3 })
    .blob([62, 26], [3, 1.6], "sand", { roughness: 0.2 })
    .scatter("palm-base", { on: ["sand"], density: 0.06, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

export function beringiaWilds(): readonly WildBlueprint[] {
  return [iceSheet(), farWoods(), dustHills(), whaleSea()];
}
