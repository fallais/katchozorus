import { defineSpecies } from "./define";

export const pachyrhinosaurus = defineSpecies({
  id: "pachyrhinosaurus",
  dexNumber: 91,
  name: "Pachyrhinosaurus",
  types: ["iceAge", "herbivore"],
  adultStats: { hp: 95, attack: 85, defense: 100, speed: 50, stamina: 95 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 78,
  learnset: [
    [1, "frost-nip"],
    [1, "horn-jab"],
    [10, "rime-bite"],
    [16, "herd-charge"],
    [20, "hailstone-hurl"],
    [26, "crest-slam"],
    [34, "glacier-crush"],
    [46, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 74, toMa: 69 },
    size: { kind: "length", meters: 8 },
    weightKg: 4000,
  },
  text: {
    en: {
      meaning: "Thick-nosed lizard",
      description:
        "Travels in big herds across frosty plains, shoving rivals aside with the rough bony boss on its snout.",
      funFact:
        "One species, Pachyrhinosaurus perotorum, lived on Alaska's North Slope, inside the Cretaceous Arctic, where winters brought months of darkness.",
    },
    fr: {
      meaning: "Lézard au nez épais",
      description:
        "Parcourt les plaines givrées en grands troupeaux et repousse ses rivaux avec la bosse osseuse et rugueuse de son museau.",
      funFact:
        "Une espèce, Pachyrhinosaurus perotorum, vivait au nord de l'Alaska, dans l'Arctique du Crétacé, où l'hiver apportait des mois d'obscurité.",
    },
  },
});
