import { defineSpecies } from "./define";

export const archaeopteryx = defineSpecies({
  id: "archaeopteryx",
  dexNumber: 60,
  name: "Archaeopteryx",
  types: ["sky", "predator"],
  adultStats: { hp: 55, attack: 70, defense: 45, speed: 105, stamina: 75 },
  growsAt: [15, 31],
  catchRate: 0.38,
  xpYield: 55,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [10, "talon-dive"],
    [16, "rending-claw"],
    [22, "gale-wing"],
    [30, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 151, toMa: 149 },
    size: { kind: "wingspan", meters: 0.6 },
    weightKg: 1,
  },
  text: {
    en: {
      meaning: "Ancient wing",
      description:
        "Flutters between shrubs on island lagoons, pinning insects and lizards with the claws on its feathered wings.",
      funFact:
        "Its first skeleton was found in 1861, just two years after Darwin's On the Origin of Species, and quickly became famous as a link between reptiles and birds.",
    },
    fr: {
      meaning: "Aile ancienne",
      description:
        "Voltige entre les arbustes des lagunes insulaires et cloue insectes et lézards au sol avec les griffes de ses ailes emplumées.",
      funFact:
        "Son premier squelette fut découvert en 1861, deux ans à peine après L'Origine des espèces de Darwin, et devint vite célèbre comme lien entre reptiles et oiseaux.",
    },
  },
});
