import { defineSpecies } from "./define";

export const argentavis = defineSpecies({
  id: "argentavis",
  dexNumber: 164,
  name: "Argentavis",
  types: ["sky", "predator"],
  adultStats: { hp: 85, attack: 105, defense: 60, speed: 95, stamina: 95 },
  growsAt: [20, 38],
  catchRate: 0.14,
  xpYield: 100,
  learnset: [
    [1, "swoop"],
    [1, "snap-jaw"],
    [10, "talon-dive"],
    [16, "rending-claw"],
    [24, "gale-wing"],
    [34, "thermal-plunge"],
    [46, "skyfall-strike"],
  ],
  dex: {
    period: { unit: "miocene", part: "late", fromMa: 9, toMa: 6.8 },
    size: { kind: "wingspan", meters: 6.5 },
    weightKg: 70,
  },
  text: {
    en: {
      meaning: "Bird of Argentina",
      description:
        "Circles for hours on rising air without one beat of its wings, watching the grass for something that has stopped moving.",
      funFact:
        "It weighed about 70 kilograms, too much to take off by flapping alone. It probably ran down a slope into the wind.",
    },
    fr: {
      meaning: "Oiseau d'Argentine",
      description:
        "Tourne des heures sur l'air chaud sans un battement d'ailes, à guetter dans l'herbe ce qui ne bouge plus.",
      funFact:
        "Il pesait environ 70 kilos, trop pour décoller en battant des ailes. Il courait sans doute dans une pente, face au vent.",
    },
  },
});
