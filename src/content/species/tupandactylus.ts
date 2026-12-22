import { defineSpecies } from "./define";

export const tupandactylus = defineSpecies({
  id: "tupandactylus",
  dexNumber: 158,
  name: "Tupandactylus",
  types: ["sky", "herbivore"],
  adultStats: { hp: 65, attack: 75, defense: 50, speed: 95, stamina: 80 },
  growsAt: [15, 31],
  catchRate: 0.35,
  xpYield: 55,
  learnset: [
    [1, "swoop"],
    [1, "horn-jab"],
    [9, "talon-dive"],
    [14, "fern-whip"],
    [19, "updraft-strike"],
    [26, "gale-wing"],
    [35, "thermal-plunge"],
    [45, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 115, toMa: 112 },
    size: { kind: "wingspan", meters: 3 },
    weightKg: 12,
  },
  text: {
    en: {
      meaning: "Tupan's finger",
      description:
        "Tilts its great crest to the light to be seen from across the canopy, then clambers after fruit and seeds.",
      funFact:
        "One fossil keeps feathers along the base of the crest, with pigment grains of different shapes: a pterosaur that probably used feather colours to signal.",
    },
    fr: {
      meaning: "Doigt de Tupan",
      description:
        "Penche sa grande crête vers la lumière pour qu'on la voie de toute la canopée, puis grimpe chercher fruits et graines.",
      funFact:
        "Un fossile garde des plumes à la base de la crête, avec des grains de pigment de formes différentes : ce ptérosaure s'en servait sans doute pour envoyer des signaux colorés.",
    },
  },
});
