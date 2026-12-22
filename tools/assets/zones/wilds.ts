import type { TileName } from "../tileset";
import { canvasOf, crossing } from "./zone";
import { pangaeaWilds } from "./pangaea";
import { laramidiaWilds } from "./laramidia";
import { beringiaWilds } from "./beringia";
import { laurussiaWilds } from "./laurussia";
import { ZoneBuilder } from "./ZoneBuilder";

/** Land the player never enters, drawn only so the continent's map is whole. */
export interface WildBlueprint {
  readonly id: string;
  /** Ground drawn under the overhead parts of tall plants. */
  readonly ground: TileName;
  readonly tiles: readonly (readonly TileName[])[];
}

/** Bare granite heights north of Ashmere Woods, with pines in the sheltered folds. */
function northernPeaks(): WildBlueprint {
  const id = "northern-peaks";
  const zone = new ZoneBuilder(...canvasOf(id), "granite", 21)
    .blob([20, 30], [16, 9], "needles", { roughness: 0.4 })
    .blob([62, 16], [12, 7], "needles", { roughness: 0.4 })
    .blob([44, 40], [30, 6], "ashen-needles", { roughness: 0.3 })
    .blob([70, 34], [6, 4], "greyfall", { only: ["granite", "ashen-needles"] })
    .scatter("pine-base", { on: ["needles"], density: 0.35, clearance: 0 })
    .scatter("ashen-pine-base", { on: ["ashen-needles"], density: 0.4, clearance: 0 })
    .scatter("granite-boulder", { on: ["granite"], density: 0.08, clearance: 0 });
  return { id, ground: "needles", tiles: zone.rows() };
}

/** Open sea south of Tidewalk Isle, shoaling to a strip of sand under the Hollow's forest. */
function southernSea(): WildBlueprint {
  const id = "southern-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 22)
    .blob([92, 22], [14, 30], "shallows", { roughness: 0.2 })
    .blob([94, 22], [9, 30], "sand", { roughness: 0.2 })
    .blob([30, 14], [5, 2], "shallows", { roughness: 0.3 })
    .blob([58, 30], [4, 2], "shallows", { roughness: 0.3 })
    .blob([58, 30], [1.5, 0.8], "sand", { roughness: 0.2 })
    .scatter("palm-base", { on: ["sand"], density: 0.08, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/**
 * Cracked clay between the dry basin and the black beaches. Greypine's river runs in from the
 * north and sinks into mud before it gets far.
 */
function dryFlats(): WildBlueprint {
  const id = "dry-flats";
  const zone = new ZoneBuilder(...canvasOf(id), "clay", 23);
  const river = crossing(zone, id, "greypine-heights", "river");
  zone
    .blob([96, 26], [16, 30], "black-sand", { roughness: 0.3 })
    .blob([30, 26], [12, 6], "dry-grass", { only: ["clay"] })
    .blob([62, 34], [9, 4], "dry-grass", { only: ["clay"] })
    .blob([river.at + 3, 15], [7, 4], "mud", { roughness: 0.4 })
    .trail([river.beyond, river.inward(4), [river.at + 2, 11]], { tile: "water", radius: 1.1 })
    .scatter("dead-tree-base", { on: ["clay", "dry-grass"], density: 0.03 })
    .scatter("clay-boulder", { on: ["clay"], density: 0.01 })
    .scatter("black-sand-boulder", { on: ["black-sand"], density: 0.02 })
    .scatter("black-sand-tufts", { on: ["black-sand"], density: 0.06, clearance: 0 });
  return { id, ground: "clay", tiles: zone.rows() };
}

export const WILDS: readonly WildBlueprint[] = [
  northernPeaks(),
  southernSea(),
  dryFlats(),
  ...pangaeaWilds(),
  ...laramidiaWilds(),
  ...beringiaWilds(),
  ...laurussiaWilds(),
];
