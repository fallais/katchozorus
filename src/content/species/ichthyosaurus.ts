import { defineSpecies } from "./define";

export const ichthyosaurus = defineSpecies({
  id: "ichthyosaurus",
  dexNumber: 52,
  name: "Ichthyosaurus",
  types: ["aquatic"],
  adultStats: { hp: 60, attack: 70, defense: 50, speed: 110, stamina: 75 },
  growsAt: [14, 30],
  catchRate: 0.4,
  xpYield: 50,
  learnset: [
    [1, "fin-swipe"],
    [10, "brine-spray"],
    [15, "riptide"],
    [20, "raking-bite"],
    [25, "undertow"],
    [34, "tidal-crush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "early", fromMa: 200, toMa: 190 },
    size: { kind: "length", meters: 2 },
    weightKg: 90,
  },
  text: {
    en: {
      meaning: "Fish lizard",
      description:
        "Races through the waves like a dolphin, its huge eyes spotting squid-like prey in the gloom below.",
      funFact:
        "Fossil mothers found with babies inside them show that ichthyosaurs gave birth to live young at sea instead of laying eggs.",
    },
    fr: {
      meaning: "Lézard-poisson",
      description:
        "File dans les vagues comme un dauphin, ses yeux immenses repérant les proies dans la pénombre des profondeurs.",
      funFact:
        "Des fossiles de mères contenant leurs petits montrent que les ichthyosaures donnaient naissance à des petits vivants en mer, sans pondre d'œufs.",
    },
  },
});
