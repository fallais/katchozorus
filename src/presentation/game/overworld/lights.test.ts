import { describe, expect, it } from "vitest";
import { TILESET } from "../sprites/sheetLayouts";
import type { TileGrid } from "./legCovers";
import { flicker, lightSourcesIn } from "./lights";

const FIRST_GID = 1;
const grid = (rows: readonly (readonly number[])[]): TileGrid =>
  rows.map((row) => row.map((index) => ({ index })));

describe("lightSourcesIn", () => {
  it("finds torches, fires and daylight on every layer", () => {
    const torch = TILESET.frames.torch + FIRST_GID;
    const exit = TILESET.frames["cave-exit"] + FIRST_GID;
    const fire = TILESET.frames.campfire + FIRST_GID;
    const plain = FIRST_GID;
    const lights = lightSourcesIn(
      [
        grid([
          [plain, torch],
          [exit, plain],
        ]),
        grid([
          [-1, -1],
          [-1, fire],
        ]),
      ],
      FIRST_GID,
    );
    expect(lights.map(({ x, y }) => [x, Math.round(y)])).toEqual([
      [1, 1],
      [0, 1],
      [1, 1],
    ]);
    expect(lights[0]?.y).toBeGreaterThan(0);
    expect(lights.every((light) => light.reach > 0)).toBe(true);
  });
});

describe("flicker", () => {
  it("wavers within a few percent of the light's reach, the same way at the same moment", () => {
    for (let time = 0; time < 5000; time += 37) {
      const size = flicker(4, 2, time);
      expect(size).toBeGreaterThanOrEqual(4 * 0.94);
      expect(size).toBeLessThanOrEqual(4);
      expect(flicker(4, 2, time)).toBe(size);
    }
    expect(flicker(4, 0, 1000)).not.toBe(flicker(4, 1, 1000));
  });
});
