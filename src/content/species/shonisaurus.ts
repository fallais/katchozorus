import { defineSpecies } from "./define";

export const shonisaurus = defineSpecies({
  id: "shonisaurus",
  dexNumber: 46,
  name: "Shonisaurus",
  types: ["aquatic"],
  adultStats: { hp: 130, attack: 95, defense: 80, speed: 75, stamina: 100 },
  growsAt: [23, 43],
  catchRate: 0.07,
  xpYield: 120,
  learnset: [
    [1, "fin-swipe"],
    [10, "brine-spray"],
    [16, "riptide"],
    [24, "undertow"],
    [34, "tidal-crush"],
    [50, "abyssal-maw"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 217, toMa: 212 },
    size: { kind: "length", meters: 15 },
    weightKg: 25000,
  },
  text: {
    en: {
      meaning: "Shoshone Mountains lizard",
      description:
        "Cruises the open ocean like a living ship, its huge eyes tracking squid-like prey far below the surface.",
      funFact:
        "Shonisaurus is the state fossil of Nevada. Berlin-Ichthyosaur State Park still shows the bones of dozens of these giants where they were found.",
    },
    fr: {
      meaning: "Lézard des monts Shoshone",
      description:
        "Sillonne le large comme un navire vivant, ses yeux immenses suivant des proies semblables à des calmars loin sous la surface.",
      funFact:
        "Le Shonisaurus est le fossile emblème du Nevada. Le parc d'État Berlin-Ichthyosaur montre encore les os de dizaines de ces géants là où ils ont été trouvés.",
    },
  },
});
