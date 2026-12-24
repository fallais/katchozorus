import { defineSpecies } from "./define";

export const triceratops = defineSpecies({
  id: "triceratops",
  dexNumber: 79,
  name: "Triceratops",
  types: ["herbivore", "armored"],
  adultStats: { hp: 115, attack: 100, defense: 115, speed: 50, stamina: 100 },
  growsAt: [22, 42],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [18, "herd-charge"],
    [24, "crest-slam"],
    [28, "three-horn-charge"],
    [32, "stampede"],
    [38, "spiked-roll"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 68, toMa: 66 },
    size: { kind: "length", meters: 9 },
    weightKg: 9000,
  },
  text: {
    en: {
      meaning: "Three-horned face",
      description:
        "Grazes in herds across the floodplains, swinging its frill and long brow horns to turn back any predator that comes too close.",
      funFact:
        "One Triceratops skull has a brow horn that was bitten off and then healed, showing that some survived an attack by Tyrannosaurus.",
    },
    fr: {
      meaning: "Visage à trois cornes",
      description:
        "Broute en troupeau dans les plaines inondables et brandit sa collerette et ses longues cornes pour repousser tout prédateur trop proche.",
      funFact:
        "Un crâne de Triceratops porte une corne frontale arrachée par une morsure puis cicatrisée : certains survivaient donc aux attaques de Tyrannosaurus.",
    },
  },
});
