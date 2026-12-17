import {
  residentsOf,
  whereaboutsOf,
  type Resident,
  type Whereabouts,
} from "@/application/guide/whereabouts";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { GATHER_NODES } from "@/content/gatherNodes";
import { SET_BATTLES } from "@/content/setBattles";

const SOURCES = { tables: ENCOUNTER_TABLES, setBattles: SET_BATTLES, gatherNodes: GATHER_NODES };

export const speciesWhereabouts = (speciesId: string): Whereabouts =>
  whereaboutsOf(SOURCES, speciesId);

/** Who lives in each region that has wildlife, by map. */
export const regionResidents = (): Readonly<Record<string, readonly Resident[]>> =>
  Object.fromEntries(
    Object.entries(ENCOUNTER_TABLES).map(([mapId, table]) => [mapId, residentsOf(table)]),
  );
