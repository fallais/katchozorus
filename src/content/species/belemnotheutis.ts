import { defineSpecies } from "./define";

export const belemnotheutis = defineSpecies({
  id: "belemnotheutis",
  dexNumber: 129,
  name: "Belemnotheutis",
  types: ["aquatic", "predator"],
  adultStats: { hp: 55, attack: 70, defense: 50, speed: 100, stamina: 75 },
  growsAt: [14, 28],
  catchRate: 0.42,
  xpYield: 52,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [8, "brine-spray"],
    [14, "raking-bite"],
    [19, "riptide"],
    [27, "undertow"],
    [33, "lunging-bite"],
    [42, "tidal-crush"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 166, toMa: 161 },
    size: { kind: "length", meters: 0.3 },
    weightKg: 0.4,
  },
  text: {
    en: {
      meaning: "Dart squid",
      description:
        "Hangs in shoals over open water, snatching small fish with the hooks along its arms. Startled, it vanishes behind a cloud of black ink and shoots away backwards.",
      funFact:
        "In 2009, a geologist in England found one whose ink sac had survived some 160 million years as a hard black lump. Ground up and mixed with a little ammonia, it worked as ink again, and he used it to draw the animal it came from.",
    },
    fr: {
      meaning: "Calmar-dard",
      description:
        "Se tient en bancs au-dessus de l'eau libre et happe les petits poissons avec les crochets de ses bras. Surpris, il disparaît derrière un nuage d'encre noire et file à reculons.",
      funFact:
        "En 2009, un géologue anglais en a trouvé un dont la poche d'encre avait survécu quelque 160 millions d'années sous forme d'un dur morceau noir. Broyée et mêlée d'un peu d'ammoniaque, elle servait encore d'encre, et il s'en est servi pour dessiner l'animal dont elle venait.",
    },
  },
});
