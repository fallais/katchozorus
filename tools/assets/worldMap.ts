import { readFileSync } from "node:fs";
import { join } from "node:path";
import { OVERHEAD_LAYER_PROPERTY } from "../../src/application/ports/WorldMapDecoder";
import { WORLD_ATLAS } from "../../src/content/worldAtlas";
import type { AtlasZone } from "../../src/domain/world/atlas";
import { INK } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";
import { S } from "./tiles/common";
import { TILES } from "./tileset";

const UNCHARTED = hex("#c9bf9f");
const UNCHARTED_HATCH = hex("#b5aa88");
const COAST = mix(INK, UNCHARTED, 0.35);

/** Every tile reduced to the average of its opaque pixels: one map pixel per tile. */
function tileColors(): readonly (Rgba | null)[] {
  return TILES.map((definition) => {
    const tile = new PixelImage(S, S);
    definition.draw(tile);
    let [r, g, b, count] = [0, 0, 0, 0];
    for (let y = 0; y < S; y += 1) {
      for (let x = 0; x < S; x += 1) {
        const pixel = tile.get(x, y);
        if (pixel === null) continue;
        r += pixel[0];
        g += pixel[1];
        b += pixel[2];
        count += 1;
      }
    }
    if (count === 0) return null;
    return [Math.round(r / count), Math.round(g / count), Math.round(b / count), 255] as const;
  });
}

interface TiledLayer {
  readonly data: readonly number[];
  readonly overhead: boolean;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

/** Reads the tile layers of a shipped map; the asset tools wrote it, so a mismatch is a bug. */
function readLayers(path: string, zone: AtlasZone): readonly TiledLayer[] {
  const json: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (!isRecord(json) || json.width !== zone.width || json.height !== zone.height) {
    throw new Error(`${path} is not ${zone.width}×${zone.height}, as the world atlas says`);
  }
  if (!Array.isArray(json.layers)) throw new Error(`${path} has no layers`);
  return json.layers.flatMap((layer: unknown): TiledLayer[] => {
    if (!isRecord(layer) || layer.type !== "tilelayer") return [];
    const { data, properties } = layer;
    if (!Array.isArray(data) || !data.every((gid) => typeof gid === "number")) {
      throw new Error(`${path} has a tile layer without tile data`);
    }
    const overhead =
      Array.isArray(properties) &&
      properties.some(
        (property: unknown) =>
          isRecord(property) &&
          property.name === OVERHEAD_LAYER_PROPERTY &&
          property.value === true,
      );
    return [{ data: data as readonly number[], overhead }];
  });
}

/**
 * The continent seen from above, one pixel per tile, painted from the shipped maps so it always
 * matches them. Overhead layers win, so tree crowns and roofs show as they do in game.
 */
export function drawWorldMap(mapsDirectory: string): PixelImage {
  const colors = tileColors();
  const image = new PixelImage(WORLD_ATLAS.width, WORLD_ATLAS.height);
  const charted = new Uint8Array(WORLD_ATLAS.width * WORLD_ATLAS.height);

  for (const zone of WORLD_ATLAS.zones) {
    const layers = readLayers(join(mapsDirectory, `${zone.mapId}.tmj`), zone);
    const ordered = [...layers.filter((l) => !l.overhead), ...layers.filter((l) => l.overhead)];
    for (let y = 0; y < zone.height; y += 1) {
      for (let x = 0; x < zone.width; x += 1) {
        let color: Rgba | null = null;
        for (const layer of ordered) {
          const gid = layer.data[y * zone.width + x] ?? 0;
          if (gid > 0) color = colors[gid - 1] ?? color;
        }
        if (color === null) throw new Error(`${zone.mapId} has no tile at ${x},${y}`);
        image.set(zone.x + x, zone.y + y, color);
        charted[(zone.y + y) * WORLD_ATLAS.width + zone.x + x] = 1;
      }
    }
  }

  const isCharted = (x: number, y: number): boolean =>
    x >= 0 &&
    y >= 0 &&
    x < WORLD_ATLAS.width &&
    y < WORLD_ATLAS.height &&
    charted[y * WORLD_ATLAS.width + x] === 1;
  for (let y = 0; y < WORLD_ATLAS.height; y += 1) {
    for (let x = 0; x < WORLD_ATLAS.width; x += 1) {
      if (isCharted(x, y)) continue;
      const coast =
        isCharted(x - 1, y) || isCharted(x + 1, y) || isCharted(x, y - 1) || isCharted(x, y + 1);
      image.set(x, y, coast ? COAST : (x + y) % 4 === 0 ? UNCHARTED_HATCH : UNCHARTED);
    }
  }
  return image;
}
