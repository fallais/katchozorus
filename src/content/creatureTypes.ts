import type { CreatureType } from "@/domain/creature/creatureType";

export const CREATURE_TYPE_NAMES: Readonly<Record<CreatureType, string>> = {
  predator: "Predator",
  herbivore: "Herbivore",
  armored: "Armored",
  sky: "Sky",
  aquatic: "Aquatic",
  volcanic: "Volcanic",
  swamp: "Swamp",
  iceAge: "Ice Age",
};
