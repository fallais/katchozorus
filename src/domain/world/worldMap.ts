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

/** `read` only shows the text; `rest` shows it and then lets the team recover. */
export type InteractionEffect = "read" | "rest";

/** Something on a tile that the player can face and press A on. */
export interface Interaction extends TilePosition {
  /** Looked up in the player's language, so maps stay language-neutral. */
  readonly textKey: string;
  readonly effect: InteractionEffect;
}

/**
 * Someone standing on a tile; they block the way and can be talked to. A character the story
 * moves has one placement per stage, each kept for the quests between its two bounds.
 */
export interface MapCharacter extends TilePosition {
  readonly id: string;
  readonly facing: Direction;
  /** The quest that, once completed, brings them here; `null` if they are here from the start. */
  readonly appearsAfter: string | null;
  /** The quest that, once completed, takes them away; `null` if they stay for good. */
  readonly leavesAfter: string | null;
}

/** What stands on a map right now, beyond its fixed terrain and gathering spots. */
export interface MapPresence {
  readonly characters: readonly MapCharacter[];
  /** Set battles whose creatures wait on the map. */
  readonly setBattles: ReadonlySet<string>;
}

/**
 * Where a set battle's creature waits. It fills the rectangle, blocking it, only while it is there:
 * see `isSetBattleWaiting`.
 */
export interface MapSetBattle extends TilePosition {
  readonly id: string;
  readonly width: number;
  readonly height: number;
  /** Which way the creature looks. */
  readonly facing: "left" | "right";
}

/** A place to gather from. It stands in the way whether or not it has regrown. */
export interface MapGatherSpot extends TilePosition {
  /** Unique within its map. */
  readonly id: string;
  readonly nodeId: string;
}

/** A named part of a map, such as a camp, announced when the player walks into it. */
export interface Area extends TilePosition {
  readonly name: string;
  readonly width: number;
  readonly height: number;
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
  readonly interactions: readonly Interaction[];
  readonly characters: readonly MapCharacter[];
  readonly setBattles: readonly MapSetBattle[];
  readonly gatherSpots: readonly MapGatherSpot[];
  /** Checked in order; the first area containing a tile is the one it belongs to. */
  readonly areas: readonly Area[];
  readonly encounterTableId: string | null;
  /** Unlit places, such as caves, where only light sources and the player's surroundings show. */
  readonly dark: boolean;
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

interface Rectangle extends TilePosition {
  readonly width: number;
  readonly height: number;
}

const covers = (rectangle: Rectangle, x: number, y: number): boolean =>
  x >= rectangle.x &&
  y >= rectangle.y &&
  x < rectangle.x + rectangle.width &&
  y < rectangle.y + rectangle.height;

export function warpAt(map: WorldMap, x: number, y: number): Warp | undefined {
  return map.warps.find((warp) => covers(warp, x, y));
}

export function areaAt(map: WorldMap, x: number, y: number): Area | undefined {
  return map.areas.find((area) => covers(area, x, y));
}

export function characterAt(
  characters: readonly MapCharacter[],
  x: number,
  y: number,
): MapCharacter | undefined {
  return characters.find((character) => character.x === x && character.y === y);
}

/** The set battle whose creature fills this tile, among those waiting right now. */
export function setBattleAt(
  map: WorldMap,
  x: number,
  y: number,
  waiting: ReadonlySet<string>,
): MapSetBattle | undefined {
  return map.setBattles.find((setBattle) => waiting.has(setBattle.id) && covers(setBattle, x, y));
}

export function gatherSpotAt(map: WorldMap, x: number, y: number): MapGatherSpot | undefined {
  return map.gatherSpots.find((spot) => spot.x === x && spot.y === y);
}

export function interactionAt(map: WorldMap, x: number, y: number): Interaction | undefined {
  return map.interactions.find((interaction) => interaction.x === x && interaction.y === y);
}
