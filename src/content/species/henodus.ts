import { defineSpecies } from "./define";

export const henodus = defineSpecies({
  id: "henodus",
  dexNumber: 142,
  name: "Henodus",
  types: ["armored", "swamp"],
  adultStats: { hp: 110, attack: 70, defense: 125, speed: 40, stamina: 105 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 98,
  learnset: [
    [1, "plate-bash"],
    [1, "mud-fling"],
    [10, "peat-toss"],
    [16, "scute-ram"],
    [22, "mire-grip"],
    [30, "club-swing"],
    [38, "bog-surge"],
    [46, "fortress-slam"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 235, toMa: 228 },
    size: { kind: "length", meters: 1 },
    weightKg: 60,
  },
  text: {
    en: {
      meaning: "Single tooth",
      description:
        "Grazes the beds of warm lagoons under a shell wider than it is long, and pulls its head in at the first shadow.",
      funFact:
        "It had only two teeth. Its square jaws may have been lined with bristles instead, for straining food out of the mud.",
    },
    fr: {
      meaning: "Dent unique",
      description:
        "Broute le fond des lagunes chaudes sous une carapace plus large que longue, et rentre la tête à la première ombre.",
      funFact:
        "Il n'avait que deux dents. Ses mâchoires carrées étaient peut-être garnies de soies, pour filtrer sa nourriture dans la vase.",
    },
  },
});
