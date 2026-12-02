import type { LearnsetEntry, Species, StageDefinition } from "@/domain/creature/species";
import type { Stats } from "@/domain/creature/stats";
import type { MoveId } from "./moves";

const HATCHLING_SCALE = 0.65;
const JUVENILE_SCALE = 0.82;

function scaleStats(stats: Stats, factor: number): Stats {
  return {
    hp: Math.round(stats.hp * factor),
    attack: Math.round(stats.attack * factor),
    defense: Math.round(stats.defense * factor),
    speed: Math.round(stats.speed * factor),
    stamina: Math.round(stats.stamina * factor),
  };
}

function growth(
  adult: Stats,
  juvenileAt: number,
  adultAt: number,
): readonly [StageDefinition, StageDefinition, StageDefinition] {
  return [
    { stage: "hatchling", minLevel: 1, baseStats: scaleStats(adult, HATCHLING_SCALE) },
    { stage: "juvenile", minLevel: juvenileAt, baseStats: scaleStats(adult, JUVENILE_SCALE) },
    { stage: "adult", minLevel: adultAt, baseStats: adult },
  ];
}

const learn = (entries: readonly (readonly [number, MoveId])[]): readonly LearnsetEntry[] =>
  entries.map(([level, moveId]) => ({ level, moveId }));

export const SPECIES = [
  {
    id: "stegosaurus",
    dexNumber: 1,
    name: "Stegosaurus",
    types: ["volcanic", "armored"],
    stages: growth({ hp: 90, attack: 85, defense: 105, speed: 50, stamina: 90 }, 16, 34),
    catchRate: 0.12,
    xpYield: 64,
    learnset: learn([
      [1, "plate-bash"],
      [1, "cinder-puff"],
      [10, "magma-spit"],
      [16, "club-swing"],
      [28, "pyroclast"],
      [40, "spiked-roll"],
    ]),
    dex: {
      meaning: "Roof lizard",
      period: "Late Jurassic, ~155–145 million years ago",
      size: { kind: "length", meters: 9 },
      weightKg: 5000,
      description:
        "Browses low ferns with its head near the ground while its tall back plates soak up the morning sun.",
      funFact:
        'The four tail spikes of Stegosaurus are nicknamed the "thagomizer", a word from a 1982 Far Side cartoon that paleontologists later adopted.',
    },
  },
  {
    id: "baryonyx",
    dexNumber: 2,
    name: "Baryonyx",
    types: ["aquatic", "predator"],
    stages: growth({ hp: 80, attack: 100, defense: 70, speed: 85, stamina: 85 }, 16, 34),
    catchRate: 0.12,
    xpYield: 64,
    learnset: learn([
      [1, "snap-jaw"],
      [1, "fin-swipe"],
      [10, "riptide"],
      [16, "rending-claw"],
      [28, "tidal-crush"],
      [40, "pack-ambush"],
    ]),
    dex: {
      meaning: "Heavy claw",
      period: "Early Cretaceous, ~130–125 million years ago",
      size: { kind: "length", meters: 8.5 },
      weightKg: 1500,
      description:
        "Wades through rivers on patient legs, then hooks fish out of the current with its huge thumb claw.",
      funFact:
        "The first Baryonyx skeleton was found with fish scales and young Iguanodon bones in its stomach, showing it ate both fish and land animals.",
    },
  },
  {
    id: "parasaurolophus",
    dexNumber: 3,
    name: "Parasaurolophus",
    types: ["swamp", "herbivore"],
    stages: growth({ hp: 95, attack: 75, defense: 80, speed: 80, stamina: 90 }, 16, 34),
    catchRate: 0.12,
    xpYield: 64,
    learnset: learn([
      [1, "horn-jab"],
      [1, "mud-fling"],
      [10, "reed-lash"],
      [16, "herd-charge"],
      [28, "bog-surge"],
      [40, "stampede"],
    ]),
    dex: {
      meaning: "Near crested lizard",
      period: "Late Cretaceous, ~76–73 million years ago",
      size: { kind: "length", meters: 9.5 },
      weightKg: 2500,
      description:
        "Herds gather in misty floodplains, calling to each other with deep notes that carry across the marsh.",
      funFact:
        "Its hollow crest held air tubes over a metre long. Computer models suggest it could make deep, booming calls, a bit like a trombone.",
    },
  },
  {
    id: "compsognathus",
    dexNumber: 4,
    name: "Compsognathus",
    types: ["predator"],
    stages: growth({ hp: 45, attack: 60, defense: 40, speed: 100, stamina: 65 }, 12, 26),
    catchRate: 0.6,
    xpYield: 40,
    learnset: learn([
      [1, "snap-jaw"],
      [7, "mud-fling"],
      [14, "rending-claw"],
      [30, "pack-ambush"],
    ]),
    dex: {
      meaning: "Elegant jaw",
      period: "Late Jurassic, ~150 million years ago",
      size: { kind: "length", meters: 1 },
      weightKg: 3,
      description:
        "Darts through tall grass in quick zigzags, snapping at anything small enough to swallow.",
      funFact:
        "One Compsognathus fossil still holds its last meal: a small, fast lizard called Bavarisaurus, swallowed whole.",
    },
  },
  {
    id: "pteranodon",
    dexNumber: 5,
    name: "Pteranodon",
    types: ["sky"],
    stages: growth({ hp: 60, attack: 70, defense: 50, speed: 105, stamina: 75 }, 18, 34),
    catchRate: 0.45,
    xpYield: 60,
    learnset: learn([
      [1, "swoop"],
      [6, "fin-swipe"],
      [14, "updraft-strike"],
      [22, "riptide"],
      [34, "thermal-plunge"],
    ]),
    dex: {
      meaning: "Toothless wing",
      period: "Late Cretaceous, ~86–84 million years ago",
      size: { kind: "wingspan", meters: 6 },
      weightKg: 35,
      description:
        "Rides warm coastal winds for hours, barely flapping, scanning the waves for silver flashes.",
      funFact:
        "Pteranodon was not a dinosaur but a pterosaur, a flying reptile. It had no teeth and probably swallowed fish whole, like a pelican.",
    },
  },
  {
    id: "protoceratops",
    dexNumber: 6,
    name: "Protoceratops",
    types: ["herbivore"],
    stages: growth({ hp: 70, attack: 65, defense: 85, speed: 50, stamina: 70 }, 15, 30),
    catchRate: 0.5,
    xpYield: 55,
    learnset: learn([
      [1, "horn-jab"],
      [6, "plate-bash"],
      [14, "herd-charge"],
      [30, "stampede"],
    ]),
    dex: {
      meaning: "First horned face",
      period: "Late Cretaceous, ~75–71 million years ago",
      size: { kind: "length", meters: 1.8 },
      weightKg: 85,
      description:
        "Stubborn and sturdy. It plants its feet and shoves back with its bony frill when threatened.",
      funFact:
        'The famous "Fighting Dinosaurs" fossil shows a Protoceratops locked in combat with a Velociraptor, both buried in an instant, probably by a collapsing sand dune.',
    },
  },
  {
    id: "ankylosaurus",
    dexNumber: 7,
    name: "Ankylosaurus",
    types: ["armored"],
    stages: growth({ hp: 80, attack: 75, defense: 130, speed: 30, stamina: 75 }, 22, 40),
    catchRate: 0.15,
    xpYield: 110,
    learnset: learn([
      [1, "plate-bash"],
      [1, "horn-jab"],
      [12, "club-swing"],
      [24, "herd-charge"],
      [40, "spiked-roll"],
    ]),
    dex: {
      meaning: "Fused lizard",
      period: "Late Cretaceous, ~68–66 million years ago",
      size: { kind: "length", meters: 7 },
      weightKg: 6000,
      description: "Slow and unbothered. Predators that get too close learn to respect the tail.",
      funFact:
        "Its tail club was made of fused bony plates, and locked tail bones stiffened the tail so the whole thing swung like a sledgehammer.",
    },
  },
  {
    id: "cryolophosaurus",
    dexNumber: 8,
    name: "Cryolophosaurus",
    types: ["predator", "iceAge"],
    stages: growth({ hp: 75, attack: 95, defense: 65, speed: 75, stamina: 70 }, 20, 38),
    catchRate: 0.2,
    xpYield: 100,
    learnset: learn([
      [1, "snap-jaw"],
      [1, "frost-nip"],
      [12, "hailstone-hurl"],
      [18, "rending-claw"],
      [38, "glacier-crush"],
      [44, "pack-ambush"],
    ]),
    dex: {
      meaning: "Frozen crest lizard",
      period: "Early Jurassic, ~190 million years ago",
      size: { kind: "length", meters: 6.5 },
      weightKg: 465,
      description:
        "Flares its curled crest before a hunt. Its breath leaves frost on the grass at dawn.",
      funFact:
        'Its curled head crest earned it the nickname "Elvisaurus". Its fossils were dug out of Antarctica\'s Mount Kirkpatrick, about 4,000 m above sea level.',
    },
  },
  {
    id: "dimetrodon",
    dexNumber: 9,
    name: "Dimetrodon",
    types: ["volcanic"],
    stages: growth({ hp: 70, attack: 80, defense: 70, speed: 55, stamina: 75 }, 16, 32),
    catchRate: 0.4,
    xpYield: 65,
    learnset: learn([
      [1, "cinder-puff"],
      [1, "snap-jaw"],
      [12, "magma-spit"],
      [20, "mud-fling"],
      [32, "pyroclast"],
    ]),
    dex: {
      meaning: "Two-measure tooth",
      period: "Early Permian, ~295–272 million years ago",
      size: { kind: "length", meters: 3.5 },
      weightKg: 150,
      description:
        "Basks on warm rocks with its sail spread wide, soaking up heat before it moves.",
      funFact:
        "Dimetrodon is not a dinosaur. It is more closely related to mammals, including you, and died out about 40 million years before the first dinosaurs appeared.",
    },
  },
] as const satisfies readonly Species[];

export type SpeciesId = (typeof SPECIES)[number]["id"];

export const STARTER_SPECIES_IDS = [
  "stegosaurus",
  "baryonyx",
  "parasaurolophus",
] as const satisfies readonly SpeciesId[];
