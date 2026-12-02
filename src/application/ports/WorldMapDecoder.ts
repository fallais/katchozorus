import type { Result } from "@/domain/shared/result";
import type { WorldMap } from "@/domain/world/worldMap";

/** Tile layers with this boolean property set are drawn above actors and never block movement. */
export const OVERHEAD_LAYER_PROPERTY = "overhead";

export interface WorldMapDecoder {
  decode(mapId: string, raw: unknown): Result<WorldMap, readonly string[]>;
}
