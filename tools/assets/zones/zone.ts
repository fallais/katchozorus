import type { CharacterId } from "../../../src/content/characters";
import { WORLD } from "../../../src/content/world";
import { crossingsOf, type Crossing } from "../../../src/domain/world/continent";
import type { GatherNodeId } from "../../../src/content/gatherNodes";
import type { SetBattleId } from "../../../src/content/setBattles";
import type { Direction } from "../../../src/domain/world/direction";
import type { TileName } from "../tileset";
import type { Edge, Exit, Point, SpotRequest, ZoneBuilder } from "./ZoneBuilder";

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
  /** The quest whose completion brings them here, for characters the story moves. */
  readonly appearsAfter?: string;
  /** The quest whose completion takes them elsewhere. */
  readonly leavesAfter?: string;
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

/**
 * Moves every placed object of a blueprint drawn with an origin onto the zone's canvas. Named areas
 * are cut to the canvas, since a zone drawn for a taller map may lose rows at its edges.
 */
export function placeBlueprint(blueprint: ZoneBlueprint, zone: ZoneBuilder): ZoneBlueprint {
  const [dx, dy] = zone.origin;
  const move = <T extends { readonly x: number; readonly y: number }>(item: T): T => ({
    ...item,
    x: item.x + dx,
    y: item.y + dy,
  });
  const clip = (area: ZoneArea): ZoneArea => {
    const left = Math.max(0, area.x + dx);
    const top = Math.max(0, area.y + dy);
    const right = Math.min(zone.width, area.x + dx + area.width);
    const bottom = Math.min(zone.height, area.y + dy + area.height);
    if (right <= left || bottom <= top) throw new Error(`Area "${area.name}" is off the canvas`);
    return { ...area, x: left, y: top, width: right - left, height: bottom - top };
  };
  return {
    ...blueprint,
    spawns: blueprint.spawns.map(move),
    warps: blueprint.warps.map(move),
    signs: blueprint.signs.map(move),
    rests: blueprint.rests.map(move),
    characters: blueprint.characters.map(move),
    ...(blueprint.setBattles ? { setBattles: blueprint.setBattles.map(move) } : {}),
    ...(blueprint.gatherSpots ? { gatherSpots: blueprint.gatherSpots.map(move) } : {}),
    areas: blueprint.areas.map(clip),
  };
}

/** Where a trail or river crosses a zone's edge, in the zone's drawing coordinates. */
export interface ZoneCrossing {
  readonly edge: Edge;
  /** Tiles along the edge. */
  readonly at: number;
  /** Just past the edge, for the last point of a trail or river so it runs off the canvas. */
  readonly beyond: Point;
  /** `depth` tiles in from the edge, straight across from the crossing. */
  readonly inward: (depth: number) => Point;
}

/** The crossing the continent lists between this zone and `neighbour`; throws if there is none. */
export function crossing(
  zone: ZoneBuilder,
  id: string,
  neighbour: string,
  kind: Crossing["kind"],
): ZoneCrossing {
  const found = WORLD.continents
    .flatMap((continent) => crossingsOf(continent, id))
    .find((candidate) => candidate.neighbour === neighbour && candidate.kind === kind);
  if (found === undefined) throw new Error(`No ${kind} crossing between ${id} and ${neighbour}`);
  const { left, top, right, bottom } = zone.bounds;
  const vertical = found.edge === "west" || found.edge === "east";
  const at = found.at - (vertical ? zone.origin[1] : zone.origin[0]);
  const inward = (depth: number): Point => {
    switch (found.edge) {
      case "north":
        return [at, top + depth];
      case "south":
        return [at, bottom - depth];
      case "west":
        return [left + depth, at];
      case "east":
        return [right - depth, at];
    }
  };
  return { edge: found.edge, at, beyond: inward(-2), inward };
}

/**
 * The way from this zone to a neighbouring region over their trail crossing: a warp on the trail
 * where it leaves the canvas and the spot the neighbour's warp brings the player to. Throws when
 * the painted trail misses the crossing, so a map can never disagree with the continent. Both
 * sides arrive straight across from the crossing.
 */
export function crossTo(
  zone: ZoneBuilder,
  id: string,
  neighbour: string,
  tile: TileName,
): { readonly spawn: ZoneSpawn; readonly warp: ZoneWarp } {
  const { edge, at } = crossing(zone, id, neighbour, "trail");
  const exit = zone.exit(edge, tile, at);
  const vertical = edge === "west" || edge === "east";
  const start = vertical ? exit.warp.y : exit.warp.x;
  const size = vertical ? exit.warp.height : exit.warp.width;
  if (at < start || at >= start + size) {
    throw new Error(`${id}: the trail to ${neighbour} leaves at ${start}, not at ${at}`);
  }
  // Arriving straight across from the crossing keeps both sides of the edge in step.
  const arrival = vertical ? { ...exit.arrival, y: at } : { ...exit.arrival, x: at };
  return link({ ...exit, arrival }, `from-${neighbour}`, { map: neighbour, spawn: `from-${id}` });
}

/** The size of a region's map, which the continent's grid sets. */
export function canvasOf(id: string): Point {
  const region = WORLD.continents
    .flatMap((continent) => [
      ...continent.regions.map((r) => ({ id: r.mapId, width: r.width, height: r.height })),
      ...continent.wilds,
    ])
    .find((candidate) => candidate.id === id);
  if (region === undefined) throw new Error(`"${id}" is not on any continent`);
  return [region.width, region.height];
}
