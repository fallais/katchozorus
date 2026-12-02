import { defineSpecies } from "./define";

export const edmontosaurus = defineSpecies({
  id: "edmontosaurus",
  dexNumber: 82,
  name: "Edmontosaurus",
  types: ["herbivore", "iceAge"],
  adultStats: { hp: 100, attack: 70, defense: 80, speed: 80, stamina: 100 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 80,
  learnset: [
    [1, "horn-jab"],
    [1, "frost-nip"],
    [10, "fern-whip"],
    [16, "herd-charge"],
    [22, "hailstone-hurl"],
    [28, "crest-slam"],
    [36, "stampede"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 73, toMa: 66 },
    size: { kind: "length", meters: 12 },
    weightKg: 4000,
  },
  text: {
    en: {
      meaning: "Edmonton lizard",
      description:
        "Travels in long herds even through dark polar winters, grinding twigs and conifer needles with hundreds of tightly packed teeth.",
      funFact:
        "An exceptional fossil with preserved skin revealed a soft, fleshy comb on top of its head, a little like a rooster's.",
    },
    fr: {
      meaning: "Lézard d'Edmonton",
      description:
        "Voyage en longs troupeaux jusque dans la nuit des hivers polaires et broie brindilles et aiguilles de conifères avec des centaines de dents serrées.",
      funFact:
        "Un fossile exceptionnel à la peau préservée a révélé une crête de chair molle sur le dessus de sa tête, un peu comme celle d'un coq.",
    },
  },
});
