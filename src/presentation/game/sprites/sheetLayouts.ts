import { GROWTH_STAGES } from "@/domain/creature/species";
import { DIRECTIONS } from "@/domain/world/direction";

/** Shared by the asset generator and the game so sprite sheets and frame lookups always agree. */
export const PLAYER_SHEET = {
  frameWidth: 32,
  frameHeight: 48,
  directions: DIRECTIONS,
  framesPerDirection: 3,
} as const;

export const CREATURE_SHEET = {
  frameSize: 128,
  stages: GROWTH_STAGES,
} as const;

export const TILESET = {
  name: "overworld",
  tileSize: 32,
  columns: 8,
  /** Tile indices the game draws directly as sprites; the generator verifies them. */
  frames: { tallGrassFront: 18 },
} as const;
