import { readFileSync } from "node:fs";
import { join } from "node:path";
import { OVERHEAD_LAYER_PROPERTY } from "../../src/application/ports/WorldMapDecoder";
import type { Continent, Region } from "../../src/domain/world/continent";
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
function readLayers(path: string, region: Region): readonly TiledLayer[] {
  const json: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (!isRecord(json) || json.width !== region.width || json.height !== region.height) {
    throw new Error(`${path} is not ${region.width}×${region.height}, as its continent says`);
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
export function drawWorldMap(mapsDirectory: string, continent: Continent): PixelImage {
  const colors = tileColors();
  const { width, height } = continent;
  const image = new PixelImage(width, height);
  const charted = new Uint8Array(width * height);

  for (const region of continent.regions) {
    const layers = readLayers(join(mapsDirectory, `${region.mapId}.tmj`), region);
    const ordered = [...layers.filter((l) => !l.overhead), ...layers.filter((l) => l.overhead)];
    for (let y = 0; y < region.height; y += 1) {
      for (let x = 0; x < region.width; x += 1) {
        let color: Rgba | null = null;
        for (const layer of ordered) {
          const gid = layer.data[y * region.width + x] ?? 0;
          if (gid > 0) color = colors[gid - 1] ?? color;
        }
        if (color === null) throw new Error(`${region.mapId} has no tile at ${x},${y}`);
        image.set(region.x + x, region.y + y, color);
        charted[(region.y + y) * width + region.x + x] = 1;
      }
    }
  }

  const isCharted = (x: number, y: number): boolean =>
    x >= 0 && y >= 0 && x < width && y < height && charted[y * width + x] === 1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (isCharted(x, y)) continue;
      const coast =
        isCharted(x - 1, y) || isCharted(x + 1, y) || isCharted(x, y - 1) || isCharted(x, y + 1);
      image.set(x, y, coast ? COAST : (x + y) % 4 === 0 ? UNCHARTED_HATCH : UNCHARTED);
    }
  }
  return image;
}
