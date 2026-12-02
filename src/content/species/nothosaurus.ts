import { defineSpecies } from "./define";

export const nothosaurus = defineSpecies({
  id: "nothosaurus",
  dexNumber: 37,
  name: "Nothosaurus",
  types: ["aquatic", "predator"],
  adultStats: { hp: 75, attack: 95, defense: 60, speed: 95, stamina: 85 },
  growsAt: [18, 34],
  catchRate: 0.2,
  xpYield: 75,
  learnset: [
    [1, "fin-swipe"],
    [1, "snap-jaw"],
    [10, "brine-spray"],
    [16, "riptide"],
    [24, "lunging-bite"],
    [32, "tidal-crush"],
    [44, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 245, toMa: 230 },
    size: { kind: "length", meters: 4 },
    weightKg: 200,
  },
  text: {
    en: {
      meaning: "False lizard",
      description:
        "Darts through shallow reefs with sweeps of its webbed paddles, then rests on sunny rocks like a seal.",
      funFact:
        "Its long, needle-like teeth interlocked when the jaws closed, forming a cage that kept slippery fish from escaping.",
    },
    fr: {
      meaning: "Faux lézard",
      description:
        "File entre les récifs peu profonds à grands coups de pattes palmées, puis se repose sur les rochers au soleil comme un phoque.",
      funFact:
        "Ses longues dents en aiguille s'entrecroisaient quand il fermait la gueule, formant une cage d'où les poissons glissants ne pouvaient s'échapper.",
    },
  },
});
