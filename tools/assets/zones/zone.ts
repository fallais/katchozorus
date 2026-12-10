import type { CharacterId } from "../../../src/content/characters";
import type { GatherNodeId } from "../../../src/content/gatherNodes";
import type { SetBattleId } from "../../../src/content/setBattles";
import type { Direction } from "../../../src/domain/world/direction";
import type { TileName } from "../tileset";
import type { Exit, Point, SpotRequest, ZoneBuilder } from "./ZoneBuilder";

export interface ZoneSpawn {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly facing: Direction;
}

export interface ZoneWarp {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly targetMap: string;
  readonly targetSpawn: string;
}

/** Something the player faces and presses A on; its text is looked up by key in each language. */
export interface ZoneInteraction {
  readonly x: number;
  readonly y: number;
  readonly textKey: string;
}

/** Someone standing in the zone; see `src/content/characters.ts`. */
export interface ZoneCharacter {
  readonly character: CharacterId;
  readonly x: number;
  readonly y: number;
  readonly facing: Direction;
}

/** Where a set battle's creature waits; see `src/content/setBattles.ts`. */
export interface ZoneSetBattle {
  readonly setBattle: SetBattleId;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly facing: "left" | "right";
}

/** A place to gather from; see `src/content/gatherNodes.ts`. */
export interface ZoneGatherSpot {
  readonly id: string;
  readonly node: GatherNodeId;
  readonly x: number;
  readonly y: number;
}

/** A named part of a zone, announced when the player walks into it. */
export interface ZoneArea {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface ZoneBlueprint {
  readonly id: string;
  readonly name: string;
  readonly encounterTable?: string;
  /** Lit only by torches and the player's surroundings. */
  readonly dark?: true;
  /** Ground drawn under the overhead parts of roofs. */
  readonly ground: TileName;
  readonly tiles: readonly (readonly TileName[])[];
  readonly spawns: readonly ZoneSpawn[];
  readonly warps: readonly ZoneWarp[];
  readonly signs: readonly ZoneInteraction[];
  readonly rests: readonly ZoneInteraction[];
  readonly characters: readonly ZoneCharacter[];
  readonly setBattles?: readonly ZoneSetBattle[];
  readonly gatherSpots?: readonly ZoneGatherSpot[];
  readonly areas: readonly ZoneArea[];
}

/**
 * Turns an exit into the warp that leaves through it and the spawn that arrives by it. The spawn is
 * named after the map on the other side, which is how that map's warp refers to it.
 */
export function link(
  exit: Exit,
  from: string,
  to: { readonly map: string; readonly spawn: string },
): { readonly spawn: ZoneSpawn; readonly warp: ZoneWarp } {
  return {
    spawn: { name: from, ...exit.arrival },
    warp: { ...exit.warp, targetMap: to.map, targetSpawn: to.spawn },
  };
}

/** A gathering spot to place, and where to look for room for it. */
export interface GatherSpotRequest extends SpotRequest {
  readonly node: GatherNodeId;
}

/**
 * Places a zone's gathering spots once everything else is painted. Ids follow the node and the
 * order of the requests, so they stay stable as long as the list does.
 */
export function placeGatherSpots(
  zone: ZoneBuilder,
  from: Point,
  requests: readonly GatherSpotRequest[],
): ZoneGatherSpot[] {
  const points = zone.spots(from, requests);
  const seen = new Map<string, number>();
  return points.map(([x, y], i) => {
    const request = requests[i];
    if (request === undefined) throw new Error("A spot was placed for no request");
    const count = (seen.get(request.node) ?? 0) + 1;
    seen.set(request.node, count);
    return { id: `${request.node}-${count}`, node: request.node, x, y };
  });
}
