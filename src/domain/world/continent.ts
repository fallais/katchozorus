import type { GeologicUnit } from "../creature/geologicTime";
import type { TilePosition } from "./worldMap";

/** One map of a continent and where it sits on it, in tiles. */
export interface Region extends TilePosition {
  readonly mapId: string;
  readonly name: string;
  readonly width: number;
  readonly height: number;
  /** The kind of land, which sets the region's look and music. Shared between regions. */
  readonly theme: string;
}

/** A land of one geological period: its regions laid side by side so neighbouring exits meet. */
export interface Continent<R extends Region = Region> {
  readonly id: string;
  readonly name: string;
  readonly period: GeologicUnit;
  readonly width: number;
  readonly height: number;
  readonly regions: readonly R[];
}

export interface World<R extends Region = Region> {
  readonly continents: readonly Continent<R>[];
}

const overlaps = (a: Region, b: Region): boolean =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/** Sizes the continent to fit its regions; throws on content that cannot be drawn as one map. */
export function createContinent<R extends Region>(
  definition: Omit<Continent<R>, "width" | "height">,
): Continent<R> {
  const { regions } = definition;
  if (regions.length === 0) throw new Error(`Continent "${definition.id}" has no regions`);
  regions.forEach((region, index) => {
    if (region.x < 0 || region.y < 0 || region.width < 1 || region.height < 1) {
      throw new Error(`Region "${region.mapId}" has an invalid position or size`);
    }
    for (const other of regions.slice(index + 1)) {
      if (other.mapId === region.mapId) throw new Error(`Region "${region.mapId}" is listed twice`);
      if (overlaps(region, other)) {
        throw new Error(`Regions "${region.mapId}" and "${other.mapId}" overlap`);
      }
    }
  });
  return {
    ...definition,
    width: Math.max(...regions.map((region) => region.x + region.width)),
    height: Math.max(...regions.map((region) => region.y + region.height)),
  };
}

/** Throws if two continents share an id, a period or a map. */
export function createWorld<R extends Region>(continents: readonly Continent<R>[]): World<R> {
  const ids = new Set<string>();
  const periods = new Set<GeologicUnit>();
  const maps = new Set<string>();
  for (const continent of continents) {
    if (ids.has(continent.id)) throw new Error(`Continent "${continent.id}" is listed twice`);
    if (periods.has(continent.period)) {
      throw new Error(`Two continents belong to the ${continent.period}`);
    }
    ids.add(continent.id);
    periods.add(continent.period);
    for (const region of continent.regions) {
      if (maps.has(region.mapId)) {
        throw new Error(`Region "${region.mapId}" is on more than one continent`);
      }
      maps.add(region.mapId);
    }
  }
  return { continents };
}

export function regionOf<R extends Region>(continent: Continent<R>, mapId: string): R | undefined {
  return continent.regions.find((region) => region.mapId === mapId);
}

export function continentOf<R extends Region>(
  world: World<R>,
  mapId: string,
): Continent<R> | undefined {
  return world.continents.find((continent) => regionOf(continent, mapId) !== undefined);
}

export function findRegion<R extends Region>(world: World<R>, mapId: string): R | undefined {
  const continent = continentOf(world, mapId);
  return continent === undefined ? undefined : regionOf(continent, mapId);
}

/** A tile of a map in continent coordinates, or `null` if the map is not on this continent. */
export function onContinent(
  continent: Continent,
  mapId: string,
  position: TilePosition,
): TilePosition | null {
  const region = regionOf(continent, mapId);
  return region === undefined ? null : { x: region.x + position.x, y: region.y + position.y };
}
