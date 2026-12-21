import { lureGuide as guideLures, type LureGuideEntry } from "@/application/guide/lures";
import {
  typeGuide as guideTypes,
  typeLoop,
  type TypeGuideEntry,
} from "@/application/guide/typeChart";
import {
  residentsOf,
  whereaboutsOf,
  type Resident,
  type Whereabouts,
} from "@/application/guide/whereabouts";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { GATHER_NODES } from "@/content/gatherNodes";
import { ITEMS } from "@/content/items";
import { RECIPES } from "@/content/recipes";
import { SET_BATTLES } from "@/content/setBattles";
import { SHOPS } from "@/content/shops";
import { SPECIES, STARTER_SPECIES_IDS } from "@/content/species";
import { CREATURE_TYPES, type CreatureType } from "@/domain/creature/creatureType";

const SOURCES = { tables: ENCOUNTER_TABLES, setBattles: SET_BATTLES, gatherNodes: GATHER_NODES };
/** How many first-met creatures the guide shows for each type. */
const EXAMPLES_PER_TYPE = 3;

export const speciesWhereabouts = (speciesId: string): Whereabouts =>
  whereaboutsOf(SOURCES, speciesId);

/** Who lives in each region that has wildlife, by map. */
export const regionResidents = (): Readonly<Record<string, readonly Resident[]>> =>
  Object.fromEntries(
    Object.entries(ENCOUNTER_TABLES).map(([mapId, table]) => [mapId, residentsOf(table)]),
  );

export const typeGuide = (): readonly TypeGuideEntry[] =>
  guideTypes(CREATURE_TYPES, SPECIES, Object.values(ENCOUNTER_TABLES), EXAMPLES_PER_TYPE);

/** The starters' first types, each one strong against the next. */
export const starterLoop = (): readonly CreatureType[] =>
  typeLoop(
    STARTER_SPECIES_IDS.map((id) => {
      const species = SPECIES.find((entry) => entry.id === id);
      if (species === undefined) throw new Error(`Unknown starter: ${id}`);
      return species.types[0];
    }),
  );

export const lureGuide = (): readonly LureGuideEntry[] =>
  guideLures({ items: ITEMS, recipes: RECIPES, shops: SHOPS });
