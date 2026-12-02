import { defineSpecies } from "./define";

export const microraptor = defineSpecies({
  id: "microraptor",
  dexNumber: 67,
  name: "Microraptor",
  types: ["sky", "predator"],
  adultStats: { hp: 50, attack: 75, defense: 45, speed: 115, stamina: 70 },
  growsAt: [14, 30],
  catchRate: 0.4,
  xpYield: 52,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [9, "talon-dive"],
    [12, "raking-bite"],
    [18, "updraft-strike"],
    [26, "gale-wing"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 125, toMa: 120 },
    size: { kind: "length", meters: 0.8 },
    weightKg: 1,
  },
  text: {
    en: {
      meaning: "Small thief",
      description:
        "Glides from branch to branch on four feathered wings, then drops silently onto lizards and small birds below.",
      funFact:
        "Pigment cells preserved in its feathers show that Microraptor was glossy black with a blue-green sheen, like a modern crow.",
    },
    fr: {
      meaning: "Petit voleur",
      description:
        "Plane de branche en branche sur quatre ailes emplumées, puis fond sans bruit sur les lézards et les petits oiseaux.",
      funFact:
        "Les pigments conservés dans ses plumes montrent que Microraptor était d'un noir brillant aux reflets bleu-vert, comme un corbeau.",
    },
  },
});
