import { defineSpecies } from "./define";

export const xiphactinus = defineSpecies({
  id: "xiphactinus",
  dexNumber: 93,
  name: "Xiphactinus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 80, attack: 105, defense: 60, speed: 105, stamina: 70 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 80,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "riptide"],
    [20, "rending-claw"],
    [26, "undertow"],
    [34, "tidal-crush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 90, toMa: 66 },
    size: { kind: "length", meters: 5.5 },
    weightKg: 450,
  },
  text: {
    en: {
      meaning: "Sword ray",
      description:
        "Charges through shoals at full speed with its fanged jaw gaping, swallowing fish almost half its own length in one gulp.",
      funFact:
        "A famous fossil in Kansas shows a 4 m Xiphactinus with a nearly 2 m fish inside its belly. It probably died soon after swallowing such a large meal.",
    },
    fr: {
      meaning: "Rayon en épée",
      description:
        "Fonce à pleine vitesse dans les bancs, la gueule béante hérissée de crocs, et avale d'un coup des poissons presque moitié moins longs que lui.",
      funFact:
        "Un célèbre fossile du Kansas montre un Xiphactinus de 4 m avec un poisson de près de 2 m dans le ventre. Il serait mort peu après avoir avalé ce trop gros repas.",
    },
  },
});
