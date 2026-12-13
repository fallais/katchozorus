import { defineSpecies } from "./define";

export const cymbospondylus = defineSpecies({
  id: "cymbospondylus",
  dexNumber: 144,
  name: "Cymbospondylus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 115, attack: 120, defense: 75, speed: 85, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.1,
  xpYield: 118,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "raking-bite"],
    [22, "riptide"],
    [30, "lunging-bite"],
    [38, "tidal-crush"],
    [48, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 246, toMa: 237 },
    size: { kind: "length", meters: 10 },
    weightKg: 3000,
  },
  text: {
    en: {
      meaning: "Boat vertebra",
      description:
        "A long, whip-tailed swimmer with no fin on its back and a snout full of sharp teeth. It waits at the mouths of bays for the young of bigger sea creatures.",
      funFact:
        "One kind, found in Nevada, grew as long as a sperm whale only about three million years after the first ichthyosaurs took to the sea.",
    },
    fr: {
      meaning: "Vertèbre en barque",
      description:
        "Un long nageur à la queue en fouet, sans nageoire sur le dos, au museau plein de dents pointues. Il attend à l'entrée des baies les petits des grandes bêtes de la mer.",
      funFact:
        "Une espèce trouvée au Nevada atteignait la longueur d'un cachalot, environ trois millions d'années seulement après que les premiers ichthyosaures ont pris la mer.",
    },
  },
});
