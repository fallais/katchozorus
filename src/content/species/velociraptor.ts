import { defineSpecies } from "./define";

export const velociraptor = defineSpecies({
  id: "velociraptor",
  dexNumber: 74,
  name: "Velociraptor",
  types: ["predator"],
  adultStats: { hp: 70, attack: 95, defense: 55, speed: 125, stamina: 80 },
  growsAt: [18, 34],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "snap-jaw"],
    [9, "raking-bite"],
    [16, "rending-claw"],
    [20, "sickle-leap"],
    [24, "lunging-bite"],
    [33, "pack-ambush"],
    [45, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 75, toMa: 71 },
    size: { kind: "length", meters: 2 },
    weightKg: 15,
  },
  text: {
    en: {
      meaning: "Swift thief",
      description:
        "Darts across the dunes in a blur of feathers, pinning prey with its curved sickle claw while flapping its small wings for balance.",
      funFact:
        "Quill knobs on its forearm bone prove it had feathers, and a famous fossil from Mongolia shows one locked in combat with a Protoceratops.",
    },
    fr: {
      meaning: "Voleur rapide",
      description:
        "File à travers les dunes dans un tourbillon de plumes, plaque ses proies sous sa griffe en faucille et bat de ses petites ailes pour garder l'équilibre.",
      funFact:
        "Des points d'ancrage de plumes sur son avant-bras prouvent qu'il était emplumé, et un célèbre fossile de Mongolie le montre en plein combat avec un Protoceratops.",
    },
  },
});
