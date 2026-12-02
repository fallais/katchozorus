import type { TilePosition } from "./worldMap";

/** Where one map sits on its continent, in tiles. */
export interface AtlasZone extends TilePosition {
  readonly mapId: string;
  readonly name: string;
  readonly width: number;
  readonly height: number;
}

/** A continent: its maps laid side by side so neighbouring exits meet. */
export interface Atlas {
  readonly width: number;
  readonly height: number;
  readonly zones: readonly AtlasZone[];
}

const overlaps = (a: AtlasZone, b: AtlasZone): boolean =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/** Sizes the continent to fit its zones; throws on content that cannot be drawn as one map. */
export function createAtlas(zones: readonly AtlasZone[]): Atlas {
  zones.forEach((zone, index) => {
    if (zone.x < 0 || zone.y < 0 || zone.width < 1 || zone.height < 1) {
      throw new Error(`Atlas zone "${zone.mapId}" has an invalid position or size`);
    }
    for (const other of zones.slice(index + 1)) {
      if (other.mapId === zone.mapId) throw new Error(`Atlas zone "${zone.mapId}" is listed twice`);
      if (overlaps(zone, other)) {
        throw new Error(`Atlas zones "${zone.mapId}" and "${other.mapId}" overlap`);
      }
    }
  });
  return {
    width: Math.max(0, ...zones.map((zone) => zone.x + zone.width)),
    height: Math.max(0, ...zones.map((zone) => zone.y + zone.height)),
    zones,
  };
}

export function atlasZone(atlas: Atlas, mapId: string): AtlasZone | undefined {
  return atlas.zones.find((zone) => zone.mapId === mapId);
}

/** A tile of a map in continent coordinates, or `null` if the map is not on this continent. */
export function onAtlas(atlas: Atlas, mapId: string, position: TilePosition): TilePosition | null {
  const zone = atlasZone(atlas, mapId);
  return zone === undefined ? null : { x: zone.x + position.x, y: zone.y + position.y };
}
