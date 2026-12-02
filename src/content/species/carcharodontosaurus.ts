import { defineSpecies } from "./define";

export const carcharodontosaurus = defineSpecies({
  id: "carcharodontosaurus",
  dexNumber: 71,
  name: "Carcharodontosaurus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 105, attack: 125, defense: 80, speed: 75, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.07,
  xpYield: 125,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "raking-bite"],
    [16, "magma-spit"],
    [20, "rending-claw"],
    [26, "lunging-bite"],
    [34, "pyroclast"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 100, toMa: 94 },
    size: { kind: "length", meters: 12 },
    weightKg: 6500,
  },
  text: {
    en: {
      meaning: "Shark-toothed lizard",
      description:
        "Prowls the scorched plains below smoking vents, slicing into giant plant eaters with a long skull full of blade teeth.",
      funFact:
        "Its name comes from the great white shark, Carcharodon: its flat, serrated teeth looked like a shark's to the scientists who named it.",
    },
    fr: {
      meaning: "Lézard à dents de requin",
      description:
        "Rôde dans les plaines brûlées au pied des cratères fumants et taille dans les géants herbivores avec son long crâne aux dents en lame.",
      funFact:
        "Son nom vient du grand requin blanc, Carcharodon : ses dents plates et dentelées rappelaient celles d'un requin à ceux qui l'ont nommé.",
    },
  },
});
