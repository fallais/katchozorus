import { TILESET, type TileFrameName } from "../sprites/sheetLayouts";
import type { TileGrid } from "./legCovers";

interface LightKind {
  /** In tiles, measured to the edge of the faintest ring. */
  readonly reach: number;
  /** Tiles below the tile's centre; wall torches light the floor in front of the wall. */
  readonly drop: number;
}

const LIGHT_KINDS: Readonly<Partial<Record<TileFrameName, LightKind>>> = {
  torch: { reach: 4, drop: 0.75 },
  campfire: { reach: 4.5, drop: 0 },
  "cave-exit": { reach: 3, drop: 0 },
  "snow-cave-exit": { reach: 3, drop: 0 },
};

const LIGHT_TILES: readonly TileFrameName[] = ["torch", "campfire", "cave-exit", "snow-cave-exit"];

/** Light the player can always see by in the dark, in tiles. */
export const PLAYER_LIGHT_REACH = 2.5;

export interface LightSource {
  /** Where the light is centred, in tiles; whole numbers are tile centres. */
  readonly x: number;
  readonly y: number;
  readonly reach: number;
}

/** Every tile that gives off light, from any layer of a map. */
export function lightSourcesIn(
  layers: readonly TileGrid[],
  firstGid: number,
): readonly LightSource[] {
  const kindByGid = new Map<number, LightKind>();
  for (const name of LIGHT_TILES) {
    const kind = LIGHT_KINDS[name];
    if (kind !== undefined) kindByGid.set(TILESET.frames[name] + firstGid, kind);
  }
  const sources: LightSource[] = [];
  for (const layer of layers) {
    layer.forEach((row, y) =>
      row.forEach((tile, x) => {
        const kind = kindByGid.get(tile.index);
        if (kind !== undefined) sources.push({ x, y: y + kind.drop, reach: kind.reach });
      }),
    );
  }
  return sources;
}

/**
 * A light's size at a moment, between 94% and 100% of its reach. Each light wavers on its own,
 * and the same moment always gives the same size, so the flicker needs no random numbers.
 */
export function flicker(reach: number, index: number, timeMs: number): number {
  const wave = 0.6 * Math.sin(timeMs / 180 + index * 1.7) + 0.4 * Math.sin(timeMs / 97 + index);
  return reach * (0.97 + 0.03 * wave);
}
