import type { WildBlueprint } from "./wilds";
import { canvasOf } from "./zone";
import { ZoneBuilder } from "./ZoneBuilder";

/** The ocean that closed when Laurussia came together, with a few bare islands still standing in it. */
function iapetusSea(): WildBlueprint {
  const id = "iapetus-sea";
  const zone = new ZoneBuilder(...canvasOf(id), "water", 84)
    .blob([86, 22], [9, 24], "shallows", { roughness: 0.3 })
    .blob([30, 18], [10, 5], "shallows", { roughness: 0.3 })
    .blob([30, 18], [6, 2.6], "sand", { roughness: 0.3 })
    .blob([58, 32], [7, 3.5], "shallows", { roughness: 0.3 })
    .blob([58, 32], [3, 1.4], "sand", { roughness: 0.3 })
    .scatter("sand-boulder", { on: ["sand"], density: 0.08, clearance: 0 })
    .scatter("sponges", { on: ["shallows"], density: 0.05, clearance: 0 });
  return { id, ground: "sand", tiles: zone.rows() };
}

export function laurussiaWilds(): readonly WildBlueprint[] {
  return [iapetusSea()];
}
