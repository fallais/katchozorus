import type { Direction } from "./direction";

export interface PlayerLocation {
  readonly mapId: string;
  readonly x: number;
  readonly y: number;
  readonly facing: Direction;
}
