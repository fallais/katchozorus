import { defineSpecies } from "./define";

export const mammuthus = defineSpecies({
  id: "mammuthus",
  dexNumber: 104,
  name: "Mammuthus",
  types: ["iceAge", "herbivore"],
  adultStats: { hp: 130, attack: 110, defense: 100, speed: 50, stamina: 125 },
  growsAt: [28, 50],
  catchRate: 0.03,
  xpYield: 170,
  learnset: [
    [1, "frost-nip"],
    [1, "horn-jab"],
    [10, "rime-bite"],
    [16, "hailstone-hurl"],
    [24, "tusk-sweep"],
    [29, "matriarchs-stand"],
    [34, "glacier-crush"],
    [42, "stampede"],
    [50, "permafrost-crash"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 0.4, toMa: 0.004 },
    size: { kind: "length", meters: 5 },
    weightKg: 6000,
  },
  text: {
    en: {
      meaning: "Mammoth, from Russian mamont",
      description:
        "Sweeps snow off frozen grass with its curved tusks while the herd huddles shoulder to shoulder against the blizzard.",
      funFact:
        "A small population of woolly mammoths survived on Wrangel Island, in the Arctic, until about 4,000 years ago, after the Great Pyramid was built.",
    },
    fr: {
      meaning: "Mammouth, du russe mamont",
      description:
        "Balaie la neige des herbes gelées de ses défenses courbes, pendant que le troupeau se serre contre le blizzard.",
      funFact:
        "Quelques mammouths laineux ont survécu sur l'île Wrangel, dans l'Arctique, jusqu'à il y a 4 000 ans environ, après la construction de la grande pyramide.",
    },
  },
});
