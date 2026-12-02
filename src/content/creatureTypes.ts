import type { CreatureType } from "@/domain/creature/creatureType";
import type { Localized } from "@/domain/shared/language";

export const CREATURE_TYPE_NAMES: Readonly<Record<CreatureType, Localized<string>>> = {
  predator: { en: "Predator", fr: "Prédateur" },
  herbivore: { en: "Herbivore", fr: "Herbivore" },
  armored: { en: "Armored", fr: "Cuirassé" },
  sky: { en: "Sky", fr: "Ciel" },
  aquatic: { en: "Aquatic", fr: "Aquatique" },
  volcanic: { en: "Volcanic", fr: "Volcanique" },
  swamp: { en: "Swamp", fr: "Marais" },
  iceAge: { en: "Ice Age", fr: "Glaciaire" },
};
