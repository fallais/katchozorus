import type { EncounterTable } from "@/domain/world/encounter";
import type { SpeciesId } from "./species";

interface ContentEncounterTable extends EncounterTable {
  readonly slots: readonly (EncounterTable["slots"][number] & { readonly speciesId: SpeciesId })[];
}

export const ENCOUNTER_TABLES = {
  "verdant-hollow": {
    rate: 0.12,
    slots: [
      { speciesId: "compsognathus", minLevel: 2, maxLevel: 4, weight: 40 },
      { speciesId: "protoceratops", minLevel: 3, maxLevel: 5, weight: 25 },
      { speciesId: "pteranodon", minLevel: 3, maxLevel: 5, weight: 15 },
      { speciesId: "dimetrodon", minLevel: 4, maxLevel: 5, weight: 12 },
      { speciesId: "cryolophosaurus", minLevel: 5, maxLevel: 5, weight: 5 },
      { speciesId: "ankylosaurus", minLevel: 5, maxLevel: 5, weight: 3 },
    ],
  },
  mirefen: {
    rate: 0.12,
    slots: [
      { speciesId: "lystrosaurus", minLevel: 5, maxLevel: 7, weight: 28 },
      { speciesId: "diplocaulus", minLevel: 5, maxLevel: 7, weight: 20 },
      { speciesId: "acanthostega", minLevel: 5, maxLevel: 8, weight: 16 },
      { speciesId: "pulmonoscorpius", minLevel: 6, maxLevel: 8, weight: 13 },
      { speciesId: "tiktaalik", minLevel: 6, maxLevel: 8, weight: 10 },
      { speciesId: "meganeura", minLevel: 7, maxLevel: 9, weight: 8 },
      { speciesId: "eryops", minLevel: 8, maxLevel: 9, weight: 5 },
    ],
  },
  "saltreef-coast": {
    rate: 0.12,
    slots: [
      { speciesId: "pikaia", minLevel: 8, maxLevel: 10, weight: 24 },
      { speciesId: "paradoxides", minLevel: 8, maxLevel: 10, weight: 20 },
      { speciesId: "eudimorphodon", minLevel: 8, maxLevel: 11, weight: 18 },
      { speciesId: "rhamphorhynchus", minLevel: 9, maxLevel: 11, weight: 15 },
      { speciesId: "ichthyosaurus", minLevel: 9, maxLevel: 12, weight: 11 },
      { speciesId: "placodus", minLevel: 10, maxLevel: 12, weight: 7 },
      { speciesId: "nothosaurus", minLevel: 11, maxLevel: 12, weight: 5 },
    ],
  },
  "redcrag-badlands": {
    rate: 0.12,
    slots: [
      { speciesId: "coelurosauravus", minLevel: 11, maxLevel: 13, weight: 24 },
      { speciesId: "eoraptor", minLevel: 11, maxLevel: 13, weight: 22 },
      { speciesId: "edaphosaurus", minLevel: 12, maxLevel: 14, weight: 15 },
      { speciesId: "moschops", minLevel: 12, maxLevel: 14, weight: 13 },
      { speciesId: "scutosaurus", minLevel: 13, maxLevel: 15, weight: 11 },
      { speciesId: "herrerasaurus", minLevel: 13, maxLevel: 15, weight: 8 },
      { speciesId: "gorgonops", minLevel: 14, maxLevel: 15, weight: 7 },
    ],
  },
} as const satisfies Readonly<Record<string, ContentEncounterTable>>;

export type EncounterTableId = keyof typeof ENCOUNTER_TABLES;
