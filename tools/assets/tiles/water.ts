import { crop, noise, outline, Painter, speckle } from "../painter";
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

/** Shallows over a bed of shellfish: dark mussels clumped on the bottom among pale open valves. */
export function shellBed(tile: PixelImage): void {
  shallows(tile);
  const p = new Painter(tile);
  const mussel = mix(PALETTE.waterDeep, INK, 0.45);
  for (const [x, y, turn] of [
    [6, 7, 0.4],
    [9, 9, -0.3],
    [22, 6, 0.2],
    [25, 19, -0.5],
    [21, 21, 0.3],
    [8, 24, 0.1],
    [12, 26, -0.4],
  ] as const) {
    const dx = Math.cos(turn) * 2;
    const dy = Math.sin(turn) * 2;
    p.line([x - dx, y - dy], [x + dx, y + dy], 2.5, mussel);
    tile.set(Math.round(x - dx), Math.round(y - dy) - 1, PALETTE.shallowsLight);
  }
  for (const [x, y] of [
    [15, 14],
    [28, 28],
    [3, 16],
  ] as const) {
    p.ellipse([x, y], 2, 1.3, PALETTE.shell);
    tile.set(x, y, mix(PALETTE.shell, INK, 0.3));
  }
}

/** Streaks repeat every twelve pixels and move down four a frame, so three frames loop seamlessly. */
const FALL_PERIOD = 12;
const FALL_STEP = FALL_PERIOD / 3;

/** Water falling over a cliff, between dark wet rock at either side of the cleft. */
export function waterfall(phase: number) {
  return (tile: PixelImage): void => {
    for (let x = 0; x < S; x += 1) {
      const lag = Math.floor(noise(x, 0, 229) * FALL_PERIOD);
      for (let y = 0; y < S; y += 1) {
        const streak = (((y - phase * FALL_STEP - lag) % FALL_PERIOD) + FALL_PERIOD) % FALL_PERIOD;
        const color =
          x < 2 || x > S - 3
            ? mix(PALETTE.waterDeep, INK, 0.45)
            : streak < 2
              ? mix(PALETTE.waterLight, WHITE, 0.6)
              : streak < 5
                ? PALETTE.waterLight
                : PALETTE.water;
        tile.set(x, y, color);
      }
    }
  };
}

/** Sea lilies: animals on stalks, anchored in the shallows with their feathered arms spread. */
export function seaLilies(tile: PixelImage): void {
  shallows(tile);
  const lilies = new PixelImage(S, S);
  const p = new Painter(lilies);
  for (const [x, foot, height, lean, arms] of [
    [6, 17, 11, 1, PALETTE.shell],
    [23, 15, 10, -1, PALETTE.ochre],
    [14, 30, 14, -1, PALETTE.straw],
    [27, 30, 11, 1, PALETTE.shell],
  ] as const) {
    const [cx, cy] = [x + lean * 2, foot - height];
    p.line([x, foot], [cx, cy], 1, PALETTE.boneDark);
    for (const reach of [-4, -2, 0, 2, 4]) {
      p.line([cx, cy], [cx + reach, cy - 5 + Math.abs(reach) / 2], 1, arms);
      lilies.set(cx + reach, cy - 6 + Math.floor(Math.abs(reach) / 2), mix(arms, WHITE, 0.45));
    }
  }
  outline(lilies, mix(PALETTE.waterDeep, INK, 0.45));
  tile.blit(lilies, 0, 0);
}

/** A clump of vase and tube sponges, the first animals to build a reef. */
export function sponges(tile: PixelImage): void {
  shallows(tile);
  new Painter(tile).ellipse([16, 28], 13, 3, PALETTE.shallowsDark);
  const clump = new PixelImage(S, S);
  const p = new Painter(clump);
  for (const [x, foot, top, radius, color] of [
    [9, 25, 8, 3, PALETTE.straw],
    [23, 26, 5, 3.5, PALETTE.ochre],
    [16, 28, 12, 4, PALETTE.sandstone],
    [27, 28, 18, 2.5, PALETTE.straw],
    [5, 28, 19, 2.5, PALETTE.ochre],
  ] as const) {
    p.polygon(
      [
        [x - radius, top],
        [x + radius, top],
        [x + radius * 0.6, foot],
        [x - radius * 0.6, foot],
      ],
      color,
    );
    p.line([x - radius + 1.5, top + 2], [x - radius * 0.4, foot - 2], 1, mix(color, WHITE, 0.3));
    p.ellipse([x, top], radius, 1.8, mix(color, WHITE, 0.25));
    p.ellipse([x, top], radius - 1.4, 0.9, mix(color, INK, 0.6));
  }
  speckle(clump, 331, 0.12, 0.25);
  outline(clump);
  tile.blit(clump, 0, 0);
}
