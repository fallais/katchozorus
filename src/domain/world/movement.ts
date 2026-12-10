import type { Direction } from "./direction";
import {
  characterAt,
  gatherSpotAt,
  interactionAt,
  setBattleAt,
  type MapCharacter,
  type MapGatherSpot,
  type MapSetBattle,
  terrainAt,
  type Interaction,
  type Terrain,
  type TilePosition,
  type WorldMap,
} from "./worldMap";

const OFFSETS: Readonly<Record<Direction, TilePosition>> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function neighbor(position: TilePosition, direction: Direction): TilePosition {
  const offset = OFFSETS[direction];
  return { x: position.x + offset.x, y: position.y + offset.y };
}

export type StepPlan =
  | { readonly kind: "blocked" }
  | { readonly kind: "walk"; readonly to: TilePosition; readonly terrain: Terrain };

const NONE_WAITING: ReadonlySet<string> = new Set();

/** `waiting` holds the set battles whose creatures stand on the map right now. */
export function planStep(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
  waiting: ReadonlySet<string> = NONE_WAITING,
): StepPlan {
  const to = neighbor(from, direction);
  const terrain = terrainAt(map, to.x, to.y);
  if (
    terrain === "blocked" ||
    characterAt(map, to.x, to.y) !== undefined ||
    gatherSpotAt(map, to.x, to.y) !== undefined ||
    setBattleAt(map, to.x, to.y, waiting) !== undefined
  ) {
    return { kind: "blocked" };
  }
  return { kind: "walk", to, terrain };
}

export function facedCharacter(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
): MapCharacter | undefined {
  const target = neighbor(from, direction);
  return characterAt(map, target.x, target.y);
}

export function facedSetBattle(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
  waiting: ReadonlySet<string>,
): MapSetBattle | undefined {
  const target = neighbor(from, direction);
  return setBattleAt(map, target.x, target.y, waiting);
}

export function facedGatherSpot(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
): MapGatherSpot | undefined {
  const target = neighbor(from, direction);
  return gatherSpotAt(map, target.x, target.y);
}

export function facedInteraction(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
): Interaction | undefined {
  const target = neighbor(from, direction);
  return interactionAt(map, target.x, target.y);
}
