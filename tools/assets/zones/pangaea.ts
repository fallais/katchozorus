import type { WildBlueprint } from "./wilds";
import { canvasOf, crossing } from "./zone";
import { ZoneBuilder } from "./ZoneBuilder";

/** The world ocean west of the Reach, shoaling where the Reach's river runs out to it. */
function panthalassa(): WildBlueprint {
  const id = "panthalassa";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 48);
  const river = crossing(zone, id, "panthalassa-reach", "river");
  zone
    .blob([river.at, 0], [14, 5], "shallows", { roughness: 0.3 })
    .blob([20, 24], [4, 2], "shallows", { roughness: 0.3 });
  return { id, ground: "sand", tiles: zone.rows() };
}

/** A dried lake bed south of Redbed, where its river sinks into the salt. */
function saltPans(): WildBlueprint {
  const id = "salt-pans";
  const zone = new ZoneBuilder(...canvasOf(id), "salt-crust", 49);
  const river = crossing(zone, id, "redbed-flats", "river");
  zone
    .blob([70, 30], [14, 9], "dune", { roughness: 0.4 })
    .blob([12, 34], [10, 7], "dune", { roughness: 0.4 })
    .blob([river.at + 2, 9], [6, 3], "mud", { roughness: 0.4 })
    .trail([river.beyond, river.inward(5)], { tile: "water", radius: 1.1 })
    .scatter("sandstone-boulder", { on: ["dune"], density: 0.02 });
  return { id, ground: "dune", tiles: zone.rows() };
}

/** The warm Tethys, open sea east of the shallows. */
function tethysSea(): WildBlueprint {
  const id = "tethys-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 50)
    .blob([0, 0], [22, 10], "shallows", { roughness: 0.3 })
    .blob([50, 46], [7, 4], "shallows", { roughness: 0.3 })
    .blob([50, 46], [3, 2], "sand", { roughness: 0.2 })
    .scatter("palm-base", { on: ["sand"], density: 0.2, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

export function pangaeaWilds(): readonly WildBlueprint[] {
  return [panthalassa(), saltPans(), tethysSea()];
}
