import type { EncounterTable } from "@/domain/world/encounter";
import type { SpeciesId } from "./species";

interface ContentEncounterTable extends EncounterTable {
  readonly slots: readonly (EncounterTable["slots"][number] & { readonly speciesId: SpeciesId })[];
}

export const ENCOUNTER_TABLES = {
  "route-1": {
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
} as const satisfies Readonly<Record<string, ContentEncounterTable>>;

export type EncounterTableId = keyof typeof ENCOUNTER_TABLES;
