import { describe, expect, it } from "vitest";
import { TILESET } from "../sprites/sheetLayouts";
import { legCoversFor, type TileGrid } from "./legCovers";

const FIRST_GID = 1;
const EMPTY = -1;
const gid = (frame: number) => frame + FIRST_GID;
const grid = (rows: readonly (readonly number[])[]): TileGrid =>
  rows.map((row) => row.map((index) => ({ index })));

describe("legCoversFor", () => {
  const thicket = gid(TILESET.frames["fern-thicket"]);
  const shallows = gid(TILESET.frames.shallows);
  const plain = gid(0);

  it("covers legs on wading tiles with their matching front frame", () => {
    const covers = legCoversFor([grid([[thicket, plain, shallows]])], FIRST_GID, 3, 1);
    expect(covers.frameAt(0, 0)).toBe(TILESET.frames["fern-thicket-front"]);
    expect(covers.frameAt(1, 0)).toBeNull();
    expect(covers.frameAt(2, 0)).toBe(TILESET.frames["shallows-front"]);
  });

  it("lets a later layer's cover win and ignores empty tiles", () => {
    const covers = legCoversFor(
      [grid([[thicket, thicket]]), grid([[EMPTY, shallows]])],
      FIRST_GID,
      2,
      1,
    );
    expect(covers.frameAt(0, 0)).toBe(TILESET.frames["fern-thicket-front"]);
    expect(covers.frameAt(1, 0)).toBe(TILESET.frames["shallows-front"]);
  });

  it("offsets ground tiles by the tileset's first GID", () => {
    const covers = legCoversFor([grid([[TILESET.frames.reeds + 10]])], 10, 1, 1);
    expect(covers.frameAt(0, 0)).toBe(TILESET.frames["reeds-front"]);
  });

  it("has no cover outside the map or between tiles", () => {
    const covers = legCoversFor([grid([[thicket]])], FIRST_GID, 1, 1);
    expect(covers.frameAt(-1, 0)).toBeNull();
    expect(covers.frameAt(1, 0)).toBeNull();
    expect(covers.frameAt(0, 1)).toBeNull();
    expect(covers.frameAt(0.5, 0)).toBeNull();
  });
});
