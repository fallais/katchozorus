import { readFileSync } from "node:fs";
import { join } from "node:path";
import { OVERHEAD_LAYER_PROPERTY } from "../../src/application/ports/WorldMapDecoder";
import type { Continent, Region } from "../../src/domain/world/continent";
import { buildLayers } from "./maps";
import { INK } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";
import { S } from "./tiles/common";
import { TILES } from "./tileset";
import { WILDS } from "./zones/wilds";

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

/** The colour of each tile of a layered grid: the tile drawn on top wins, as in game. */
function paint(
  layers: readonly TiledLayer[],
  width: number,
  height: number,
  colors: readonly (Rgba | null)[],
  place: (x: number, y: number, color: Rgba) => void,
  label: string,
): void {
  const ordered = [...layers.filter((l) => !l.overhead), ...layers.filter((l) => l.overhead)];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let color: Rgba | null = null;
      for (const layer of ordered) {
        const gid = layer.data[y * width + x] ?? 0;
        if (gid > 0) color = colors[gid - 1] ?? color;
      }
      if (color === null) throw new Error(`${label} has no tile at ${x},${y}`);
      place(x, y, color);
    }
  }
}

/**
 * The colour of every tile of the continent, row by row: the average of the tile drawn on top
 * (tree crowns and roofs win, as in game), or `null` where nothing is charted. Regions come from
 * the shipped maps, wilds from their blueprints.
 */
export function continentColors(mapsDirectory: string, continent: Continent): (Rgba | null)[] {
  const colors = tileColors();
  const grid = new Array<Rgba | null>(continent.width * continent.height).fill(null);
  const placeAt =
    (left: number, top: number) =>
    (x: number, y: number, color: Rgba): void => {
      grid[(top + y) * continent.width + left + x] = color;
    };
  for (const region of continent.regions) {
    const layers = readLayers(join(mapsDirectory, `${region.mapId}.tmj`), region);
    paint(layers, region.width, region.height, colors, placeAt(region.x, region.y), region.mapId);
  }
  for (const wild of continent.wilds) {
    const blueprint = WILDS.find((candidate) => candidate.id === wild.id);
    if (blueprint === undefined) throw new Error(`Wild "${wild.id}" has no blueprint`);
    const { ground, overhead } = buildLayers(blueprint, wild.width);
    const layers = [
      { data: ground, overhead: false },
      { data: overhead, overhead: true },
    ];
    paint(layers, wild.width, wild.height, colors, placeAt(wild.x, wild.y), wild.id);
  }
  return grid;
}

/**
 * The continent seen from above, one pixel per tile, painted from the shipped maps so it always
 * matches them.
 */
export function drawWorldMap(mapsDirectory: string, continent: Continent): PixelImage {
  const { width, height } = continent;
  const image = new PixelImage(width, height);
  const grid = continentColors(mapsDirectory, continent);
  grid.forEach((color, index) => {
    if (color !== null) image.set(index % width, Math.floor(index / width), color);
  });

  const isCharted = (x: number, y: number): boolean =>
    x >= 0 && y >= 0 && x < width && y < height && grid[y * width + x] !== null;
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
