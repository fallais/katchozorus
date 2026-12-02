import { defineSpecies } from "./define";

export const yi = defineSpecies({
  id: "yi",
  dexNumber: 55,
  name: "Yi",
  types: ["sky", "predator"],
  adultStats: { hp: 50, attack: 70, defense: 40, speed: 110, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [9, "talon-dive"],
    [14, "raking-bite"],
    [18, "updraft-strike"],
    [24, "gale-wing"],
    [32, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 161, toMa: 159 },
    size: { kind: "wingspan", meters: 0.6 },
    weightKg: 0.38,
  },
  text: {
    en: {
      meaning: "Wing",
      description:
        "Scurries up tree trunks, then spreads its skin wings and glides from branch to branch, snapping up beetles on the way.",
      funFact:
        "Yi has the shortest name of any dinosaur. Its wings were skin stretched from a long rod-like wrist bone, more like a bat's than a bird's.",
    },
    fr: {
      meaning: "Aile",
      description:
        "Grimpe le long des troncs, puis déploie ses ailes de peau et plane de branche en branche en gobant des scarabées.",
      funFact:
        "Yi porte le nom le plus court de tous les dinosaures. Ses ailes de peau étaient tendues par un long os en baguette au poignet, plus proches de celles d'une chauve-souris que d'un oiseau.",
    },
  },
});
