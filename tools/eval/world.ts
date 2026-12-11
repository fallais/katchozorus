import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Catalog } from "@/domain/catalog";
import type { EncounterTable } from "@/domain/world/encounter";
import type { WorldMap } from "@/domain/world/worldMap";
import { tiledMapDecoder } from "@/infrastructure/maps/tiledMapDecoder";

/** The shipped content and maps, with the lookups the evaluation needs. */
export interface EvalWorld {
  readonly catalog: Catalog;
  readonly maps: ReadonlyMap<string, WorldMap>;
  /** The map a character stands on first, or `undefined` if no map places them. */
  characterMap(characterId: string): string | undefined;
  /** The map where a set battle's creature waits. */
  setBattleMap(setBattleId: string): string | undefined;
  /** The wildlife of a map, if it has any. */
  tableOf(mapId: string): EncounterTable | undefined;
}

/** Decodes every Tiled map in the directory; throws with every problem found if one is broken. */
export function loadMaps(directory: string): ReadonlyMap<string, WorldMap> {
  const maps = new Map<string, WorldMap>();
  const problems: string[] = [];
  const files = readdirSync(directory).filter((name) => name.endsWith(".tmj"));
  for (const file of files.sort()) {
    const mapId = file.replace(/\.tmj$/, "");
    const raw: unknown = JSON.parse(readFileSync(join(directory, file), "utf8"));
    const decoded = tiledMapDecoder.decode(mapId, raw);
    if (decoded.ok) maps.set(mapId, decoded.value);
    else problems.push(...decoded.error);
  }
  if (problems.length > 0) throw new Error(`Broken maps:\n${problems.join("\n")}`);
  return maps;
}

export function createEvalWorld(catalog: Catalog, maps: ReadonlyMap<string, WorldMap>): EvalWorld {
  const characterMaps = new Map<string, string>();
  const setBattleMaps = new Map<string, string>();
  for (const map of maps.values()) {
    for (const character of map.characters) {
      if (character.appearsAfter === null || !characterMaps.has(character.id)) {
        characterMaps.set(character.id, map.id);
      }
    }
    for (const setBattle of map.setBattles) setBattleMaps.set(setBattle.id, map.id);
  }
  return {
    catalog,
    maps,
    characterMap: (id) => characterMaps.get(id),
    setBattleMap: (id) => setBattleMaps.get(id),
    tableOf(mapId) {
      const tableId = maps.get(mapId)?.encounterTableId;
      return tableId === null || tableId === undefined
        ? undefined
        : catalog.encounterTable(tableId);
    },
  };
}
