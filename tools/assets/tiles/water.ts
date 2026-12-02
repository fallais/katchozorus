import { crop, noise, Painter } from "../painter";
import { INK, PALETTE, WHITE } from "../palette";
import { mix, PixelImage } from "../pixelImage";
import { arcs, S, wrapOffset } from "./common";

export function water(phase: number) {
  return (tile: PixelImage): void => {
    for (let y = 0; y < S; y += 1) {
      tile.fillRect(
        0,
        y,
        S,
        1,
        y % 16 < 8 ? PALETTE.water : mix(PALETTE.water, PALETTE.waterDeep, 0.5),
      );
    }
    for (const [x, y] of [
      [3, 4],
      [18, 9],
      [8, 19],
      [24, 24],
    ] as const) {
      const wx = (x + phase * 2) % S;
      for (let i = 0; i < 6; i += 1) {
        const lift = i === 0 || i === 5 ? 1 : 0;
        tile.set((wx + i) % S, y + lift, PALETTE.waterLight);
      }
      tile.set((wx + 2) % S, y - 1, WHITE);
    }
  };
}

export function shallows(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const n = noise(x, y, 97);
      tile.set(
        x,
        y,
        n < 0.06
          ? mix(PALETTE.shallows, PALETTE.sand, 0.45)
          : n > 0.97
            ? PALETTE.shallowsDark
            : PALETTE.shallows,
      );
    }
  }
  arcs(
    tile,
    [
      [4, 5],
      [19, 11],
      [7, 22],
      [23, 27],
    ],
    5,
    PALETTE.shallowsLight,
  );
}

/** Water around the actor's shins, with a ring of ripples where it meets the legs. */
export function shallowsFront(tile: PixelImage): void {
  const pool = new PixelImage(S, S);
  shallows(pool);
  const ring = new Painter(pool);
  ring.ellipse([16, 23], 11, 3, PALETTE.shallowsLight);
  ring.ellipse([16, 23.5], 9, 2, PALETTE.shallows);
  tile.blit(crop(pool, 0, 20, S, S - 20), 0, 20);
}

/** Solid crust islands drifting on the melt, as `[x, y, radius]`. */
const LAVA_CRUST: readonly (readonly [number, number, number])[] = [
  [7, 8, 5],
  [23, 21, 6],
  [27, 4, 3],
  [10, 26, 3],
];

export function lava(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const crust = Math.min(
        ...LAVA_CRUST.map(
          ([cx, cy, r]) =>
            Math.hypot(wrapOffset(x + 0.5 - cx), wrapOffset(y + 0.5 - cy)) -
            r -
            noise(x, y, 131) * 1.5,
        ),
      );
      const flow = Math.sin(turn(x + 2 * y) + 1.6 * Math.sin(turn(y)));
      const color =
        crust < -1
          ? noise(x, y, 139) < 0.15
            ? mix(PALETTE.lavaCrust, INK, 0.3)
            : PALETTE.lavaCrust
          : crust < 0.5
            ? mix(PALETTE.lavaCrust, PALETTE.lava, 0.5)
            : flow > 0.75
              ? PALETTE.lavaLight
              : flow < -0.6
                ? mix(PALETTE.lava, PALETTE.lavaCrust, 0.25)
                : PALETTE.lava;
      tile.set(x, y, color);
    }
  }
}
