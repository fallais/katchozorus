import { defineSpecies } from "./define";

export const scelidosaurus = defineSpecies({
  id: "scelidosaurus",
  dexNumber: 49,
  name: "Scelidosaurus",
  types: ["armored", "herbivore"],
  adultStats: { hp: 70, attack: 55, defense: 95, speed: 50, stamina: 80 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 50,
  learnset: [
    [1, "plate-bash"],
    [1, "horn-jab"],
    [9, "scute-ram"],
    [12, "fern-whip"],
    [17, "club-swing"],
    [24, "fortress-slam"],
    [34, "spiked-roll"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 193, toMa: 190 },
    size: { kind: "length", meters: 4 },
    weightKg: 270,
  },
  text: {
    en: {
      meaning: "Limb lizard",
      description:
        "Plods along coastal forests nibbling low shoots, trusting the rows of bony studs on its back to turn away bites.",
      funFact:
        "Found on the coast of Dorset, England, and described by Richard Owen in 1861, it was one of the first nearly complete dinosaur skeletons ever discovered.",
    },
    fr: {
      meaning: "Lézard aux membres",
      description:
        "Avance lourdement dans les forêts côtières en grignotant les jeunes pousses, protégé par les rangées de bosses osseuses de son dos.",
      funFact:
        "Découvert sur la côte du Dorset, en Angleterre, et décrit par Richard Owen en 1861, c'est l'un des premiers squelettes de dinosaure presque complets jamais trouvés.",
    },
  },
});
