import { defineSpecies } from "./define";

export const nanuqsaurus = defineSpecies({
  id: "nanuqsaurus",
  dexNumber: 156,
  name: "Nanuqsaurus",
  types: ["predator", "iceAge"],
  adultStats: { hp: 105, attack: 115, defense: 75, speed: 80, stamina: 85 },
  growsAt: [24, 42],
  catchRate: 0.08,
  xpYield: 112,
  learnset: [
    [1, "snap-jaw"],
    [1, "frost-nip"],
    [10, "raking-bite"],
    [16, "hailstone-hurl"],
    [24, "lunging-bite"],
    [34, "glacier-crush"],
    [46, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 70, toMa: 68 },
    size: { kind: "length", meters: 8 },
    weightKg: 1800,
  },
  text: {
    en: {
      meaning: "Polar bear lizard",
      description:
        "Follows the herds through the dark by smell alone, and waits without a sound where the snow lies deepest.",
      funFact:
        "Tiny bones and teeth of newly hatched dinosaurs, tyrannosaurs among them, have been found in northern Alaska: they nested in the Arctic.",
    },
    fr: {
      meaning: "Lézard ours polaire",
      description:
        "Suit les troupeaux dans le noir à la seule odeur, et attend sans un bruit là où la neige est la plus profonde.",
      funFact:
        "On a trouvé dans le nord de l'Alaska de minuscules os et dents de dinosaures à peine éclos, dont des tyrannosaures : ils nichaient dans l'Arctique.",
    },
  },
});
