import { defineSpecies } from "./define";

export const tanystropheus = defineSpecies({
  id: "tanystropheus",
  dexNumber: 39,
  name: "Tanystropheus",
  types: ["aquatic", "swamp"],
  adultStats: { hp: 80, attack: 90, defense: 55, speed: 80, stamina: 95 },
  growsAt: [17, 33],
  catchRate: 0.22,
  xpYield: 72,
  learnset: [
    [1, "fin-swipe"],
    [1, "mud-fling"],
    [9, "brine-spray"],
    [15, "reed-lash"],
    [22, "undertow"],
    [32, "bog-surge"],
    [46, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 245, toMa: 237 },
    size: { kind: "length", meters: 6 },
    weightKg: 150,
  },
  text: {
    en: {
      meaning: "Long vertebra",
      description:
        "Waits motionless in the shallows, then slips its endless neck between the reeds to snatch a passing fish.",
      funFact:
        "Its stiff neck was longer than its body and tail combined, yet it was built from only 13 hugely stretched vertebrae.",
    },
    fr: {
      meaning: "Longue vertèbre",
      description:
        "Attend sans bouger dans les hauts-fonds, puis glisse son cou interminable entre les roseaux pour happer un poisson.",
      funFact:
        "Son cou rigide était plus long que son corps et sa queue réunis, mais il ne comptait que 13 vertèbres extrêmement allongées.",
    },
  },
});
