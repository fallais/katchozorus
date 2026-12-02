import { defineSpecies } from "./define";

export const psittacosaurus = defineSpecies({
  id: "psittacosaurus",
  dexNumber: 66,
  name: "Psittacosaurus",
  types: ["herbivore"],
  adultStats: { hp: 65, attack: 60, defense: 65, speed: 80, stamina: 80 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "horn-jab"],
    [9, "fern-whip"],
    [14, "herd-charge"],
    [19, "scute-ram"],
    [25, "crest-slam"],
    [33, "stampede"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 126, toMa: 101 },
    size: { kind: "length", meters: 2 },
    weightKg: 20,
  },
  text: {
    en: {
      meaning: "Parrot lizard",
      description:
        "Trots through the undergrowth on two legs, cracking tough seeds with its parrot beak while the bristles on its tail twitch.",
      funFact:
        "One superbly preserved Psittacosaurus kept traces of its colours: dark above and pale below, a camouflage suited to dim forests.",
    },
    fr: {
      meaning: "Lézard perroquet",
      description:
        "Trottine sur deux pattes dans les sous-bois et casse les graines dures de son bec de perroquet, les soies de sa queue frémissantes.",
      funFact:
        "Un Psittacosaurus remarquablement conservé a gardé la trace de ses couleurs : sombre dessus, clair dessous, un camouflage adapté aux forêts.",
    },
  },
});
