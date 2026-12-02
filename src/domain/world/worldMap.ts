import type { Direction } from "./direction";

export type Terrain = "walkable" | "blocked" | "encounter";

export interface TilePosition {
  readonly x: number;
  readonly y: number;
}

export interface Spawn extends TilePosition {
  readonly facing: Direction;
}

export interface Warp extends TilePosition {
  readonly width: number;
  readonly height: number;
  readonly targetMapId: string;
  readonly targetSpawn: string;
}

export interface Sign extends TilePosition {
  readonly text: string;
}

/** Gameplay view of a map in tile units, independent of how it is stored or rendered. */
export interface WorldMap {
  readonly id: string;
  readonly name: string;
  readonly width: number;
  readonly height: number;
  /** Row-major, `width × height` entries. */
  readonly terrain: readonly Terrain[];
  readonly spawns: ReadonlyMap<string, Spawn>;
  readonly warps: readonly Warp[];
  readonly signs: readonly Sign[];
  readonly encounterTableId: string | null;
}

export function isInside(map: WorldMap, x: number, y: number): boolean {
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    y >= 0 &&
    x < map.width &&
    y < map.height
  );
}

export function terrainAt(map: WorldMap, x: number, y: number): Terrain {
  if (!isInside(map, x, y)) return "blocked";
  return map.terrain[y * map.width + x] ?? "blocked";
}

const covers = (warp: Warp, x: number, y: number): boolean =>
  x >= warp.x && y >= warp.y && x < warp.x + warp.width && y < warp.y + warp.height;

export function warpAt(map: WorldMap, x: number, y: number): Warp | undefined {
  return map.warps.find((warp) => covers(warp, x, y));
}

export function signAt(map: WorldMap, x: number, y: number): Sign | undefined {
  return map.signs.find((sign) => sign.x === x && sign.y === y);
}
