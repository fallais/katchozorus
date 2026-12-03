import { defineSpecies } from "./define";

export const anchiornis = defineSpecies({
  id: "anchiornis",
  dexNumber: 117,
  name: "Anchiornis",
  types: ["sky", "predator"],
  adultStats: { hp: 50, attack: 65, defense: 45, speed: 115, stamina: 75 },
  growsAt: [15, 31],
  catchRate: 0.42,
  xpYield: 52,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [10, "talon-dive"],
    [16, "raking-bite"],
    [22, "updraft-strike"],
    [30, "gale-wing"],
    [40, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 161, toMa: 160 },
    size: { kind: "length", meters: 0.34 },
    weightKg: 0.11,
  },
  text: {
    en: {
      meaning: "Near bird",
      description:
        "Glides between the pines on four feathered limbs, flashing its striped wings and red crest to warn rivals off its branch.",
      funFact:
        "In 2010 it became the first dinosaur whose whole colouring was worked out from fossil feathers: grey body, black-and-white wings and a rusty red crest.",
    },
    fr: {
      meaning: "Presque oiseau",
      description:
        "Plane entre les pins sur quatre membres emplumés et fait claquer ses ailes rayées et sa crête rouge pour chasser les rivaux de sa branche.",
      funFact:
        "En 2010, il est devenu le premier dinosaure dont toutes les couleurs ont été retrouvées grâce à ses plumes fossiles : corps gris, ailes noir et blanc et crête rousse.",
    },
  },
});
