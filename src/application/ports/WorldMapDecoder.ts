import type { Result } from "@/domain/shared/result";
import type { WorldMap } from "@/domain/world/worldMap";

export interface WorldMapDecoder {
  decode(mapId: string, raw: unknown): Result<WorldMap, readonly string[]>;
}
