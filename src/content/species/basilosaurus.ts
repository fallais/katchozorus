import { defineSpecies } from "./define";

export const basilosaurus = defineSpecies({
  id: "basilosaurus",
  dexNumber: 97,
  name: "Basilosaurus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 100, attack: 110, defense: 70, speed: 90, stamina: 95 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "riptide"],
    [24, "lunging-bite"],
    [34, "tidal-crush"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "eocene", part: "late", fromMa: 41.3, toMa: 33.9 },
    size: { kind: "length", meters: 18 },
    weightKg: 6000,
  },
  text: {
    en: {
      meaning: "King lizard",
      description:
        "Ripples through warm coastal seas like a giant eel, then crushes passing sharks and dolphins in its saw-toothed jaws.",
      funFact:
        "Its discoverer named it a lizard in 1834, believing the huge bones came from a sea reptile. It was in fact an early whale.",
    },
    fr: {
      meaning: "Lézard roi",
      description:
        "Ondule dans les mers chaudes comme une anguille géante, puis broie requins et dauphins entre ses mâchoires en scie.",
      funFact:
        "Son découvreur l'a nommé « lézard » en 1834, croyant ses os ceux d'un reptile marin. C'était en réalité une baleine primitive.",
    },
  },
});
