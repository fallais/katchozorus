import { allSlots } from "@/domain/world/encounter";
import { ENCOUNTER_TABLES } from "@/content/encounters";
import { GATHER_NODES } from "@/content/gatherNodes";
import { SET_BATTLES } from "@/content/setBattles";
import { REGIONS, WORLD } from "@/content/world";
import { readClientEnv } from "@/infrastructure/config/clientEnv";
import type { SiteFacts } from "@/presentation/web/landing/LandingPage";

/** Counted from the game's own content, so the landing page never drifts from what ships. */
export function siteFacts(): SiteFacts {
  const env = readClientEnv({ NEXT_PUBLIC_EDITION: process.env.NEXT_PUBLIC_EDITION });
  const met = new Set<string>([
    ...Object.values(ENCOUNTER_TABLES).flatMap((table) =>
      allSlots(table).map((slot) => slot.speciesId),
    ),
    ...SET_BATTLES.map((battle) => battle.speciesId),
    ...GATHER_NODES.flatMap((node) => node.finds.map((find) => find.speciesId)),
  ]);
  return {
    species: met.size,
    continents: WORLD.continents.length,
    regions: REGIONS.length,
    accounts: env.NEXT_PUBLIC_EDITION === "full",
  };
}
