import { defineSpecies } from "./define";

export const volaticotherium = defineSpecies({
  id: "volaticotherium",
  dexNumber: 131,
  name: "Volaticotherium",
  types: ["sky", "predator"],
  adultStats: { hp: 50, attack: 72, defense: 42, speed: 112, stamina: 74 },
  growsAt: [13, 29],
  catchRate: 0.45,
  xpYield: 50,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [9, "talon-dive"],
    [14, "raking-bite"],
    [19, "updraft-strike"],
    [25, "rending-claw"],
    [31, "gale-wing"],
    [39, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: null, fromMa: 164, toMa: 158 },
    size: { kind: "length", meters: 0.3 },
    weightKg: 0.07,
  },
  text: {
    en: {
      meaning: "Flying beast",
      description:
        "Sleeps through the day in a hollow trunk. At night it leaps from the treetops with its legs flung wide and glides after moths, chittering to the others as it goes.",
      funFact:
        "The furry skin between its legs is still visible in the stone, hair by hair. When it was found in China in 2006, it pushed back the oldest known gliding mammal by at least 70 million years.",
    },
    fr: {
      meaning: "Bête volante",
      description:
        "Dort le jour dans un tronc creux. La nuit, il saute de la cime des arbres, les pattes grandes ouvertes, et plane derrière les papillons de nuit en appelant les autres.",
      funFact:
        "La peau poilue tendue entre ses pattes se voit encore dans la pierre, poil par poil. Quand il a été découvert en Chine en 2006, il a reculé d'au moins 70 millions d'années l'âge du plus ancien mammifère planeur connu.",
    },
  },
});
