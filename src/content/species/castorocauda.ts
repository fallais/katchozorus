import { defineSpecies } from "./define";

export const castorocauda = defineSpecies({
  id: "castorocauda",
  dexNumber: 132,
  name: "Castorocauda",
  types: ["aquatic", "swamp"],
  adultStats: { hp: 75, attack: 70, defense: 60, speed: 80, stamina: 95 },
  growsAt: [14, 30],
  catchRate: 0.38,
  xpYield: 58,
  learnset: [
    [1, "fin-swipe"],
    [1, "mud-fling"],
    [8, "peat-toss"],
    [14, "brine-spray"],
    [20, "riptide"],
    [26, "mire-grip"],
    [33, "undertow"],
    [41, "bog-surge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "middle", fromMa: 165, toMa: 164 },
    size: { kind: "length", meters: 0.45 },
    weightKg: 0.7,
  },
  text: {
    en: {
      meaning: "Beaver tail, like an otter",
      description:
        "Digs its den in the lake bank and fishes at night, sculling along with its flat tail. It likes nothing better than a fish somebody else has already caught.",
      funFact:
        "Its thick fur survived in the stone, long guard hairs over soft underfur, like an otter's coat. Its back teeth curved backwards to grip slippery fish, like a seal's. Found in 2006, it showed that the mammals of the dinosaurs' time were not all tiny insect-eaters.",
    },
    fr: {
      meaning: "Queue de castor, semblable à la loutre",
      description:
        "Creuse son terrier dans la berge du lac et pêche la nuit en godillant avec sa queue plate. Rien ne lui plaît plus qu'un poisson que quelqu'un d'autre a déjà attrapé.",
      funFact:
        "Son épaisse fourrure a survécu dans la pierre, de longs poils de jarre sur un duvet doux, comme le pelage d'une loutre. Ses dents du fond étaient recourbées vers l'arrière pour tenir les poissons glissants, comme celles d'un phoque. Découvert en 2006, il a montré que les mammifères du temps des dinosaures n'étaient pas tous de minuscules mangeurs d'insectes.",
    },
  },
});
