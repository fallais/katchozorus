import { defineSpecies } from "./define";

export const acanthostega = defineSpecies({
  id: "acanthostega",
  dexNumber: 22,
  name: "Acanthostega",
  types: ["swamp"],
  adultStats: { hp: 70, attack: 60, defense: 60, speed: 70, stamina: 85 },
  growsAt: [14, 29],
  catchRate: 0.45,
  xpYield: 50,
  learnset: [
    [1, "mud-fling"],
    [9, "peat-toss"],
    [12, "fin-swipe"],
    [16, "reed-lash"],
    [24, "mire-grip"],
    [32, "bog-surge"],
  ],
  dex: {
    period: { unit: "devonian", part: "late", fromMa: 365, toMa: 360 },
    size: { kind: "length", meters: 0.6 },
    weightKg: 3,
  },
  text: {
    en: {
      meaning: "Spiny roof",
      description:
        "Paddles through weedy swamps with its finned tail, using its many-fingered limbs to clamber over sunken branches.",
      funFact:
        "Its front limbs had eight fingers each, showing that legs with digits first evolved for life in water, not on land.",
    },
    fr: {
      meaning: "Toit épineux",
      description:
        "Pagaie dans les marais herbeux avec sa queue à nageoire et s'aide de ses pattes aux nombreux doigts pour franchir les branches noyées.",
      funFact:
        "Ses pattes avant avaient huit doigts chacune : les membres à doigts sont d'abord apparus pour la vie dans l'eau, pas sur la terre.",
    },
  },
});
