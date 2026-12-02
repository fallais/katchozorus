import { defineSpecies } from "./define";

export const hallucigenia = defineSpecies({
  id: "hallucigenia",
  dexNumber: 12,
  name: "Hallucigenia",
  types: ["swamp", "armored"],
  adultStats: { hp: 65, attack: 55, defense: 95, speed: 50, stamina: 85 },
  growsAt: [13, 28],
  catchRate: 0.45,
  xpYield: 45,
  learnset: [
    [1, "mud-fling"],
    [1, "plate-bash"],
    [9, "peat-toss"],
    [12, "scute-ram"],
    [17, "reed-lash"],
    [24, "mire-grip"],
    [32, "spiked-roll"],
  ],
  dex: {
    period: { unit: "cambrian", part: "middle", fromMa: 508, toMa: 505 },
    size: { kind: "length", meters: 0.03 },
    weightKg: 0.001,
  },
  text: {
    en: {
      meaning: "Born of a hallucination",
      description:
        "Creeps over sponges on slender legs, the tall spines on its back warning off anything that tries a bite.",
      funFact:
        "It was first drawn upside down, walking on its spines, and its head was later found at the end once thought to be its tail.",
    },
    fr: {
      meaning: "Née d'une hallucination",
      description:
        "Rampe sur les éponges avec ses pattes fines, les hautes épines de son dos dissuadant quiconque de la croquer.",
      funFact:
        "On l'a d'abord dessinée à l'envers, marchant sur ses épines, et sa tête a ensuite été trouvée au bout que l'on prenait pour sa queue.",
    },
  },
});
