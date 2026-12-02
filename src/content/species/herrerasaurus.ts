import { defineSpecies } from "./define";

export const herrerasaurus = defineSpecies({
  id: "herrerasaurus",
  dexNumber: 41,
  name: "Herrerasaurus",
  types: ["predator", "volcanic"],
  adultStats: { hp: 75, attack: 105, defense: 60, speed: 95, stamina: 80 },
  growsAt: [18, 35],
  catchRate: 0.18,
  xpYield: 80,
  learnset: [
    [1, "snap-jaw"],
    [1, "cinder-puff"],
    [10, "ash-lash"],
    [16, "rending-claw"],
    [24, "lava-rush"],
    [32, "pack-ambush"],
    [46, "caldera-burst"],
  ],
  dex: {
    period: { unit: "triassic", part: "late", fromMa: 231, toMa: 228 },
    size: { kind: "length", meters: 6 },
    weightKg: 350,
  },
  text: {
    en: {
      meaning: "Herrera's lizard",
      description:
        "Stalks the ash-dusted valleys at the foot of smoking volcanoes, striding fast on long hind legs.",
      funFact:
        "It is named after Victorino Herrera, a local goat herder who found the first skeleton in the Ischigualasto valley of Argentina in 1959.",
    },
    fr: {
      meaning: "Lézard de Herrera",
      description:
        "Rôde dans les vallées couvertes de cendres au pied des volcans fumants, à grandes enjambées sur ses longues pattes.",
      funFact:
        "Il porte le nom de Victorino Herrera, un chevrier qui a trouvé le premier squelette dans la vallée d'Ischigualasto, en Argentine, en 1959.",
    },
  },
});
