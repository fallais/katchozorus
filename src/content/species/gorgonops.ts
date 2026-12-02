import { defineSpecies } from "./define";

export const gorgonops = defineSpecies({
  id: "gorgonops",
  dexNumber: 31,
  name: "Gorgonops",
  types: ["volcanic", "predator"],
  adultStats: { hp: 85, attack: 110, defense: 65, speed: 95, stamina: 80 },
  growsAt: [19, 37],
  catchRate: 0.16,
  xpYield: 84,
  learnset: [
    [1, "cinder-puff"],
    [1, "snap-jaw"],
    [10, "ash-lash"],
    [16, "magma-spit"],
    [20, "rending-claw"],
    [26, "lava-rush"],
    [34, "pyroclast"],
    [48, "caldera-burst"],
  ],
  dex: {
    period: { unit: "permian", part: "late", fromMa: 260, toMa: 254 },
    size: { kind: "length", meters: 2 },
    weightKg: 100,
  },
  text: {
    en: {
      meaning: "Gorgon face",
      description:
        "Stalks the ash plains on upright legs, then opens its jaws impossibly wide to drive in its long sabre fangs.",
      funFact:
        "Gorgonops was the first gorgonopsian ever described, named by Richard Owen in 1876 from fossils of South Africa's Karoo.",
    },
    fr: {
      meaning: "Visage de Gorgone",
      description:
        "Traque sur les plaines de cendre, pattes droites, puis ouvre grand la gueule pour planter ses longs crocs en sabre.",
      funFact:
        "Gorgonops fut le premier gorgonopsien décrit, nommé par Richard Owen en 1876 d'après des fossiles du Karoo, en Afrique du Sud.",
    },
  },
});
