import { defineSpecies } from "./define";

export const amargasaurus = defineSpecies({
  id: "amargasaurus",
  dexNumber: 160,
  name: "Amargasaurus",
  types: ["herbivore", "volcanic"],
  adultStats: { hp: 115, attack: 85, defense: 85, speed: 50, stamina: 105 },
  growsAt: [22, 42],
  catchRate: 0.14,
  xpYield: 95,
  learnset: [
    [1, "horn-jab"],
    [1, "cinder-puff"],
    [10, "fern-whip"],
    [16, "ash-lash"],
    [24, "crest-slam"],
    [32, "lava-rush"],
    [40, "stampede"],
    [50, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 130, toMa: 122 },
    size: { kind: "length", meters: 9 },
    weightKg: 2600,
  },
  text: {
    en: {
      meaning: "La Amarga lizard",
      description:
        "Bows its neck when something comes too close, and turns a double row of long spines towards it.",
      funFact:
        "The longest spines on its neck were about 60 centimeters tall. Whether they stood bare or held up a sail of skin is still debated.",
    },
    fr: {
      meaning: "Lézard de La Amarga",
      description:
        "Baisse le cou quand on l'approche de trop près, et tourne vers l'intrus sa double rangée de longues épines.",
      funFact:
        "Les plus longues épines de son cou mesuraient environ 60 centimètres. Étaient-elles nues ou tendues d'une voile de peau ? On en débat encore.",
    },
  },
});
