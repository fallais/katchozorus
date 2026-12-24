import { defineSpecies } from "./define";

export const parasaurolophus = defineSpecies({
  id: "parasaurolophus",
  dexNumber: 3,
  name: "Parasaurolophus",
  types: ["swamp", "herbivore"],
  adultStats: { hp: 95, attack: 75, defense: 80, speed: 80, stamina: 90 },
  growsAt: [16, 34],
  catchRate: 0.12,
  xpYield: 64,
  learnset: [
    [1, "horn-jab"],
    [1, "mud-fling"],
    [10, "reed-lash"],
    [13, "crest-call"],
    [16, "herd-charge"],
    [28, "bog-surge"],
    [40, "stampede"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 76, toMa: 73 },
    size: { kind: "length", meters: 9.5 },
    weightKg: 2500,
  },
  text: {
    en: {
      meaning: "Near crested lizard",
      description:
        "Herds gather in misty floodplains, calling to each other with deep notes that carry across the marsh.",
      funFact:
        "Its hollow crest held air tubes over a metre long. Computer models suggest it could make deep, booming calls, a bit like a trombone.",
    },
    fr: {
      meaning: "Presque lézard à crête",
      description:
        "Les troupeaux se rassemblent dans les plaines brumeuses et s'appellent avec des notes graves qui portent loin sur le marais.",
      funFact:
        "Sa crête creuse abritait des conduits d'air de plus d'un mètre. Des modèles informatiques suggèrent qu'elle produisait des sons graves, un peu comme un trombone.",
    },
  },
});
