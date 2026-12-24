import { defineSpecies } from "./define";

export const glyptodon = defineSpecies({
  id: "glyptodon",
  dexNumber: 107,
  name: "Glyptodon",
  types: ["armored", "iceAge"],
  adultStats: { hp: 85, attack: 65, defense: 130, speed: 35, stamina: 100 },
  growsAt: [18, 34],
  catchRate: 0.22,
  xpYield: 75,
  learnset: [
    [1, "plate-bash"],
    [1, "frost-nip"],
    [10, "scute-ram"],
    [16, "hailstone-hurl"],
    [19, "shell-stand"],
    [22, "fortress-slam"],
    [32, "spiked-roll"],
    [44, "bastion-quake"],
  ],
  dex: {
    period: { unit: "pleistocene", part: null, fromMa: 2.5, toMa: 0.011 },
    size: { kind: "length", meters: 3 },
    weightKg: 2000,
  },
  text: {
    en: {
      meaning: "Carved tooth",
      description:
        "Grazes slowly along riverbanks under its domed shell and simply hunkers down when a predator draws near.",
      funFact:
        "Its shell was made of more than a thousand bony plates. Ancient DNA shows that glyptodonts were giant relatives nested within the armadillos.",
    },
    fr: {
      meaning: "Dent sculptée",
      description:
        "Broute lentement au bord des rivières sous sa carapace en dôme et se tapit au sol dès qu'un prédateur approche.",
      funFact:
        "Sa carapace comptait plus d'un millier de plaques osseuses. L'ADN ancien montre que les glyptodontes étaient des tatous géants.",
    },
  },
});
