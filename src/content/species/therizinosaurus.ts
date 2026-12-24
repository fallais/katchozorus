import { defineSpecies } from "./define";

export const therizinosaurus = defineSpecies({
  id: "therizinosaurus",
  dexNumber: 76,
  name: "Therizinosaurus",
  types: ["herbivore", "predator"],
  adultStats: { hp: 105, attack: 110, defense: 85, speed: 55, stamina: 105 },
  growsAt: [22, 40],
  catchRate: 0.08,
  xpYield: 115,
  learnset: [
    [1, "horn-jab"],
    [1, "snap-jaw"],
    [10, "fern-whip"],
    [17, "rending-claw"],
    [21, "scythe-claws"],
    [24, "crest-slam"],
    [32, "lunging-bite"],
    [38, "stampede"],
    [48, "great-migration"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "late", fromMa: 72, toMa: 68 },
    size: { kind: "length", meters: 9 },
    weightKg: 5000,
  },
  text: {
    en: {
      meaning: "Scythe lizard",
      description:
        "Lumbers through forests on its round belly, hooking down high branches with its giant hand claws and swatting away anything that bothers it.",
      funFact:
        "Its claws are the longest of any known land animal. When the first ones were found in Mongolia, they were thought to belong to a giant turtle-like reptile.",
    },
    fr: {
      meaning: "Lézard à faux",
      description:
        "Traverse les forêts en balançant son gros ventre, abaisse les hautes branches de ses griffes géantes et chasse d'un revers tout ce qui le dérange.",
      funFact:
        "Ses griffes sont les plus longues de tous les animaux terrestres connus. Les premières, trouvées en Mongolie, furent attribuées à un grand reptile proche des tortues.",
    },
  },
});
