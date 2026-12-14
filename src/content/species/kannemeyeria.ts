import { defineSpecies } from "./define";

export const kannemeyeria = defineSpecies({
  id: "kannemeyeria",
  dexNumber: 148,
  name: "Kannemeyeria",
  types: ["herbivore"],
  adultStats: { hp: 135, attack: 90, defense: 95, speed: 45, stamina: 115 },
  growsAt: [20, 38],
  catchRate: 0.18,
  xpYield: 108,
  learnset: [
    [1, "horn-jab"],
    [1, "plate-bash"],
    [10, "fern-whip"],
    [16, "scute-ram"],
    [22, "herd-charge"],
    [30, "crest-slam"],
    [38, "club-swing"],
    [46, "stampede"],
    [54, "great-migration"],
  ],
  dex: {
    period: { unit: "triassic", part: "middle", fromMa: 247, toMa: 237 },
    size: { kind: "length", meters: 3 },
    weightKg: 500,
  },
  text: {
    en: {
      meaning: "Kannemeyer's one",
      description:
        "Snips forkfern with a horny beak and grinds it while it walks. A herd strips a slope bare in a day and moves on.",
      funFact:
        "It had no teeth but two short tusks, and a beak like a turtle's. Its skull was tall and narrow, built for the huge jaw muscles that sliced tough leaves.",
    },
    fr: {
      meaning: "Celui de Kannemeyer",
      description:
        "Coupe la fourchefougère de son bec corné et la broie en marchant. Un troupeau dénude une pente en un jour, puis repart.",
      funFact:
        "Il n'avait pas de dents, seulement deux courtes défenses, et un bec comme celui d'une tortue. Son crâne haut et étroit portait d'énormes muscles pour trancher les feuilles dures.",
    },
  },
});
