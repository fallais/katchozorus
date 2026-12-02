import type { Direction } from "./direction";
import {
  interactionAt,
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

export function planStep(map: WorldMap, from: TilePosition, direction: Direction): StepPlan {
  const to = neighbor(from, direction);
  const terrain = terrainAt(map, to.x, to.y);
  return terrain === "blocked" ? { kind: "blocked" } : { kind: "walk", to, terrain };
}

export function facedInteraction(
  map: WorldMap,
  from: TilePosition,
  direction: Direction,
): Interaction | undefined {
  const target = neighbor(from, direction);
  return interactionAt(map, target.x, target.y);
}
