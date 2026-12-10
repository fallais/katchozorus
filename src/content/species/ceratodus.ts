import { defineSpecies } from "./define";

export const ceratodus = defineSpecies({
  id: "ceratodus",
  dexNumber: 127,
  name: "Ceratodus",
  types: ["aquatic", "swamp"],
  adultStats: { hp: 90, attack: 60, defense: 75, speed: 40, stamina: 115 },
  growsAt: [15, 30],
  catchRate: 0.4,
  xpYield: 58,
  learnset: [
    [1, "fin-swipe"],
    [1, "mud-fling"],
    [9, "peat-toss"],
    [15, "riptide"],
    [22, "mire-grip"],
    [28, "undertow"],
    [34, "bog-surge"],
    [44, "fen-deluge"],
  ],
  dex: {
    period: { unit: "jurassic", part: "late", fromMa: 157, toMa: 146 },
    size: { kind: "length", meters: 1 },
    weightKg: 10,
  },
  text: {
    en: {
      meaning: "Horn tooth",
      description:
        "Gulps air at the surface of warm, stale pools where other fish drown. When the river dries, it burrows into the mud and sleeps there until the water comes back.",
      funFact:
        "It crushed shellfish between fan-shaped, ridged tooth plates, which are far more common as fossils than its bones. Its living cousin, the Australian lungfish, looks almost the same and still breathes air with a single lung.",
    },
    fr: {
      meaning: "Dent en corne",
      description:
        "Avale de l'air à la surface des mares tièdes et croupies où les autres poissons se noient. Quand la rivière s'assèche, il s'enfouit dans la boue et y dort jusqu'au retour de l'eau.",
      funFact:
        "Il broyait les coquillages entre des plaques dentaires striées en éventail, bien plus courantes comme fossiles que ses os. Son cousin vivant, le dipneuste d'Australie, lui ressemble presque trait pour trait et respire toujours de l'air grâce à un poumon unique.",
    },
  },
});
