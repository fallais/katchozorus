import { defineSpecies } from "./define";

export const coelurosauravus = defineSpecies({
  id: "coelurosauravus",
  dexNumber: 34,
  name: "Coelurosauravus",
  types: ["sky"],
  adultStats: { hp: 55, attack: 70, defense: 55, speed: 115, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 44,
  learnset: [
    [1, "swoop"],
    [10, "talon-dive"],
    [13, "raking-bite"],
    [16, "updraft-strike"],
    [24, "gale-wing"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "permian", part: "late", fromMa: 259, toMa: 252 },
    size: { kind: "wingspan", meters: 0.3 },
    weightKg: 0.1,
  },
  text: {
    en: {
      meaning: "Hollow lizard's grandfather",
      description:
        "Clings to tree trunks, then leaps and spreads its striped flank wings to glide silently from tree to tree.",
      funFact:
        "Among the oldest known gliding reptiles, its wings were stretched over new rod-like bones, not over ribs as in today's Draco lizards.",
    },
    fr: {
      meaning: "Grand-père du lézard creux",
      description:
        "S'agrippe aux troncs, puis bondit et déploie ses ailes rayées pour planer en silence d'un arbre à l'autre.",
      funFact:
        "Parmi les plus anciens reptiles planeurs, ses ailes reposaient sur de nouveaux os en baguettes, et non sur des côtes comme chez le dragon volant.",
    },
  },
});
