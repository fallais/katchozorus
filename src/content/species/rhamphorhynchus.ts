import { defineSpecies } from "./define";

export const rhamphorhynchus = defineSpecies({
  id: "rhamphorhynchus",
  dexNumber: 62,
  name: "Rhamphorhynchus",
  types: ["sky", "aquatic"],
  adultStats: { hp: 55, attack: 75, defense: 45, speed: 110, stamina: 70 },
  growsAt: [14, 30],
  catchRate: 0.42,
  xpYield: 50,
  learnset: [
    [1, "swoop"],
    [1, "fin-swipe"],
    [9, "talon-dive"],
    [12, "brine-spray"],
    [18, "updraft-strike"],
    [25, "gale-wing"],
    [34, "thermal-plunge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 151, toMa: 148 },
    size: { kind: "wingspan", meters: 1.8 },
    weightKg: 1,
  },
  text: {
    en: {
      meaning: "Beak snout",
      description:
        "Skims low over lagoons, steering with the vane at the tip of its tail, and spears fish with its forward-pointing teeth.",
      funFact:
        "Several fossils show a large fish, Aspidorhynchus, with its jaws tangled in a Rhamphorhynchus wing: the fisher sometimes ended up caught.",
    },
    fr: {
      meaning: "Museau en bec",
      description:
        "Rase les lagunes en se dirigeant avec la palette au bout de sa queue, et harponne les poissons de ses dents pointées vers l'avant.",
      funFact:
        "Plusieurs fossiles montrent un grand poisson, Aspidorhynchus, les mâchoires prises dans l'aile d'un Rhamphorhynchus : le pêcheur finissait parfois pêché.",
    },
  },
});
