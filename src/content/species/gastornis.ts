import { defineSpecies } from "./define";

export const gastornis = defineSpecies({
  id: "gastornis",
  dexNumber: 95,
  name: "Gastornis",
  types: ["herbivore"],
  adultStats: { hp: 95, attack: 95, defense: 75, speed: 70, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 76,
  learnset: [
    [1, "horn-jab"],
    [10, "fern-whip"],
    [13, "raking-bite"],
    [16, "herd-charge"],
    [24, "crest-slam"],
    [34, "stampede"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "eocene", part: null, fromMa: 56, toMa: 45 },
    size: { kind: "length", meters: 2 },
    weightKg: 175,
  },
  text: {
    en: {
      meaning: "Gaston's bird",
      description:
        "Strides through humid forests cracking tough nuts and seeds with its enormous beak, and squawks loudly at anything that comes too near.",
      funFact:
        "It is named after Gaston Planté, who found its first fossils near Paris as a student in 1855 and later invented the rechargeable lead-acid battery.",
    },
    fr: {
      meaning: "Oiseau de Gaston",
      description:
        "Arpente les forêts humides en cassant noix et graines dures de son énorme bec, et crie fort contre tout ce qui approche de trop près.",
      funFact:
        "Son nom honore Gaston Planté, qui découvrit ses premiers fossiles près de Paris en 1855, étant étudiant, puis inventa la batterie au plomb rechargeable.",
    },
  },
});
