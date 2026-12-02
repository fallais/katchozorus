import { defineSpecies } from "./define";

export const thylacoleo = defineSpecies({
  id: "thylacoleo",
  dexNumber: 102,
  name: "Thylacoleo",
  types: ["predator", "iceAge"],
  adultStats: { hp: 80, attack: 110, defense: 75, speed: 80, stamina: 80 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 80,
  learnset: [
    [1, "snap-jaw"],
    [1, "frost-nip"],
    [10, "raking-bite"],
    [16, "rending-claw"],
    [24, "lunging-bite"],
    [34, "glacier-crush"],
    [44, "apex-frenzy"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 2, toMa: 0.04 },
    size: { kind: "length", meters: 1.5 },
    weightKg: 110,
  },
  text: {
    en: {
      meaning: "Pouch lion",
      description:
        "Waits on a low branch above the trail, then drops onto its prey and pins it with hooked thumb claws.",
      funFact:
        "For its size, Thylacoleo had one of the most powerful bites of any known mammal, thanks to blade-like cheek teeth that sliced like shears.",
    },
    fr: {
      meaning: "Lion à poche",
      description:
        "Guette sur une branche basse au-dessus du sentier, puis se laisse tomber sur sa proie et la plaque de ses griffes de pouce.",
      funFact:
        "À taille égale, il avait l'une des morsures les plus puissantes des mammifères connus, grâce à des dents en lames coupant comme des cisailles.",
    },
  },
});
