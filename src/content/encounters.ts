import type { EncounterTable } from "@/domain/world/encounter";
import type { SpeciesId } from "./species";

interface ContentEncounterTable extends EncounterTable {
  readonly slots: readonly (EncounterTable["slots"][number] & { readonly speciesId: SpeciesId })[];
}

export const ENCOUNTER_TABLES = {
  // The fern thickets everywhere else; the lake shore and the dry terraces have wildlife of their own.
  "verdant-hollow": {
    rate: 0.12,
    slots: [
      { speciesId: "compsognathus", minLevel: 2, maxLevel: 4, weight: 40 },
      { speciesId: "dryosaurus", minLevel: 3, maxLevel: 5, weight: 30 },
      { speciesId: "heterodontosaurus", minLevel: 3, maxLevel: 5, weight: 25 },
      { speciesId: "cryolophosaurus", minLevel: 5, maxLevel: 5, weight: 5 },
    ],
    habitats: {
      Broadwater: [
        { speciesId: "dimorphodon", minLevel: 3, maxLevel: 5, weight: 35 },
        { speciesId: "compsognathus", minLevel: 2, maxLevel: 4, weight: 25 },
        { speciesId: "ceratodus", minLevel: 3, maxLevel: 5, weight: 20 },
        { speciesId: "dryosaurus", minLevel: 3, maxLevel: 5, weight: 15 },
        { speciesId: "cryolophosaurus", minLevel: 5, maxLevel: 5, weight: 5 },
      ],
      "Cycad Terraces": [
        { speciesId: "scelidosaurus", minLevel: 3, maxLevel: 5, weight: 35 },
        { speciesId: "heterodontosaurus", minLevel: 3, maxLevel: 5, weight: 25 },
        { speciesId: "fruitafossor", minLevel: 2, maxLevel: 4, weight: 25 },
        { speciesId: "compsognathus", minLevel: 2, maxLevel: 4, weight: 10 },
        { speciesId: "cryolophosaurus", minLevel: 5, maxLevel: 5, weight: 5 },
      ],
    },
  },
  // The fen everywhere else; the Camptosaurus herds that left Mossbank's reeds crowd the Far Lake.
  mirefen: {
    rate: 0.12,
    slots: [
      { speciesId: "camptosaurus", minLevel: 5, maxLevel: 7, weight: 26 },
      { speciesId: "limusaurus", minLevel: 5, maxLevel: 7, weight: 20 },
      { speciesId: "castorocauda", minLevel: 5, maxLevel: 8, weight: 17 },
      { speciesId: "ceratodus", minLevel: 6, maxLevel: 8, weight: 14 },
      { speciesId: "dimorphodon", minLevel: 6, maxLevel: 8, weight: 13 },
      { speciesId: "dilophosaurus", minLevel: 7, maxLevel: 9, weight: 10 },
    ],
    habitats: {
      "Far Lake": [
        { speciesId: "camptosaurus", minLevel: 5, maxLevel: 7, weight: 40 },
        { speciesId: "ceratodus", minLevel: 6, maxLevel: 8, weight: 20 },
        { speciesId: "castorocauda", minLevel: 5, maxLevel: 8, weight: 15 },
        { speciesId: "limusaurus", minLevel: 5, maxLevel: 7, weight: 10 },
        { speciesId: "dimorphodon", minLevel: 6, maxLevel: 8, weight: 5 },
        { speciesId: "dilophosaurus", minLevel: 7, maxLevel: 9, weight: 10 },
      ],
    },
  },
  // The beach everywhere else; under the spiral cliff, the shell-crushers and fliers keep to the rocks.
  "saltreef-coast": {
    rate: 0.12,
    slots: [
      { speciesId: "rhamphorhynchus", minLevel: 8, maxLevel: 11, weight: 24 },
      { speciesId: "plesiochelys", minLevel: 8, maxLevel: 11, weight: 20 },
      { speciesId: "belemnotheutis", minLevel: 8, maxLevel: 10, weight: 18 },
      { speciesId: "dimorphodon", minLevel: 9, maxLevel: 11, weight: 15 },
      { speciesId: "ichthyosaurus", minLevel: 9, maxLevel: 12, weight: 11 },
      { speciesId: "machimosaurus", minLevel: 10, maxLevel: 12, weight: 7 },
      { speciesId: "plesiosaurus", minLevel: 11, maxLevel: 12, weight: 5 },
    ],
    habitats: {
      "Spiral Rocks": [
        { speciesId: "machimosaurus", minLevel: 10, maxLevel: 12, weight: 30 },
        { speciesId: "dimorphodon", minLevel: 9, maxLevel: 11, weight: 30 },
        { speciesId: "plesiochelys", minLevel: 8, maxLevel: 11, weight: 20 },
        { speciesId: "belemnotheutis", minLevel: 8, maxLevel: 10, weight: 10 },
        { speciesId: "ichthyosaurus", minLevel: 9, maxLevel: 12, weight: 10 },
      ],
    },
  },
  // The island's grass everywhere else; the small long-necks feed in the Cropwood, and the spiral-shells
  // and fish-catchers keep to the north beach's shallows.
  "tidewalk-isle": {
    rate: 0.12,
    slots: [
      { speciesId: "compsognathus", minLevel: 12, maxLevel: 14, weight: 24 },
      { speciesId: "europasaurus", minLevel: 13, maxLevel: 16, weight: 22 },
      { speciesId: "perisphinctes", minLevel: 12, maxLevel: 15, weight: 18 },
      { speciesId: "rhamphorhynchus", minLevel: 12, maxLevel: 15, weight: 14 },
      { speciesId: "dilophosaurus", minLevel: 14, maxLevel: 16, weight: 12 },
      { speciesId: "juravenator", minLevel: 14, maxLevel: 16, weight: 10 },
    ],
    habitats: {
      Cropwood: [
        { speciesId: "europasaurus", minLevel: 13, maxLevel: 16, weight: 50 },
        { speciesId: "compsognathus", minLevel: 12, maxLevel: 14, weight: 20 },
        { speciesId: "juravenator", minLevel: 14, maxLevel: 16, weight: 20 },
        { speciesId: "dilophosaurus", minLevel: 14, maxLevel: 16, weight: 10 },
      ],
      "North Beach": [
        { speciesId: "perisphinctes", minLevel: 12, maxLevel: 15, weight: 45 },
        { speciesId: "rhamphorhynchus", minLevel: 12, maxLevel: 15, weight: 40 },
        { speciesId: "dilophosaurus", minLevel: 14, maxLevel: 16, weight: 15 },
      ],
    },
  },
  "redcrag-badlands": {
    rate: 0.12,
    slots: [
      { speciesId: "heterodontosaurus", minLevel: 11, maxLevel: 13, weight: 24 },
      { speciesId: "pterodactylus", minLevel: 11, maxLevel: 13, weight: 22 },
      { speciesId: "gargoyleosaurus", minLevel: 12, maxLevel: 14, weight: 15 },
      { speciesId: "kentrosaurus", minLevel: 12, maxLevel: 14, weight: 13 },
      { speciesId: "ornitholestes", minLevel: 13, maxLevel: 15, weight: 11 },
      { speciesId: "monolophosaurus", minLevel: 13, maxLevel: 15, weight: 10 },
      { speciesId: "guanlong", minLevel: 14, maxLevel: 15, weight: 5 },
    ],
  },
  // The open plains everywhere else; at the Warm Sands, where the long-necks bury their eggs, the
  // Ornitholestes wait for the hatchlings.
  "longneck-plains": {
    rate: 0.12,
    slots: [
      { speciesId: "dryosaurus", minLevel: 15, maxLevel: 17, weight: 26 },
      { speciesId: "ornitholestes", minLevel: 15, maxLevel: 17, weight: 22 },
      { speciesId: "pterodactylus", minLevel: 15, maxLevel: 18, weight: 16 },
      { speciesId: "camptosaurus", minLevel: 16, maxLevel: 18, weight: 14 },
      { speciesId: "gargoyleosaurus", minLevel: 16, maxLevel: 19, weight: 10 },
      { speciesId: "kentrosaurus", minLevel: 17, maxLevel: 19, weight: 7 },
      { speciesId: "camarasaurus", minLevel: 18, maxLevel: 19, weight: 3 },
      { speciesId: "torvosaurus", minLevel: 19, maxLevel: 19, weight: 2 },
    ],
    habitats: {
      "Warm Sands": [
        { speciesId: "ornitholestes", minLevel: 15, maxLevel: 17, weight: 40 },
        { speciesId: "camarasaurus", minLevel: 18, maxLevel: 19, weight: 20 },
        { speciesId: "dryosaurus", minLevel: 15, maxLevel: 17, weight: 20 },
        { speciesId: "pterodactylus", minLevel: 15, maxLevel: 18, weight: 20 },
      ],
    },
  },
  "greypine-heights": {
    rate: 0.12,
    slots: [
      { speciesId: "anchiornis", minLevel: 19, maxLevel: 21, weight: 25 },
      { speciesId: "heterodontosaurus", minLevel: 19, maxLevel: 21, weight: 22 },
      { speciesId: "guanlong", minLevel: 20, maxLevel: 22, weight: 18 },
      { speciesId: "huayangosaurus", minLevel: 20, maxLevel: 22, weight: 14 },
      { speciesId: "limusaurus", minLevel: 20, maxLevel: 23, weight: 12 },
      { speciesId: "scelidosaurus", minLevel: 21, maxLevel: 23, weight: 10 },
      { speciesId: "yi", minLevel: 21, maxLevel: 23, weight: 6 },
      { speciesId: "monolophosaurus", minLevel: 22, maxLevel: 23, weight: 5 },
      { speciesId: "megalosaurus", minLevel: 22, maxLevel: 23, weight: 3 },
    ],
  },
  // The lagoon shore everywhere else; the swimmers come in at the Reef Gate, and only the stone-birds,
  // the dart-squid and the small hunters go near the Bitter Shallows.
  "stillwater-lagoon": {
    rate: 0.12,
    slots: [
      { speciesId: "archaeopteryx", minLevel: 24, maxLevel: 26, weight: 24 },
      { speciesId: "juravenator", minLevel: 24, maxLevel: 26, weight: 22 },
      { speciesId: "dimorphodon", minLevel: 24, maxLevel: 27, weight: 16 },
      { speciesId: "machimosaurus", minLevel: 25, maxLevel: 27, weight: 15 },
      { speciesId: "belemnotheutis", minLevel: 24, maxLevel: 27, weight: 14 },
      { speciesId: "plesiosaurus", minLevel: 25, maxLevel: 28, weight: 13 },
      { speciesId: "ceratosaurus", minLevel: 26, maxLevel: 28, weight: 10 },
    ],
    habitats: {
      "Reef Gate": [
        { speciesId: "plesiosaurus", minLevel: 25, maxLevel: 28, weight: 35 },
        { speciesId: "belemnotheutis", minLevel: 24, maxLevel: 27, weight: 30 },
        { speciesId: "machimosaurus", minLevel: 25, maxLevel: 27, weight: 20 },
        { speciesId: "dimorphodon", minLevel: 24, maxLevel: 27, weight: 15 },
        { speciesId: "liopleurodon", minLevel: 27, maxLevel: 28, weight: 4 },
      ],
      "Bitter Shallows": [
        { speciesId: "archaeopteryx", minLevel: 24, maxLevel: 26, weight: 35 },
        { speciesId: "belemnotheutis", minLevel: 24, maxLevel: 27, weight: 35 },
        { speciesId: "juravenator", minLevel: 24, maxLevel: 26, weight: 30 },
      ],
    },
  },
  // The dry basin everywhere else; the herds drink at the last pool, and graze the reeds of the
  // Greenline where the river still runs under the sand.
  "lastwater-basin": {
    rate: 0.12,
    slots: [
      { speciesId: "fruitafossor", minLevel: 28, maxLevel: 30, weight: 22 },
      { speciesId: "ceratodus", minLevel: 28, maxLevel: 31, weight: 18 },
      { speciesId: "diplodocus", minLevel: 29, maxLevel: 31, weight: 16 },
      { speciesId: "camptosaurus", minLevel: 28, maxLevel: 30, weight: 13 },
      { speciesId: "stegosaurus", minLevel: 29, maxLevel: 32, weight: 12 },
      { speciesId: "ceratosaurus", minLevel: 30, maxLevel: 32, weight: 10 },
      { speciesId: "brachiosaurus", minLevel: 31, maxLevel: 32, weight: 6 },
      { speciesId: "allosaurus", minLevel: 31, maxLevel: 32, weight: 3 },
    ],
    habitats: {
      Lastwater: [
        { speciesId: "ceratodus", minLevel: 28, maxLevel: 31, weight: 30 },
        { speciesId: "diplodocus", minLevel: 29, maxLevel: 31, weight: 25 },
        { speciesId: "stegosaurus", minLevel: 29, maxLevel: 32, weight: 15 },
        { speciesId: "ceratosaurus", minLevel: 30, maxLevel: 32, weight: 15 },
        { speciesId: "brachiosaurus", minLevel: 31, maxLevel: 32, weight: 15 },
        { speciesId: "allosaurus", minLevel: 31, maxLevel: 32, weight: 5 },
      ],
      Greenline: [
        { speciesId: "camptosaurus", minLevel: 28, maxLevel: 30, weight: 35 },
        { speciesId: "diplodocus", minLevel: 29, maxLevel: 31, weight: 25 },
        { speciesId: "stegosaurus", minLevel: 29, maxLevel: 32, weight: 20 },
        { speciesId: "ceratodus", minLevel: 28, maxLevel: 31, weight: 10 },
        { speciesId: "fruitafossor", minLevel: 28, maxLevel: 30, weight: 10 },
      ],
    },
  },
  // The pines everywhere else; the net-thieves swim the lake, with eye-wings over the water and crested
  // hunters on its shore.
  "ashmere-woods": {
    rate: 0.12,
    slots: [
      { speciesId: "kalligramma", minLevel: 32, maxLevel: 34, weight: 24 },
      { speciesId: "volaticotherium", minLevel: 32, maxLevel: 35, weight: 22 },
      { speciesId: "castorocauda", minLevel: 33, maxLevel: 35, weight: 16 },
      { speciesId: "anchiornis", minLevel: 32, maxLevel: 34, weight: 12 },
      { speciesId: "yi", minLevel: 33, maxLevel: 35, weight: 10 },
      { speciesId: "monolophosaurus", minLevel: 34, maxLevel: 36, weight: 11 },
      { speciesId: "mamenchisaurus", minLevel: 35, maxLevel: 36, weight: 5 },
    ],
    habitats: {
      Ashmere: [
        { speciesId: "castorocauda", minLevel: 33, maxLevel: 35, weight: 40 },
        { speciesId: "kalligramma", minLevel: 32, maxLevel: 34, weight: 25 },
        { speciesId: "monolophosaurus", minLevel: 34, maxLevel: 36, weight: 20 },
        { speciesId: "volaticotherium", minLevel: 32, maxLevel: 35, weight: 15 },
      ],
    },
  },
  // The strand everywhere else; the striped hunters keep to their great nest, the turtle mothers to the
  // beach, and the turtle-crushers wait for them at the river mouth.
  emberstrand: {
    rate: 0.12,
    slots: [
      { speciesId: "plesiochelys", minLevel: 36, maxLevel: 38, weight: 22 },
      { speciesId: "lourinhanosaurus", minLevel: 36, maxLevel: 39, weight: 20 },
      { speciesId: "machimosaurus", minLevel: 36, maxLevel: 38, weight: 14 },
      { speciesId: "rhamphorhynchus", minLevel: 36, maxLevel: 38, weight: 14 },
      { speciesId: "miragaia", minLevel: 37, maxLevel: 40, weight: 13 },
      { speciesId: "dryosaurus", minLevel: 36, maxLevel: 38, weight: 11 },
      { speciesId: "torvosaurus", minLevel: 39, maxLevel: 40, weight: 4 },
    ],
    habitats: {
      "Great Nest": [
        { speciesId: "lourinhanosaurus", minLevel: 36, maxLevel: 39, weight: 60 },
        { speciesId: "dryosaurus", minLevel: 36, maxLevel: 38, weight: 25 },
        { speciesId: "rhamphorhynchus", minLevel: 36, maxLevel: 38, weight: 15 },
      ],
      "Moonwash Beach": [
        { speciesId: "plesiochelys", minLevel: 36, maxLevel: 38, weight: 50 },
        { speciesId: "machimosaurus", minLevel: 36, maxLevel: 38, weight: 25 },
        { speciesId: "rhamphorhynchus", minLevel: 36, maxLevel: 38, weight: 25 },
      ],
      Rivermouth: [
        { speciesId: "machimosaurus", minLevel: 36, maxLevel: 38, weight: 40 },
        { speciesId: "plesiochelys", minLevel: 36, maxLevel: 38, weight: 20 },
        { speciesId: "miragaia", minLevel: 37, maxLevel: 40, weight: 20 },
        { speciesId: "rhamphorhynchus", minLevel: 36, maxLevel: 38, weight: 20 },
      ],
    },
  },
  // The ash fields everywhere else; the hunters keep to the warm black flows, and the beaked grubbers
  // to the soft ash of the beds.
  "cinder-gate": {
    rate: 0.12,
    slots: [
      { speciesId: "hyperodapedon", minLevel: 40, maxLevel: 42, weight: 24 },
      { speciesId: "coelophysis", minLevel: 40, maxLevel: 42, weight: 18 },
      { speciesId: "saurosuchus", minLevel: 41, maxLevel: 44, weight: 18 },
      { speciesId: "desmatosuchus", minLevel: 40, maxLevel: 43, weight: 14 },
      { speciesId: "postosuchus", minLevel: 41, maxLevel: 44, weight: 14 },
      { speciesId: "herrerasaurus", minLevel: 41, maxLevel: 43, weight: 12 },
      { speciesId: "eoraptor", minLevel: 40, maxLevel: 42, weight: 10 },
    ],
    habitats: {
      "Black Flows": [
        { speciesId: "saurosuchus", minLevel: 41, maxLevel: 44, weight: 35 },
        { speciesId: "herrerasaurus", minLevel: 41, maxLevel: 43, weight: 30 },
        { speciesId: "postosuchus", minLevel: 41, maxLevel: 44, weight: 20 },
        { speciesId: "eoraptor", minLevel: 40, maxLevel: 42, weight: 15 },
      ],
      "Ash Beds": [
        { speciesId: "hyperodapedon", minLevel: 40, maxLevel: 42, weight: 45 },
        { speciesId: "eoraptor", minLevel: 40, maxLevel: 42, weight: 25 },
        { speciesId: "desmatosuchus", minLevel: 40, maxLevel: 43, weight: 20 },
        { speciesId: "herrerasaurus", minLevel: 41, maxLevel: 43, weight: 10 },
      ],
    },
  },
  // The open brush everywhere else; the tusked Placerias hold what water is left in the riverbed, and
  // the beaked Kannemeyeria crop the forkfern by Redfold, where the plume-lizards live.
  "redbed-flats": {
    rate: 0.12,
    slots: [
      { speciesId: "plateosaurus", minLevel: 43, maxLevel: 45, weight: 24 },
      { speciesId: "cynognathus", minLevel: 43, maxLevel: 46, weight: 22 },
      { speciesId: "hyperodapedon", minLevel: 43, maxLevel: 45, weight: 16 },
      { speciesId: "coelophysis", minLevel: 43, maxLevel: 45, weight: 14 },
      { speciesId: "desmatosuchus", minLevel: 44, maxLevel: 46, weight: 12 },
      { speciesId: "placerias", minLevel: 44, maxLevel: 46, weight: 8 },
      { speciesId: "postosuchus", minLevel: 45, maxLevel: 47, weight: 4 },
      { speciesId: "kannemeyeria", minLevel: 44, maxLevel: 46, weight: 4 },
      { speciesId: "lystrosaurus", minLevel: 43, maxLevel: 45, weight: 10 },
    ],
    habitats: {
      "Forkfern Slope": [
        { speciesId: "kannemeyeria", minLevel: 44, maxLevel: 46, weight: 40 },
        { speciesId: "longisquama", minLevel: 43, maxLevel: 45, weight: 30 },
        { speciesId: "plateosaurus", minLevel: 43, maxLevel: 45, weight: 15 },
        { speciesId: "cynognathus", minLevel: 44, maxLevel: 46, weight: 15 },
      ],
      "Water Holes": [
        { speciesId: "placerias", minLevel: 44, maxLevel: 47, weight: 40 },
        { speciesId: "hyperodapedon", minLevel: 43, maxLevel: 45, weight: 20 },
        { speciesId: "plateosaurus", minLevel: 43, maxLevel: 45, weight: 16 },
        { speciesId: "cynognathus", minLevel: 44, maxLevel: 46, weight: 12 },
        { speciesId: "postosuchus", minLevel: 45, maxLevel: 47, weight: 12 },
      ],
    },
  },
  // The reeds and ferns everywhere else; the Metoposaurus crowd into the last mud of one pool.
  "monsoon-fens": {
    rate: 0.12,
    slots: [
      { speciesId: "hyperodapedon", minLevel: 46, maxLevel: 48, weight: 20 },
      { speciesId: "metoposaurus", minLevel: 46, maxLevel: 49, weight: 18 },
      { speciesId: "gerrothorax", minLevel: 46, maxLevel: 48, weight: 16 },
      { speciesId: "ceratodus", minLevel: 46, maxLevel: 48, weight: 14 },
      { speciesId: "plateosaurus", minLevel: 46, maxLevel: 48, weight: 12 },
      { speciesId: "coelophysis", minLevel: 47, maxLevel: 49, weight: 10 },
      { speciesId: "postosuchus", minLevel: 48, maxLevel: 50, weight: 10 },
      { speciesId: "diplocaulus", minLevel: 46, maxLevel: 48, weight: 10 },
      { speciesId: "eryops", minLevel: 47, maxLevel: 49, weight: 6 },
      { speciesId: "mastodonsaurus", minLevel: 49, maxLevel: 50, weight: 3 },
    ],
    habitats: {
      "Packed Pool": [
        { speciesId: "metoposaurus", minLevel: 46, maxLevel: 49, weight: 45 },
        { speciesId: "gerrothorax", minLevel: 46, maxLevel: 48, weight: 25 },
        { speciesId: "ceratodus", minLevel: 46, maxLevel: 48, weight: 15 },
        { speciesId: "hyperodapedon", minLevel: 46, maxLevel: 48, weight: 15 },
      ],
    },
  },
  // The open shallows everywhere else; the shell-crushers come up onto the beds at low tide.
  "tethys-shallows": {
    rate: 0.12,
    slots: [
      { speciesId: "atopodentatus", minLevel: 48, maxLevel: 50, weight: 22 },
      { speciesId: "henodus", minLevel: 48, maxLevel: 50, weight: 18 },
      { speciesId: "nothosaurus", minLevel: 48, maxLevel: 51, weight: 18 },
      { speciesId: "tanystropheus", minLevel: 49, maxLevel: 51, weight: 16 },
      { speciesId: "eudimorphodon", minLevel: 48, maxLevel: 50, weight: 14 },
      { speciesId: "placodus", minLevel: 49, maxLevel: 52, weight: 12 },
    ],
    habitats: {
      "Inner Beds": [
        { speciesId: "placodus", minLevel: 48, maxLevel: 51, weight: 40 },
        { speciesId: "henodus", minLevel: 48, maxLevel: 50, weight: 30 },
        { speciesId: "atopodentatus", minLevel: 48, maxLevel: 50, weight: 20 },
        { speciesId: "eudimorphodon", minLevel: 48, maxLevel: 50, weight: 10 },
      ],
      "Outer Beds": [
        { speciesId: "placodus", minLevel: 49, maxLevel: 52, weight: 35 },
        { speciesId: "henodus", minLevel: 49, maxLevel: 51, weight: 30 },
        { speciesId: "nothosaurus", minLevel: 50, maxLevel: 52, weight: 20 },
        { speciesId: "atopodentatus", minLevel: 49, maxLevel: 51, weight: 15 },
      ],
    },
  },
  // The clifftop grass everywhere else; the sea swimmers keep to the bay, and the hunters to its mouth.
  "panthalassa-reach": {
    rate: 0.12,
    slots: [
      { speciesId: "hyperodapedon", minLevel: 52, maxLevel: 54, weight: 35 },
      { speciesId: "eudimorphodon", minLevel: 52, maxLevel: 54, weight: 25 },
      { speciesId: "coelophysis", minLevel: 52, maxLevel: 54, weight: 25 },
      { speciesId: "saurosuchus", minLevel: 53, maxLevel: 55, weight: 15 },
    ],
    habitats: {
      "Calving Bay": [
        { speciesId: "mixosaurus", minLevel: 52, maxLevel: 54, weight: 35 },
        { speciesId: "tanystropheus", minLevel: 52, maxLevel: 55, weight: 25 },
        { speciesId: "nothosaurus", minLevel: 53, maxLevel: 55, weight: 20 },
        { speciesId: "eudimorphodon", minLevel: 52, maxLevel: 54, weight: 15 },
        { speciesId: "shonisaurus", minLevel: 54, maxLevel: 56, weight: 5 },
      ],
      "Bay Mouth": [
        { speciesId: "cymbospondylus", minLevel: 53, maxLevel: 56, weight: 45 },
        { speciesId: "mixosaurus", minLevel: 52, maxLevel: 54, weight: 30 },
        { speciesId: "nothosaurus", minLevel: 53, maxLevel: 55, weight: 25 },
        { speciesId: "helicoprion", minLevel: 54, maxLevel: 56, weight: 12 },
      ],
    },
  },
  // The scrub everywhere else; the sail-backs bask on the rocks, and the wallowers keep to the last spring's
  // mud, where the old hunter waits for them.
  "dry-heart": {
    rate: 0.12,
    slots: [
      { speciesId: "moschops", minLevel: 55, maxLevel: 57, weight: 22 },
      { speciesId: "dimetrodon", minLevel: 55, maxLevel: 57, weight: 20 },
      { speciesId: "estemmenosuchus", minLevel: 55, maxLevel: 58, weight: 18 },
      { speciesId: "scutosaurus", minLevel: 54, maxLevel: 57, weight: 14 },
      { speciesId: "edaphosaurus", minLevel: 55, maxLevel: 57, weight: 14 },
      { speciesId: "gorgonops", minLevel: 56, maxLevel: 58, weight: 12 },
      { speciesId: "coelurosauravus", minLevel: 54, maxLevel: 56, weight: 12 },
      { speciesId: "inostrancevia", minLevel: 57, maxLevel: 58, weight: 3 },
    ],
    habitats: {
      "Sail Rocks": [
        { speciesId: "dimetrodon", minLevel: 54, maxLevel: 57, weight: 45 },
        { speciesId: "edaphosaurus", minLevel: 54, maxLevel: 57, weight: 30 },
        { speciesId: "gorgonops", minLevel: 56, maxLevel: 58, weight: 25 },
      ],
      "Last Spring": [
        { speciesId: "scutosaurus", minLevel: 55, maxLevel: 58, weight: 40 },
        { speciesId: "estemmenosuchus", minLevel: 55, maxLevel: 58, weight: 35 },
        { speciesId: "moschops", minLevel: 55, maxLevel: 57, weight: 25 },
        { speciesId: "inostrancevia", minLevel: 57, maxLevel: 58, weight: 5 },
      ],
    },
  },
  // The bracken and ferns between the slopes; each nesting slope, the red ferns and the tarn have their own.
  "fernwall-highlands": {
    rate: 0.12,
    slots: [
      { speciesId: "mussaurus", minLevel: 57, maxLevel: 59, weight: 22 },
      { speciesId: "sharovipteryx", minLevel: 57, maxLevel: 59, weight: 18 },
      { speciesId: "plateosaurus", minLevel: 57, maxLevel: 59, weight: 16 },
      { speciesId: "preondactylus", minLevel: 57, maxLevel: 59, weight: 14 },
      { speciesId: "riojasaurus", minLevel: 58, maxLevel: 60, weight: 12 },
      { speciesId: "erythrosuchus", minLevel: 58, maxLevel: 60, weight: 10 },
      { speciesId: "herrerasaurus", minLevel: 57, maxLevel: 59, weight: 8 },
    ],
    habitats: {
      "Oldest Slope": [
        { speciesId: "riojasaurus", minLevel: 58, maxLevel: 60, weight: 45 },
        { speciesId: "plateosaurus", minLevel: 57, maxLevel: 59, weight: 25 },
        { speciesId: "sharovipteryx", minLevel: 57, maxLevel: 59, weight: 15 },
        { speciesId: "erythrosuchus", minLevel: 59, maxLevel: 60, weight: 15 },
      ],
      "Hatchling Slope": [
        { speciesId: "mussaurus", minLevel: 57, maxLevel: 59, weight: 60 },
        { speciesId: "sharovipteryx", minLevel: 57, maxLevel: 58, weight: 25 },
        { speciesId: "erythrosuchus", minLevel: 58, maxLevel: 60, weight: 15 },
      ],
      "Red Ferns": [
        { speciesId: "erythrosuchus", minLevel: 58, maxLevel: 60, weight: 50 },
        { speciesId: "mussaurus", minLevel: 57, maxLevel: 59, weight: 25 },
        { speciesId: "sharovipteryx", minLevel: 57, maxLevel: 59, weight: 25 },
      ],
      "Tarn Ledges": [
        { speciesId: "preondactylus", minLevel: 57, maxLevel: 59, weight: 55 },
        { speciesId: "sharovipteryx", minLevel: 57, maxLevel: 59, weight: 25 },
        { speciesId: "plateosaurus", minLevel: 57, maxLevel: 59, weight: 20 },
      ],
    },
  },
  // The downs' grass; the cliff-top fliers, the shallows under the cliffs, the river mouth and the
  // turtles' beach each have their own.
  "chalk-coast": {
    rate: 0.12,
    slots: [
      { speciesId: "pteranodon", minLevel: 60, maxLevel: 62, weight: 60 },
      { speciesId: "xiphactinus", minLevel: 60, maxLevel: 62, weight: 25 },
      { speciesId: "archelon", minLevel: 60, maxLevel: 62, weight: 15 },
      { speciesId: "hesperornis", minLevel: 60, maxLevel: 62, weight: 12 },
    ],
    habitats: {
      "Cliff Downs": [
        { speciesId: "pteranodon", minLevel: 60, maxLevel: 62, weight: 70 },
        { speciesId: "hatzegopteryx", minLevel: 61, maxLevel: 63, weight: 30 },
      ],
      "Shell Shallows": [
        { speciesId: "xiphactinus", minLevel: 60, maxLevel: 62, weight: 40 },
        { speciesId: "elasmosaurus", minLevel: 61, maxLevel: 63, weight: 30 },
        { speciesId: "archelon", minLevel: 60, maxLevel: 62, weight: 20 },
        { speciesId: "pteranodon", minLevel: 60, maxLevel: 62, weight: 10 },
        { speciesId: "hesperornis", minLevel: 60, maxLevel: 62, weight: 20 },
      ],
      "River Mouth": [
        { speciesId: "xiphactinus", minLevel: 60, maxLevel: 62, weight: 45 },
        { speciesId: "elasmosaurus", minLevel: 61, maxLevel: 63, weight: 25 },
        { speciesId: "pteranodon", minLevel: 60, maxLevel: 62, weight: 25 },
        { speciesId: "mosasaurus", minLevel: 62, maxLevel: 63, weight: 5 },
        { speciesId: "hesperornis", minLevel: 60, maxLevel: 62, weight: 30 },
      ],
      "Turtle Beach": [
        { speciesId: "archelon", minLevel: 60, maxLevel: 62, weight: 55 },
        { speciesId: "pteranodon", minLevel: 60, maxLevel: 62, weight: 45 },
      ],
    },
  },
  // The forest floor; the grazers' glade, the canopy, the hunters' wood and the river's far bank
  // each have their own.
  wealdwood: {
    rate: 0.12,
    slots: [
      { speciesId: "psittacosaurus", minLevel: 62, maxLevel: 64, weight: 40 },
      { speciesId: "iguanodon", minLevel: 63, maxLevel: 65, weight: 25 },
      { speciesId: "microraptor", minLevel: 62, maxLevel: 64, weight: 20 },
      { speciesId: "deinonychus", minLevel: 63, maxLevel: 65, weight: 15 },
      { speciesId: "repenomamus", minLevel: 62, maxLevel: 64, weight: 18 },
      { speciesId: "tupandactylus", minLevel: 63, maxLevel: 65, weight: 8 },
    ],
    habitats: {
      "Iguanodon Glade": [
        { speciesId: "iguanodon", minLevel: 63, maxLevel: 65, weight: 55 },
        { speciesId: "psittacosaurus", minLevel: 62, maxLevel: 64, weight: 30 },
        { speciesId: "deinonychus", minLevel: 63, maxLevel: 65, weight: 15 },
        { speciesId: "repenomamus", minLevel: 62, maxLevel: 64, weight: 20 },
      ],
      "Feather Canopy": [
        { speciesId: "microraptor", minLevel: 62, maxLevel: 64, weight: 60 },
        { speciesId: "psittacosaurus", minLevel: 62, maxLevel: 64, weight: 25 },
        { speciesId: "deinonychus", minLevel: 63, maxLevel: 65, weight: 15 },
        { speciesId: "tupandactylus", minLevel: 63, maxLevel: 65, weight: 35 },
      ],
      "Sickle Wood": [
        { speciesId: "deinonychus", minLevel: 63, maxLevel: 65, weight: 50 },
        { speciesId: "psittacosaurus", minLevel: 62, maxLevel: 64, weight: 25 },
        { speciesId: "microraptor", minLevel: 62, maxLevel: 64, weight: 15 },
        { speciesId: "iguanodon", minLevel: 63, maxLevel: 65, weight: 10 },
        { speciesId: "repenomamus", minLevel: 62, maxLevel: 64, weight: 15 },
      ],
      "Fishing Banks": [
        { speciesId: "baryonyx", minLevel: 64, maxLevel: 66, weight: 45 },
        { speciesId: "iguanodon", minLevel: 63, maxLevel: 65, weight: 20 },
        { speciesId: "psittacosaurus", minLevel: 62, maxLevel: 64, weight: 20 },
        { speciesId: "microraptor", minLevel: 62, maxLevel: 64, weight: 15 },
      ],
    },
  },
  // The bracken under the pines; the herds' valley, the dark pines, the ford and the heaps under
  // the moss each have their own.
  "longnight-forest": {
    rate: 0.12,
    slots: [
      { speciesId: "edmontosaurus", minLevel: 65, maxLevel: 67, weight: 40 },
      { speciesId: "troodon", minLevel: 65, maxLevel: 67, weight: 25 },
      { speciesId: "pachyrhinosaurus", minLevel: 66, maxLevel: 68, weight: 20 },
      { speciesId: "borealopelta", minLevel: 66, maxLevel: 68, weight: 15 },
      { speciesId: "leaellynasaura", minLevel: 65, maxLevel: 67, weight: 20 },
    ],
    habitats: {
      "Herd Valley": [
        { speciesId: "edmontosaurus", minLevel: 65, maxLevel: 67, weight: 60 },
        { speciesId: "pachyrhinosaurus", minLevel: 66, maxLevel: 68, weight: 25 },
        { speciesId: "troodon", minLevel: 65, maxLevel: 67, weight: 15 },
        { speciesId: "nanuqsaurus", minLevel: 67, maxLevel: 68, weight: 6 },
      ],
      "Dark Pines": [
        { speciesId: "troodon", minLevel: 65, maxLevel: 67, weight: 55 },
        { speciesId: "borealopelta", minLevel: 66, maxLevel: 68, weight: 25 },
        { speciesId: "edmontosaurus", minLevel: 65, maxLevel: 67, weight: 20 },
        { speciesId: "leaellynasaura", minLevel: 65, maxLevel: 67, weight: 20 },
        { speciesId: "nanuqsaurus", minLevel: 67, maxLevel: 68, weight: 12 },
      ],
      "Drowned Ford": [
        { speciesId: "pachyrhinosaurus", minLevel: 66, maxLevel: 68, weight: 55 },
        { speciesId: "edmontosaurus", minLevel: 65, maxLevel: 67, weight: 30 },
        { speciesId: "troodon", minLevel: 65, maxLevel: 67, weight: 15 },
      ],
      "Moss Heaps": [
        { speciesId: "borealopelta", minLevel: 66, maxLevel: 68, weight: 45 },
        { speciesId: "troodon", minLevel: 65, maxLevel: 67, weight: 30 },
        { speciesId: "edmontosaurus", minLevel: 65, maxLevel: 67, weight: 25 },
        { speciesId: "leaellynasaura", minLevel: 65, maxLevel: 67, weight: 40 },
      ],
    },
  },
  // The plain's grass; the horned herds' plain, the dome-heads' rocks, the club-tails' thicket and
  // the lake where everything drinks each have their own.
  hornfield: {
    rate: 0.12,
    slots: [
      { speciesId: "triceratops", minLevel: 69, maxLevel: 71, weight: 30 },
      { speciesId: "styracosaurus", minLevel: 69, maxLevel: 71, weight: 25 },
      { speciesId: "pachycephalosaurus", minLevel: 69, maxLevel: 71, weight: 20 },
      { speciesId: "ankylosaurus", minLevel: 70, maxLevel: 72, weight: 15 },
      { speciesId: "edmontosaurus", minLevel: 69, maxLevel: 71, weight: 10 },
    ],
    habitats: {
      "Horn Plain": [
        { speciesId: "triceratops", minLevel: 69, maxLevel: 71, weight: 45 },
        { speciesId: "styracosaurus", minLevel: 69, maxLevel: 71, weight: 35 },
        { speciesId: "edmontosaurus", minLevel: 69, maxLevel: 71, weight: 20 },
      ],
      "Dome Rocks": [
        { speciesId: "pachycephalosaurus", minLevel: 69, maxLevel: 71, weight: 60 },
        { speciesId: "styracosaurus", minLevel: 69, maxLevel: 71, weight: 20 },
        { speciesId: "ankylosaurus", minLevel: 70, maxLevel: 72, weight: 20 },
      ],
      "Club Thicket": [
        { speciesId: "ankylosaurus", minLevel: 70, maxLevel: 72, weight: 55 },
        { speciesId: "pachycephalosaurus", minLevel: 69, maxLevel: 71, weight: 25 },
        { speciesId: "triceratops", minLevel: 69, maxLevel: 71, weight: 20 },
      ],
      Hornwater: [
        { speciesId: "triceratops", minLevel: 69, maxLevel: 71, weight: 40 },
        { speciesId: "edmontosaurus", minLevel: 69, maxLevel: 71, weight: 35 },
        { speciesId: "ankylosaurus", minLevel: 70, maxLevel: 72, weight: 20 },
        { speciesId: "tyrannosaurus", minLevel: 71, maxLevel: 72, weight: 5 },
      ],
    },
  },
  // The scrub on the dunes; the cliff foot, the nesting dunes and the oasis each have their own.
  "flaming-cliffs": {
    rate: 0.12,
    slots: [
      { speciesId: "protoceratops", minLevel: 72, maxLevel: 74, weight: 35 },
      { speciesId: "velociraptor", minLevel: 72, maxLevel: 74, weight: 30 },
      { speciesId: "oviraptor", minLevel: 72, maxLevel: 74, weight: 25 },
      { speciesId: "deinocheirus", minLevel: 73, maxLevel: 75, weight: 10 },
      { speciesId: "mononykus", minLevel: 72, maxLevel: 74, weight: 20 },
    ],
    habitats: {
      "Red Cliffs": [
        { speciesId: "velociraptor", minLevel: 72, maxLevel: 74, weight: 50 },
        { speciesId: "protoceratops", minLevel: 72, maxLevel: 74, weight: 35 },
        { speciesId: "oviraptor", minLevel: 72, maxLevel: 74, weight: 15 },
        { speciesId: "mononykus", minLevel: 72, maxLevel: 74, weight: 25 },
      ],
      "Egg Dunes": [
        { speciesId: "oviraptor", minLevel: 72, maxLevel: 74, weight: 55 },
        { speciesId: "protoceratops", minLevel: 72, maxLevel: 74, weight: 30 },
        { speciesId: "velociraptor", minLevel: 72, maxLevel: 74, weight: 15 },
        { speciesId: "mononykus", minLevel: 72, maxLevel: 74, weight: 15 },
      ],
      "The Oasis": [
        { speciesId: "deinocheirus", minLevel: 73, maxLevel: 75, weight: 40 },
        { speciesId: "protoceratops", minLevel: 72, maxLevel: 74, weight: 25 },
        { speciesId: "oviraptor", minLevel: 72, maxLevel: 74, weight: 20 },
        { speciesId: "therizinosaurus", minLevel: 73, maxLevel: 75, weight: 15 },
      ],
    },
  },
  // The river country's grass; the reed beds, the crocodiles' bend, the hunters' wood, the sail-backs'
  // shallows and the far bank each have their own.
  greatriver: {
    rate: 0.12,
    slots: [
      { speciesId: "corythosaurus", minLevel: 76, maxLevel: 78, weight: 30 },
      { speciesId: "parasaurolophus", minLevel: 76, maxLevel: 78, weight: 20 },
      { speciesId: "deinosuchus", minLevel: 76, maxLevel: 78, weight: 20 },
      { speciesId: "spinosaurus", minLevel: 76, maxLevel: 78, weight: 15 },
      { speciesId: "carcharodontosaurus", minLevel: 77, maxLevel: 79, weight: 10 },
      { speciesId: "sarcosuchus", minLevel: 77, maxLevel: 79, weight: 5 },
    ],
    habitats: {
      "Reed Beds": [
        { speciesId: "corythosaurus", minLevel: 76, maxLevel: 78, weight: 50 },
        { speciesId: "parasaurolophus", minLevel: 76, maxLevel: 78, weight: 40 },
        { speciesId: "deinosuchus", minLevel: 76, maxLevel: 78, weight: 10 },
      ],
      "Croc Bend": [
        { speciesId: "deinosuchus", minLevel: 76, maxLevel: 78, weight: 55 },
        { speciesId: "sarcosuchus", minLevel: 77, maxLevel: 79, weight: 25 },
        { speciesId: "corythosaurus", minLevel: 76, maxLevel: 78, weight: 20 },
      ],
      "Hunters' Wood": [
        { speciesId: "carcharodontosaurus", minLevel: 77, maxLevel: 79, weight: 50 },
        { speciesId: "corythosaurus", minLevel: 76, maxLevel: 78, weight: 30 },
        { speciesId: "parasaurolophus", minLevel: 76, maxLevel: 78, weight: 20 },
      ],
      "Sail Shallows": [
        { speciesId: "spinosaurus", minLevel: 76, maxLevel: 78, weight: 55 },
        { speciesId: "deinosuchus", minLevel: 76, maxLevel: 78, weight: 25 },
        { speciesId: "parasaurolophus", minLevel: 76, maxLevel: 78, weight: 20 },
      ],
      "Far Bank": [
        { speciesId: "sarcosuchus", minLevel: 77, maxLevel: 79, weight: 40 },
        { speciesId: "carcharodontosaurus", minLevel: 77, maxLevel: 79, weight: 30 },
        { speciesId: "corythosaurus", minLevel: 76, maxLevel: 78, weight: 30 },
      ],
    },
  },
  // The dry grass of the red plains; the giants' walk, their nests, the mesa rim and the line's end
  // each have their own.
  "titan-plains": {
    rate: 0.12,
    slots: [
      { speciesId: "argentinosaurus", minLevel: 78, maxLevel: 80, weight: 25 },
      { speciesId: "carnotaurus", minLevel: 78, maxLevel: 80, weight: 25 },
      { speciesId: "euoplocephalus", minLevel: 78, maxLevel: 80, weight: 25 },
      { speciesId: "quetzalcoatlus", minLevel: 78, maxLevel: 80, weight: 20 },
      { speciesId: "carcharodontosaurus", minLevel: 79, maxLevel: 80, weight: 5 },
      { speciesId: "amargasaurus", minLevel: 78, maxLevel: 80, weight: 18 },
    ],
    habitats: {
      "Giants' Walk": [
        { speciesId: "argentinosaurus", minLevel: 78, maxLevel: 80, weight: 60 },
        { speciesId: "carnotaurus", minLevel: 78, maxLevel: 80, weight: 25 },
        { speciesId: "euoplocephalus", minLevel: 78, maxLevel: 80, weight: 15 },
      ],
      "Nesting Grounds": [
        { speciesId: "carnotaurus", minLevel: 78, maxLevel: 80, weight: 55 },
        { speciesId: "argentinosaurus", minLevel: 78, maxLevel: 80, weight: 30 },
        { speciesId: "carcharodontosaurus", minLevel: 79, maxLevel: 80, weight: 15 },
      ],
      "Mesa Rim": [
        { speciesId: "quetzalcoatlus", minLevel: 78, maxLevel: 80, weight: 55 },
        { speciesId: "euoplocephalus", minLevel: 78, maxLevel: 80, weight: 35 },
        { speciesId: "carnotaurus", minLevel: 78, maxLevel: 80, weight: 10 },
        { speciesId: "amargasaurus", minLevel: 78, maxLevel: 80, weight: 30 },
      ],
      "Line's End": [
        { speciesId: "argentinosaurus", minLevel: 78, maxLevel: 80, weight: 40 },
        { speciesId: "quetzalcoatlus", minLevel: 78, maxLevel: 80, weight: 30 },
        { speciesId: "euoplocephalus", minLevel: 78, maxLevel: 80, weight: 30 },
        { speciesId: "amargasaurus", minLevel: 78, maxLevel: 80, weight: 20 },
      ],
    },
  },
  // The reeds and thickets everywhere else; the pools, the thicket, the old bank and the bay each have their own.
  coalwater: {
    rate: 0.12,
    slots: [
      { speciesId: "gastornis", minLevel: 81, maxLevel: 83, weight: 45 },
      { speciesId: "titanoboa", minLevel: 81, maxLevel: 83, weight: 35 },
      { speciesId: "andrewsarchus", minLevel: 82, maxLevel: 84, weight: 20 },
      { speciesId: "titanomyrma", minLevel: 81, maxLevel: 83, weight: 20 },
    ],
    habitats: {
      "Coal Pools": [
        { speciesId: "titanoboa", minLevel: 81, maxLevel: 83, weight: 70 },
        { speciesId: "gastornis", minLevel: 81, maxLevel: 83, weight: 30 },
        { speciesId: "ambulocetus", minLevel: 81, maxLevel: 83, weight: 30 },
      ],
      "Beak Thicket": [
        { speciesId: "gastornis", minLevel: 81, maxLevel: 83, weight: 75 },
        { speciesId: "titanoboa", minLevel: 81, maxLevel: 83, weight: 25 },
        { speciesId: "titanomyrma", minLevel: 81, maxLevel: 83, weight: 30 },
      ],
      "Old Bank": [
        { speciesId: "andrewsarchus", minLevel: 82, maxLevel: 84, weight: 55 },
        { speciesId: "gastornis", minLevel: 81, maxLevel: 83, weight: 45 },
        { speciesId: "ambulocetus", minLevel: 82, maxLevel: 84, weight: 20 },
      ],
      "Tooth Bay": [
        { speciesId: "basilosaurus", minLevel: 82, maxLevel: 84, weight: 92 },
        { speciesId: "megalodon", minLevel: 83, maxLevel: 84, weight: 8 },
      ],
    },
  },
  // The open grass; the tall browsers keep to the wood, the hunters to the flats and the diggers to the banks.
  longgrass: {
    rate: 0.12,
    slots: [
      { speciesId: "phorusrhacos", minLevel: 84, maxLevel: 86, weight: 30 },
      { speciesId: "glyptodon", minLevel: 84, maxLevel: 86, weight: 30 },
      { speciesId: "paraceratherium", minLevel: 85, maxLevel: 87, weight: 20 },
      { speciesId: "thylacoleo", minLevel: 84, maxLevel: 86, weight: 20 },
      { speciesId: "argentavis", minLevel: 84, maxLevel: 86, weight: 12 },
    ],
    habitats: {
      "Browse Wood": [
        { speciesId: "paraceratherium", minLevel: 85, maxLevel: 87, weight: 60 },
        { speciesId: "deinotherium", minLevel: 85, maxLevel: 87, weight: 25 },
        { speciesId: "glyptodon", minLevel: 84, maxLevel: 86, weight: 15 },
      ],
      "Axe Flats": [
        { speciesId: "phorusrhacos", minLevel: 84, maxLevel: 86, weight: 55 },
        { speciesId: "thylacoleo", minLevel: 84, maxLevel: 86, weight: 30 },
        { speciesId: "glyptodon", minLevel: 84, maxLevel: 86, weight: 15 },
        { speciesId: "argentavis", minLevel: 84, maxLevel: 86, weight: 25 },
      ],
      "Burrow Banks": [
        { speciesId: "glyptodon", minLevel: 84, maxLevel: 86, weight: 50 },
        { speciesId: "megatherium", minLevel: 85, maxLevel: 87, weight: 40 },
        { speciesId: "thylacoleo", minLevel: 84, maxLevel: 86, weight: 10 },
      ],
    },
  },
  // The cold grass; the herds, the great deer and the long-toothed cats each have their own ground.
  "mammoth-steppe": {
    rate: 0.12,
    slots: [
      { speciesId: "coelodonta", minLevel: 87, maxLevel: 89, weight: 40 },
      { speciesId: "megaloceros", minLevel: 87, maxLevel: 89, weight: 35 },
      { speciesId: "mammuthus", minLevel: 88, maxLevel: 90, weight: 25 },
      { speciesId: "panthera", minLevel: 87, maxLevel: 89, weight: 12 },
      { speciesId: "castoroides", minLevel: 87, maxLevel: 89, weight: 10 },
    ],
    habitats: {
      "Mammoth Walk": [
        { speciesId: "mammuthus", minLevel: 88, maxLevel: 90, weight: 55 },
        { speciesId: "coelodonta", minLevel: 87, maxLevel: 89, weight: 20 },
        { speciesId: "panthera", minLevel: 87, maxLevel: 89, weight: 15 },
        { speciesId: "smilodon", minLevel: 87, maxLevel: 89, weight: 10 },
      ],
      "Antler Flats": [
        { speciesId: "megaloceros", minLevel: 87, maxLevel: 89, weight: 65 },
        { speciesId: "coelodonta", minLevel: 87, maxLevel: 89, weight: 35 },
        { speciesId: "castoroides", minLevel: 87, maxLevel: 89, weight: 30 },
      ],
      "Sabre Rocks": [
        { speciesId: "smilodon", minLevel: 87, maxLevel: 89, weight: 65 },
        { speciesId: "megaloceros", minLevel: 87, maxLevel: 89, weight: 25 },
        { speciesId: "arctodus", minLevel: 89, maxLevel: 90, weight: 10 },
      ],
    },
  },
  // The oldest water: crawlers and swimmers in the open, builders among the sponges, hunters where it deepens.
  "first-sea": {
    rate: 0.12,
    slots: [
      { speciesId: "paradoxides", minLevel: 90, maxLevel: 92, weight: 35 },
      { speciesId: "pikaia", minLevel: 90, maxLevel: 92, weight: 35 },
      { speciesId: "opabinia", minLevel: 90, maxLevel: 92, weight: 20 },
      { speciesId: "anomalocaris", minLevel: 91, maxLevel: 93, weight: 10 },
    ],
    habitats: {
      "Sponge Garden": [
        { speciesId: "hallucigenia", minLevel: 90, maxLevel: 92, weight: 45 },
        { speciesId: "opabinia", minLevel: 90, maxLevel: 92, weight: 35 },
        { speciesId: "paradoxides", minLevel: 90, maxLevel: 92, weight: 20 },
      ],
      "Hunter's Water": [
        { speciesId: "anomalocaris", minLevel: 91, maxLevel: 93, weight: 60 },
        { speciesId: "pikaia", minLevel: 90, maxLevel: 92, weight: 40 },
      ],
      "Lily Beds": [
        { speciesId: "pterygotus", minLevel: 91, maxLevel: 93, weight: 70 },
        { speciesId: "cameroceras", minLevel: 92, maxLevel: 93, weight: 30 },
      ],
    },
  },
  // The red river's mouth: four feet in the shoots and on the flats, jaws and claws in the deeper water.
  "old-red-shore": {
    rate: 0.12,
    slots: [
      { speciesId: "ichthyostega", minLevel: 93, maxLevel: 95, weight: 45 },
      { speciesId: "acanthostega", minLevel: 93, maxLevel: 95, weight: 35 },
      { speciesId: "tiktaalik", minLevel: 93, maxLevel: 95, weight: 20 },
    ],
    habitats: {
      "Shear Water": [
        { speciesId: "cladoselache", minLevel: 93, maxLevel: 95, weight: 88 },
        { speciesId: "dunkleosteus", minLevel: 95, maxLevel: 96, weight: 12 },
      ],
      "Elbow Flats": [
        { speciesId: "tiktaalik", minLevel: 93, maxLevel: 95, weight: 65 },
        { speciesId: "ichthyostega", minLevel: 93, maxLevel: 95, weight: 35 },
      ],
      "Drowned Roots": [
        { speciesId: "acanthostega", minLevel: 93, maxLevel: 95, weight: 60 },
        { speciesId: "hyneria", minLevel: 94, maxLevel: 96, weight: 40 },
      ],
      "Claw Pools": [
        { speciesId: "hyneria", minLevel: 94, maxLevel: 96, weight: 60 },
        { speciesId: "jaekelopterus", minLevel: 94, maxLevel: 96, weight: 40 },
      ],
    },
  },
  // The coal forest, where everything with many legs or wings has grown out of all proportion.
  "scale-forest": {
    rate: 0.12,
    slots: [
      { speciesId: "pulmonoscorpius", minLevel: 96, maxLevel: 98, weight: 50 },
      { speciesId: "meganeura", minLevel: 96, maxLevel: 98, weight: 30 },
      { speciesId: "arthropleura", minLevel: 97, maxLevel: 99, weight: 20 },
    ],
    habitats: {
      "Wing Pools": [
        { speciesId: "meganeura", minLevel: 96, maxLevel: 98, weight: 55 },
        { speciesId: "crassigyrinus", minLevel: 96, maxLevel: 98, weight: 45 },
      ],
      "Dry Rise": [
        { speciesId: "hylonomus", minLevel: 96, maxLevel: 98, weight: 70 },
        { speciesId: "meganeura", minLevel: 96, maxLevel: 98, weight: 30 },
      ],
      "Fallen Giants": [
        { speciesId: "arthropleura", minLevel: 97, maxLevel: 99, weight: 50 },
        { speciesId: "pulmonoscorpius", minLevel: 96, maxLevel: 98, weight: 50 },
      ],
    },
  },
} as const satisfies Readonly<Record<string, ContentEncounterTable>>;

export type EncounterTableId = keyof typeof ENCOUNTER_TABLES;
