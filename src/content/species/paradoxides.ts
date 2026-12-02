import { defineSpecies } from "./define";

export const paradoxides = defineSpecies({
  id: "paradoxides",
  dexNumber: 13,
  name: "Paradoxides",
  types: ["armored", "aquatic"],
  adultStats: { hp: 65, attack: 55, defense: 100, speed: 45, stamina: 80 },
  growsAt: [14, 28],
  catchRate: 0.45,
  xpYield: 46,
  learnset: [
    [1, "plate-bash"],
    [1, "fin-swipe"],
    [10, "scute-ram"],
    [14, "brine-spray"],
    [18, "club-swing"],
    [25, "fortress-slam"],
    [33, "spiked-roll"],
  ],
  dex: {
    period: { unit: "cambrian", part: "middle", fromMa: 510, toMa: 500 },
    size: { kind: "length", meters: 0.37 },
    weightKg: 0.4,
  },
  text: {
    en: {
      meaning: "Unexpected one",
      description:
        "Ploughs through the seafloor silt on rows of tiny legs and rolls its shield toward any threat.",
      funFact:
        "Like other trilobites, it saw through eye lenses made of calcite crystal, which is why its eyes survive as stone in fossils.",
    },
    fr: {
      meaning: "L'inattendu",
      description:
        "Laboure la vase du fond marin sur ses rangées de petites pattes et tourne son bouclier vers toute menace.",
      funFact:
        "Comme les autres trilobites, il voyait à travers des lentilles en cristal de calcite, si bien que ses yeux se conservent en pierre dans les fossiles.",
    },
  },
});
