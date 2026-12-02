import { defineSpecies } from "./define";

export const borealopelta = defineSpecies({
  id: "borealopelta",
  dexNumber: 69,
  name: "Borealopelta",
  types: ["armored", "iceAge"],
  adultStats: { hp: 90, attack: 65, defense: 125, speed: 40, stamina: 90 },
  growsAt: [18, 36],
  catchRate: 0.2,
  xpYield: 76,
  learnset: [
    [1, "plate-bash"],
    [1, "frost-nip"],
    [10, "scute-ram"],
    [16, "hailstone-hurl"],
    [24, "fortress-slam"],
    [32, "glacier-crush"],
    [38, "spiked-roll"],
    [48, "bastion-quake"],
  ],
  dex: {
    period: { unit: "cretaceous", part: "early", fromMa: 113, toMa: 110 },
    size: { kind: "length", meters: 5.5 },
    weightKg: 1300,
  },
  text: {
    en: {
      meaning: "Northern shield",
      description:
        "Plods along cold northern shores under a coat of plates, swinging its great shoulder spikes at anything that blocks its path.",
      funFact:
        "Found by a miner in Alberta's oil sands, Borealopelta is so well preserved that its reddish skin pigment and last meal of ferns survived.",
    },
    fr: {
      meaning: "Bouclier du Nord",
      description:
        "Avance lourdement le long des rivages froids sous ses plaques, et balance ses grandes épines d'épaule sur tout ce qui lui barre la route.",
      funFact:
        "Découvert par un mineur dans les sables bitumineux de l'Alberta, il est si bien conservé que son pigment roux et son dernier repas de fougères ont survécu.",
    },
  },
});
