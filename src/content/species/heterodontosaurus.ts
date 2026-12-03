import { defineSpecies } from "./define";

export const heterodontosaurus = defineSpecies({
  id: "heterodontosaurus",
  dexNumber: 120,
  name: "Heterodontosaurus",
  types: ["herbivore", "predator"],
  adultStats: { hp: 50, attack: 75, defense: 50, speed: 105, stamina: 70 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 46,
  learnset: [
    [1, "horn-jab"],
    [1, "snap-jaw"],
    [8, "fern-whip"],
    [14, "raking-bite"],
    [20, "herd-charge"],
    [28, "lunging-bite"],
    [36, "stampede"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 200, toMa: 190 },
    size: { kind: "length", meters: 1.2 },
    weightKg: 3.5,
  },
  text: {
    en: {
      meaning: "Different-toothed lizard",
      description:
        "Digs up roots and beetles among the rocks. When cornered it bares its tusks and hisses, and most hunters decide it is not worth the trouble.",
      funFact:
        "It had three kinds of teeth, which is rare for a reptile: small cutting teeth at the front, a pair of tusks, and chisel-like cheek teeth for chewing.",
    },
    fr: {
      meaning: "Lézard aux dents différentes",
      description:
        "Déterre racines et scarabées entre les rochers. Acculé, il montre ses défenses en sifflant, et la plupart des chasseurs décident qu'il n'en vaut pas la peine.",
      funFact:
        "Il avait trois sortes de dents, chose rare chez un reptile : de petites dents tranchantes à l'avant, une paire de défenses et des dents de joue en ciseau pour mâcher.",
    },
  },
});
