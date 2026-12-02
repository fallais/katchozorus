import { defineSpecies } from "./define";

export const hyneria = defineSpecies({
  id: "hyneria",
  dexNumber: 20,
  name: "Hyneria",
  types: ["swamp", "predator"],
  adultStats: { hp: 90, attack: 105, defense: 75, speed: 60, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "mud-fling"],
    [1, "snap-jaw"],
    [10, "peat-toss"],
    [16, "rending-claw"],
    [24, "mire-grip"],
    [32, "pack-ambush"],
    [46, "fen-deluge"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 365, toMa: 359 },
    size: { kind: "length", meters: 2.5 },
    weightKg: 200,
  },
  text: {
    en: {
      meaning: "From Hyner",
      description:
        "Lies still in muddy river shallows, propped on fleshy fins, then bursts out to seize anything at the water's edge.",
      funFact:
        "Its fossils come from Red Hill in Pennsylvania, a site that also holds some of the earliest four-legged animals of North America.",
    },
    fr: {
      meaning: "De Hyner",
      description:
        "Reste immobile dans la vase des rivières, appuyé sur ses nageoires charnues, puis jaillit pour saisir tout ce qui frôle la rive.",
      funFact:
        "Ses fossiles viennent de Red Hill, en Pennsylvanie, un site qui a aussi livré certains des premiers animaux à quatre pattes d'Amérique du Nord.",
    },
  },
});
