import { defineSpecies } from "./define";

export const scutosaurus = defineSpecies({
  id: "scutosaurus",
  dexNumber: 32,
  name: "Scutosaurus",
  types: ["armored", "volcanic"],
  adultStats: { hp: 105, attack: 70, defense: 120, speed: 35, stamina: 100 },
  growsAt: [19, 36],
  catchRate: 0.2,
  xpYield: 76,
  learnset: [
    [1, "plate-bash"],
    [1, "cinder-puff"],
    [10, "scute-ram"],
    [14, "ash-lash"],
    [18, "club-swing"],
    [25, "fortress-slam"],
    [34, "spiked-roll"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "permian", part: "late", fromMa: 259, toMa: 254 },
    size: { kind: "length", meters: 2.5 },
    weightKg: 1000,
  },
  text: {
    en: {
      meaning: "Shield lizard",
      description:
        "Plods through hot floodplains munching tough plants, so studded with bony knobs that most hunters give up.",
      funFact:
        "Its fossils were dug up from 1899 on the banks of the Northern Dvina in Russia, during Vladimir Amalitsky's famous excavations.",
    },
    fr: {
      meaning: "Lézard bouclier",
      description:
        "Traverse les plaines brûlantes en mâchant des plantes dures, si couvert de bosses osseuses que les chasseurs renoncent.",
      funFact:
        "Ses fossiles ont été exhumés dès 1899 au bord de la Dvina septentrionale, en Russie, lors des fouilles de Vladimir Amalitsky.",
    },
  },
});
