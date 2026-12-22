import { defineSpecies } from "./define";

export const hesperornis = defineSpecies({
  id: "hesperornis",
  dexNumber: 161,
  name: "Hesperornis",
  types: ["aquatic", "sky"],
  adultStats: { hp: 65, attack: 85, defense: 55, speed: 95, stamina: 85 },
  growsAt: [15, 31],
  catchRate: 0.3,
  xpYield: 58,
  learnset: [
    [1, "fin-swipe"],
    [1, "swoop"],
    [9, "brine-spray"],
    [15, "talon-dive"],
    [20, "riptide"],
    [27, "undertow"],
    [35, "tidal-crush"],
    [45, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 84, toMa: 72 },
    size: { kind: "length", meters: 1.8 },
    weightKg: 10,
  },
  text: {
    en: {
      meaning: "Western bird",
      description:
        "Rides low in the swell, then dives after fish with great kicks of its lobed feet. On the beach it can only shuffle.",
      funFact:
        "This seabird had teeth, and wings so small that it could not fly. It gave up the air for the water, as penguins would much later.",
    },
    fr: {
      meaning: "Oiseau de l'ouest",
      description:
        "Flotte bas dans la houle, puis plonge après les poissons à grands coups de pattes. Sur la plage, il ne sait que se traîner.",
      funFact:
        "Cet oiseau marin avait des dents, et des ailes si petites qu'il ne volait pas. Il a quitté l'air pour l'eau, comme les manchots bien plus tard.",
    },
  },
});
