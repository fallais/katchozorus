import { defineSpecies } from "./define";

export const megalosaurus = defineSpecies({
  id: "megalosaurus",
  dexNumber: 53,
  name: "Megalosaurus",
  types: ["predator"],
  adultStats: { hp: 95, attack: 115, defense: 80, speed: 75, stamina: 95 },
  growsAt: [22, 40],
  catchRate: 0.1,
  xpYield: 110,
  learnset: [
    [1, "snap-jaw"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [28, "club-swing"],
    [34, "pack-ambush"],
    [48, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 168, toMa: 165 },
    size: { kind: "length", meters: 6 },
    weightKg: 700,
  },
  text: {
    en: {
      meaning: "Great lizard",
      description:
        "Stomps through lagoon forests on heavy legs, gripping prey with its three-fingered hands before a crushing bite.",
      funFact:
        "Named by William Buckland in 1824, Megalosaurus was the very first non-bird dinosaur to receive a scientific name.",
    },
    fr: {
      meaning: "Grand lézard",
      description:
        "Arpente les forêts des lagunes d'un pas lourd, agrippe ses proies de ses mains à trois doigts, puis les broie d'une morsure.",
      funFact:
        "Nommé par William Buckland en 1824, Megalosaurus fut le tout premier dinosaure non aviaire à recevoir un nom scientifique.",
    },
  },
});
