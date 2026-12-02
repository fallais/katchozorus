import { defineSpecies } from "./define";

export const ichthyostega = defineSpecies({
  id: "ichthyostega",
  dexNumber: 23,
  name: "Ichthyostega",
  types: ["swamp", "predator"],
  adultStats: { hp: 95, attack: 85, defense: 80, speed: 55, stamina: 95 },
  growsAt: [17, 34],
  catchRate: 0.22,
  xpYield: 72,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [9, "peat-toss"],
    [12, "fin-swipe"],
    [16, "reed-lash"],
    [24, "mire-grip"],
    [33, "bog-surge"],
    [46, "fen-deluge"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 365, toMa: 360 },
    size: { kind: "length", meters: 1.5 },
    weightKg: 30,
  },
  text: {
    en: {
      meaning: "Fish roof",
      description:
        "Hauls its heavy chest onto muddy banks with powerful front legs, then slides back into the shallows to ambush fish.",
      funFact:
        "Ichthyostega, found in East Greenland, had seven toes on each hind foot. Early limbed animals did not yet stick to five digits.",
    },
    fr: {
      meaning: "Toit de poisson",
      description:
        "Hisse son lourd poitrail sur les berges boueuses à la force de ses pattes avant, puis replonge guetter les poissons.",
      funFact:
        "Découvert au Groenland, Ichthyostega avait sept doigts à chaque patte arrière : les premiers animaux à pattes n'en avaient pas encore cinq.",
    },
  },
});
