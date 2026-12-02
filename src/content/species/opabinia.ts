import { defineSpecies } from "./define";

export const opabinia = defineSpecies({
  id: "opabinia",
  dexNumber: 11,
  name: "Opabinia",
  types: ["aquatic", "swamp"],
  adultStats: { hp: 60, attack: 70, defense: 50, speed: 85, stamina: 80 },
  growsAt: [14, 28],
  catchRate: 0.45,
  xpYield: 48,
  learnset: [
    [1, "fin-swipe"],
    [1, "mud-fling"],
    [9, "brine-spray"],
    [15, "riptide"],
    [20, "reed-lash"],
    [26, "undertow"],
    [33, "mire-grip"],
  ],
  dex: {
    period: { unit: "cambrian", part: "middle", fromMa: 508, toMa: 505 },
    size: { kind: "length", meters: 0.07 },
    weightKg: 0.01,
  },
  text: {
    en: {
      meaning: "From Opabin Pass",
      description:
        "Keeps watch with five stalked eyes while its long nozzle probes the mud and plucks out small prey.",
      funFact:
        "When its five-eyed reconstruction was first shown at a scientific meeting in the 1970s, the audience burst out laughing.",
    },
    fr: {
      meaning: "Du col Opabin",
      description:
        "Surveille les alentours de ses cinq yeux pédonculés pendant que sa longue trompe fouille la vase pour attraper de petites proies.",
      funFact:
        "Quand sa reconstitution à cinq yeux a été présentée pour la première fois lors d'un congrès dans les années 1970, la salle a éclaté de rire.",
    },
  },
});
