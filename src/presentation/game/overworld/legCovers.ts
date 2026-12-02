import { TILESET } from "../sprites/sheetLayouts";

const NO_COVER = -1;

/** Which tileset frame, if any, hides an actor's legs on each tile of a map. */
export interface LegCovers {
  frameAt(x: number, y: number): number | null;
}

/** The parts of a Phaser tile layer this needs: rows of tiles whose `index` is the Tiled GID. */
export type TileGrid = readonly (readonly { readonly index: number }[])[];

/** Later layers win where several layers have a cover on the same tile. */
export function legCoversFor(
  layers: readonly TileGrid[],
  firstGid: number,
  width: number,
  height: number,
): LegCovers {
  const coverByGid = new Map<number, number>(
    TILESET.legCovers.map(({ ground, cover }) => [
      TILESET.frames[ground] + firstGid,
      TILESET.frames[cover],
    ]),
  );
  const frames = new Int16Array(width * height).fill(NO_COVER);
  for (const layer of layers) {
    layer.forEach((row, y) =>
      row.forEach((tile, x) => {
        const cover = coverByGid.get(tile.index);
        if (cover !== undefined && x < width && y < height) frames[y * width + x] = cover;
      }),
    );
  }

  return {
    frameAt(x, y) {
      if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0) return null;
      if (x >= width || y >= height) return null;
      const frame = frames[y * width + x] ?? NO_COVER;
      return frame === NO_COVER ? null : frame;
    },
  };
}
