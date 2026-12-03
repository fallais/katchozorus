import { noise, outline, Painter, shadeVolume, type Point } from "../painter";
import { INK, PALETTE } from "../palette";
import { mix, PixelImage } from "../pixelImage";
import { cellsAt, S, speckledGround, type Draw } from "./common";
import { grass } from "./ground";

const CAVE_STONES: readonly (readonly [number, number])[] = [
  [6, 4],
  [21, 6],
  [29, 19],
  [13, 15],
  [5, 27],
  [22, 28],
];

/** Packed earth with a few loose pebbles. */
export function caveFloor(tile: PixelImage): void {
  speckledGround(tile, 191, PALETTE.caveFloor, PALETTE.caveFloorDark, PALETTE.caveFloorLight);
  for (const [x, y] of [
    [6, 9],
    [23, 4],
    [14, 22],
    [27, 26],
  ] as const) {
    tile.fillRect(x, y, 2, 1, PALETTE.caveFloorLight);
    tile.fillRect(x, y + 1, 2, 1, PALETTE.caveFloorDark);
  }
}

/** The rock above the cave, seen from overhead: too dark to make out much. */
export function caveCeiling(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { edge } = cellsAt(x, y, CAVE_STONES);
      tile.set(
        x,
        y,
        edge < 1 ? INK : noise(x, y, 193) < 0.05 ? PALETTE.caveCeilingLight : PALETTE.caveCeiling,
      );
    }
  }
}

/** The face of the cave wall, lit at its top edge and darkening towards the floor. */
export function caveWall(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { nearest, offsetX, offsetY, edge } = cellsAt(x, y, CAVE_STONES);
      const face =
        nearest % 2 === 0 ? PALETTE.caveRock : mix(PALETTE.caveRock, PALETTE.caveRockDark, 0.4);
      const lit = offsetX + offsetY < 0;
      const shaded =
        edge < 1.2
          ? mix(PALETTE.caveRockDark, INK, 0.5)
          : edge < 2.4
            ? lit
              ? PALETTE.caveRockLight
              : PALETTE.caveRockDark
            : face;
      tile.set(x, y, mix(shaded, INK, (y / S) * 0.35));
    }
  }
  tile.fillRect(0, 0, S, 1, INK);
  tile.fillRect(0, 1, S, 1, PALETTE.caveRockLight);
}

const FLAMES: Readonly<
  Record<0 | 1, { readonly outer: readonly Point[]; readonly inner: readonly Point[] }>
> = {
  0: {
    outer: [
      [11, 14],
      [13, 6],
      [16, 9],
      [18, 2],
      [21, 10],
      [22, 14],
    ],
    inner: [
      [14, 14],
      [16, 8],
      [19, 14],
    ],
  },
  1: {
    outer: [
      [11, 14],
      [12, 8],
      [15, 4],
      [18, 7],
      [20, 4],
      [22, 14],
    ],
    inner: [
      [13, 14],
      [15, 9],
      [17, 7],
      [19, 14],
    ],
  },
};

/** A torch wedged into the wall; the two frames flicker the flame. */
export function torch(frame: 0 | 1): Draw {
  return (tile) => {
    caveWall(tile);
    const holder = new PixelImage(S, S);
    const p = new Painter(holder);
    p.line([16, 30], [16, 15], 3, PALETTE.wood);
    p.rect(13, 14, 7, 4, PALETTE.hideDark);
    shadeVolume(holder, { highlightDepth: 1, shadowDepth: 1 });
    p.polygon(FLAMES[frame].outer, PALETTE.flame);
    p.polygon(FLAMES[frame].inner, PALETTE.flameLight);
    outline(holder);
    tile.blit(holder, 0, 0);
  };
}

/** A shaggy fur spread on the floor, with a rolled hide for a pillow: the player's bed. */
export function bedroll(tile: PixelImage): void {
  caveFloor(tile);
  new Painter(tile).ellipse([16, 25], 14, 5, mix(PALETTE.caveFloor, INK, 0.4));
  const bed = new PixelImage(S, S);
  const p = new Painter(bed);
  p.fill(PALETTE.fur, (x, y) => {
    const dx = (x + 0.5 - 16) / 14;
    const dy = (y + 0.5 - 18) / 10;
    // The rim is ragged, like the edge of a pelt.
    return dx * dx + dy * dy <= 1 - noise(x, y, 197) * 0.18;
  });
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      if (bed.get(x, y) === null) continue;
      const tuft = noise(x, Math.floor(y / 2), 199);
      if (tuft < 0.25) bed.set(x, y, PALETTE.furDark);
      else if (tuft > 0.85) bed.set(x, y, PALETTE.furLight);
    }
  }
  p.ellipse([16, 10], 9, 3.5, PALETTE.hide);
  p.line([9, 10], [23, 10], 1, PALETTE.hideDark);
  shadeVolume(bed, { highlightDepth: 1, shadowDepth: 2 });
  outline(bed);
  tile.blit(bed, 0, 0);
}

/** The way out: floor lit by daylight from the cave mouth, greener towards the outside. */
export function caveExit(tile: PixelImage): void {
  caveFloor(tile);
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const pixel = tile.get(x, y);
      if (pixel === null) continue;
      const daylight = 0.25 + (y / S) * 0.45;
      const lit = mix(pixel, PALETTE.pathLight, daylight);
      tile.set(x, y, y > S - 6 && noise(x, y, 199) < 0.5 ? mix(lit, PALETTE.grassLight, 0.5) : lit);
    }
  }
}

/** A dark opening at the foot of a rock face, entered by walking up into it. */
export function caveMouth(tile: PixelImage): void {
  grass(tile);
  const rock = new PixelImage(S, S);
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { edge, offsetX, offsetY } = cellsAt(x, y, CAVE_STONES);
      rock.set(
        x,
        y,
        edge < 1.2
          ? PALETTE.rockDark
          : offsetX + offsetY < 0 && edge < 2.4
            ? PALETTE.rockLight
            : PALETTE.rock,
      );
    }
  }
  tile.blit(rock, 0, 0);
  const p = new Painter(tile);
  p.ellipse([16, 18], 11, 13, INK);
  p.rect(5, 18, 22, 14, INK);
  p.ellipse([16, 20], 8, 10, mix(INK, PALETTE.caveCeiling, 0.6));
  p.rect(8, 20, 16, 12, mix(INK, PALETTE.caveCeiling, 0.6));
  p.rect(7, 30, 18, 2, PALETTE.caveFloor);
}
