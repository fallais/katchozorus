import { defineSpecies } from "./define";

export const lourinhanosaurus = defineSpecies({
  id: "lourinhanosaurus",
  dexNumber: 133,
  name: "Lourinhanosaurus",
  types: ["predator"],
  adultStats: { hp: 80, attack: 105, defense: 65, speed: 100, stamina: 85 },
  growsAt: [20, 38],
  catchRate: 0.14,
  xpYield: 95,
  learnset: [
    [1, "snap-jaw"],
    [1, "raking-bite"],
    [12, "rending-claw"],
    [20, "lunging-bite"],
    [30, "pack-ambush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 153, toMa: 148 },
    size: { kind: "length", meters: 4.5 },
    weightKg: 160,
  },
  text: {
    en: {
      meaning: "Lizard from Lourinhã",
      description:
        "The mothers dig one great nest together in warm sand and take turns lying across it. A chick that calls from anywhere along the shore brings every one of them running.",
      funFact:
        "A nest of more than a hundred eggs found near Lourinhã, in Portugal, is thought to be its own. Some of the eggs still held the tiny bones of young that never hatched.",
    },
    fr: {
      meaning: "Lézard de Lourinhã",
      description:
        "Les mères creusent ensemble un grand nid dans le sable chaud et se relaient pour se coucher dessus. Un petit qui appelle, n'importe où sur le rivage, les fait toutes accourir.",
      funFact:
        "Un nid de plus de cent œufs trouvé près de Lourinhã, au Portugal, serait le sien. Certains œufs renfermaient encore les os minuscules de petits qui n'ont jamais éclos.",
    },
  },
});
