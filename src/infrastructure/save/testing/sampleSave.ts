import { getSpecies } from "@/content/catalog";
import { createCreature } from "@/domain/creature/creature";
import type { SaveData } from "@/domain/save/saveData";

/** A save that passes every check of the save codec. */
export function sampleSave(overrides: Partial<SaveData> = {}): SaveData {
  return {
    savedAt: 1_764_000_000_000,
    playtimeMs: 60_000,
    player: {
      name: "Ari",
      trainerId: "t-1",
      mapId: "verdant-hollow",
      x: 28,
      y: 31,
      facing: "down",
    },
    continents: ["laurasia"],
    party: [
      createCreature({
        uid: "c-1",
        species: getSpecies("baryonyx"),
        level: 5,
        originalTrainerId: "t-1",
      }),
    ],
    storage: [],
    dex: { seen: ["baryonyx"], caught: ["baryonyx"], fossils: {} },
    inventory: { "amber-lure": 5 },
    money: 500,
    badges: [],
    flags: {},
    quests: {},
    professions: { herbalism: 0, mining: 0, digging: 0 },
    professionCaps: { herbalism: 10, mining: 10, digging: 10 },
    gathered: {},
    linkedRest: null,
    daily: { day: 0, taken: {} },
    ...overrides,
  };
}
