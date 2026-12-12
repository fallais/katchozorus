import { GEOLOGIC_UNITS, type GeologicUnit } from "../creature/geologicTime";
import type { TilePosition } from "./worldMap";

/** A map inside a region, such as a cave, entered from `entrance` on the region's own map. */
export interface Interior {
  readonly mapId: string;
  readonly entrance: TilePosition;
}

/** One map of a continent and where it sits on it, in tiles. */
export interface Region extends TilePosition {
  readonly mapId: string;
  readonly name: string;
  readonly width: number;
  readonly height: number;
  /** The kind of land, which sets the region's look and music. Shared between regions. */
  readonly theme: string;
  /** Drawn at their entrance on the continent rather than with an outline of their own. */
  readonly interiors: readonly Interior[];
}

/** A side of a map. */
export type MapEdge = "north" | "south" | "west" | "east";

/** Land drawn on a continent that the player never enters, so its grid has no holes. */
export interface Wild extends TilePosition {
  readonly id: string;
  readonly width: number;
  readonly height: number;
}

/**
 * Where something passes the edge two neighbours share, `at` tiles along the continent's axis of
 * that edge: a trail the player walks between two regions, or a river that flows on, into a wild
 * as well.
 */
export interface Crossing {
  readonly kind: "trail" | "river";
  readonly maps: readonly [string, string];
  readonly at: number;
}

/** A crossing as one of its maps sees it: on which edge, and how many tiles along it. */
export interface MapCrossing {
  readonly kind: Crossing["kind"];
  readonly neighbour: string;
  readonly edge: MapEdge;
  readonly at: number;
}

/**
 * A land of one geological period or a few neighbouring ones, laid out on a grid of square cells.
 * Every cell belongs to exactly one region or wild, and neighbouring regions meet only at their
 * declared crossings.
 */
export interface Continent<R extends Region = Region> {
  readonly id: string;
  readonly name: string;
  /** Oldest first, each one following the one before. */
  readonly periods: readonly GeologicUnit[];
  /** Side of a grid cell, in tiles. */
  readonly cellSize: number;
  readonly width: number;
  readonly height: number;
  readonly regions: readonly R[];
  readonly wilds: readonly Wild[];
  readonly crossings: readonly Crossing[];
}

export interface World<R extends Region = Region> {
  readonly continents: readonly Continent<R>[];
}

/** Tiles a crossing keeps from the ends of its edge, so its trail never runs into a corner. */
export const CROSSING_MARGIN = 3;

/** Every map that belongs to a region: its own, then those of its interiors. */
const mapsOf = (region: Region): readonly string[] => [
  region.mapId,
  ...region.interiors.map((interior) => interior.mapId),
];

interface Rect extends TilePosition {
  readonly width: number;
  readonly height: number;
}

const overlaps = (a: Rect, b: Rect): boolean =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/** The edge of `a` that `b` lies against, and the span they share along it, in continent tiles. */
function sharedEdge(
  a: Rect,
  b: Rect,
): { readonly edge: MapEdge; readonly from: number; readonly to: number } | null {
  const along = (start: number, size: number, otherStart: number, otherSize: number) => ({
    from: Math.max(start, otherStart),
    to: Math.min(start + size, otherStart + otherSize),
  });
  const candidates: readonly [boolean, MapEdge, { from: number; to: number }][] = [
    [a.y + a.height === b.y, "south", along(a.x, a.width, b.x, b.width)],
    [b.y + b.height === a.y, "north", along(a.x, a.width, b.x, b.width)],
    [a.x + a.width === b.x, "east", along(a.y, a.height, b.y, b.height)],
    [b.x + b.width === a.x, "west", along(a.y, a.height, b.y, b.height)],
  ];
  for (const [touching, edge, span] of candidates) {
    if (touching && span.from < span.to) return { edge, ...span };
  }
  return null;
}

function checkCell(label: string, rect: Rect, cellSize: number): void {
  const onGrid = [rect.x, rect.y, rect.width, rect.height].every(
    (value) => Number.isInteger(value) && value % cellSize === 0,
  );
  if (!onGrid || rect.x < 0 || rect.y < 0 || rect.width < 1 || rect.height < 1) {
    throw new Error(`${label} is not a whole number of ${cellSize}-tile cells`);
  }
}

function checkCrossings(
  id: string,
  parts: ReadonlyMap<string, Rect>,
  regionIds: ReadonlySet<string>,
  crossings: readonly Crossing[],
): void {
  const seen = new Set<string>();
  for (const { kind, maps, at } of crossings) {
    const name = `${kind === "trail" ? "Trail" : "River"} ${maps.join("–")}`;
    const [a, b] = maps.map((mapId) => parts.get(mapId));
    if (a === undefined || b === undefined) {
      throw new Error(`${name} names a map that is not on "${id}"`);
    }
    if (kind === "trail" && !maps.every((mapId) => regionIds.has(mapId))) {
      throw new Error(`${name} leads into a wild`);
    }
    const key = `${kind}:${[...maps].sort().join("|")}`;
    if (seen.has(key)) throw new Error(`${name} is listed twice`);
    seen.add(key);
    const shared = sharedEdge(a, b);
    if (shared === null) throw new Error(`${name} joins maps that share no edge`);
    if (
      !Number.isInteger(at) ||
      at < shared.from + CROSSING_MARGIN ||
      at >= shared.to - CROSSING_MARGIN
    ) {
      throw new Error(`${name} is not along the edge they share`);
    }
  }
}

/** Sizes the continent to its grid; throws on content that cannot be drawn as one whole map. */
export function createContinent<R extends Region>(
  definition: Omit<Continent<R>, "width" | "height">,
): Continent<R> {
  const { id, regions, wilds, crossings, cellSize } = definition;
  if (!Number.isInteger(cellSize) || cellSize < 1) {
    throw new Error(`Continent "${id}" has an invalid cell size`);
  }
  if (regions.length === 0) throw new Error(`Continent "${id}" has no regions`);
  checkPeriods(id, definition.periods);
  const parts = [
    ...regions.map((region) => ({ id: region.mapId, label: `Region "${region.mapId}"`, region })),
    ...wilds.map((wild) => ({ id: wild.id, label: `Wild "${wild.id}"`, region: wild })),
  ];
  parts.forEach((part, index) => {
    checkCell(part.label, part.region, cellSize);
    for (const other of parts.slice(index + 1)) {
      if (other.id === part.id) throw new Error(`${part.label} is listed twice`);
      if (overlaps(part.region, other.region)) {
        throw new Error(`${part.label} and ${other.label} overlap`);
      }
    }
  });
  for (const region of regions) {
    for (const { mapId, entrance } of region.interiors) {
      const { x, y } = entrance;
      if (x < 0 || y < 0 || x >= region.width || y >= region.height) {
        throw new Error(`Interior "${mapId}" is entered from outside region "${region.mapId}"`);
      }
    }
  }
  const width = Math.max(...parts.map(({ region }) => region.x + region.width));
  const height = Math.max(...parts.map(({ region }) => region.y + region.height));
  const covered = parts.reduce((sum, { region }) => sum + region.width * region.height, 0);
  if (covered !== width * height) {
    throw new Error(`Continent "${id}" has cells that no region or wild covers`);
  }
  checkCrossings(
    id,
    new Map(parts.map((part) => [part.id, part.region])),
    new Set(regions.map((region) => region.mapId)),
    crossings,
  );
  return { ...definition, width, height };
}

function checkPeriods(id: string, periods: readonly GeologicUnit[]): void {
  if (periods.length === 0) throw new Error(`Continent "${id}" belongs to no period`);
  const first = GEOLOGIC_UNITS.indexOf(periods[0] ?? GEOLOGIC_UNITS[0]);
  periods.forEach((period, offset) => {
    if (GEOLOGIC_UNITS[first + offset] !== period) {
      throw new Error(`Continent "${id}" must list neighbouring periods, oldest first`);
    }
  });
}

/** The crossings on the edges of a region or wild, in its own tiles along each edge. */
export function crossingsOf(continent: Continent, id: string): readonly MapCrossing[] {
  const rectOf = (partId: string): Rect | undefined =>
    continent.regions.find((region) => region.mapId === partId) ??
    continent.wilds.find((wild) => wild.id === partId);
  const own = rectOf(id);
  if (own === undefined) return [];
  return continent.crossings.flatMap(({ kind, maps, at }): MapCrossing[] => {
    const neighbourId = maps[0] === id ? maps[1] : maps[1] === id ? maps[0] : null;
    const neighbour = neighbourId === null ? undefined : rectOf(neighbourId);
    if (neighbourId === null || neighbour === undefined) return [];
    const shared = sharedEdge(own, neighbour);
    if (shared === null) return [];
    const vertical = shared.edge === "west" || shared.edge === "east";
    const local = at - (vertical ? own.y : own.x);
    return [{ kind, neighbour: neighbourId, edge: shared.edge, at: local }];
  });
}

/** Throws if two continents share an id, a period or a map. */
export function createWorld<R extends Region>(continents: readonly Continent<R>[]): World<R> {
  const ids = new Set<string>();
  const periods = new Set<GeologicUnit>();
  const maps = new Set<string>();
  for (const continent of continents) {
    if (ids.has(continent.id)) throw new Error(`Continent "${continent.id}" is listed twice`);
    for (const period of continent.periods) {
      if (periods.has(period)) throw new Error(`Two continents belong to the ${period}`);
      periods.add(period);
    }
    ids.add(continent.id);
    for (const mapId of continent.regions.flatMap(mapsOf)) {
      if (maps.has(mapId)) throw new Error(`Map "${mapId}" belongs to more than one place`);
      maps.add(mapId);
    }
  }
  return { continents };
}

/** The region whose map this is, or which the map is inside of. */
export function regionOf<R extends Region>(continent: Continent<R>, mapId: string): R | undefined {
  return continent.regions.find((region) => mapsOf(region).includes(mapId));
}

export function continentOf<R extends Region>(
  world: World<R>,
  mapId: string,
): Continent<R> | undefined {
  return world.continents.find((continent) => regionOf(continent, mapId) !== undefined);
}

/**
 * The continents the player has set foot on, in the order they first did, once they stand on
 * `mapId`. Unchanged, and the same array, when they have been on its continent before.
 */
export function visitedAfter(
  world: World,
  visited: readonly string[],
  mapId: string,
): readonly string[] {
  const continent = continentOf(world, mapId);
  if (continent === undefined) throw new Error(`Map "${mapId}" is on no continent`);
  return visited.includes(continent.id) ? visited : [...visited, continent.id];
}

export function findRegion<R extends Region>(world: World<R>, mapId: string): R | undefined {
  const continent = continentOf(world, mapId);
  return continent === undefined ? undefined : regionOf(continent, mapId);
}

/**
 * A tile of a map in continent coordinates, or `null` if the map is not on this continent. Every
 * tile of an interior is placed at its entrance.
 */
export function onContinent(
  continent: Continent,
  mapId: string,
  position: TilePosition,
): TilePosition | null {
  const region = regionOf(continent, mapId);
  if (region === undefined) return null;
  const interior = region.interiors.find((candidate) => candidate.mapId === mapId);
  const { x, y } = interior === undefined ? position : interior.entrance;
  return { x: region.x + x, y: region.y + y };
}

/** True for maps that are inside a region rather than a region of their own. */
export function isInterior(world: World, mapId: string): boolean {
  return world.continents.some((continent) =>
    continent.regions.some((region) => region.interiors.some((i) => i.mapId === mapId)),
  );
}
