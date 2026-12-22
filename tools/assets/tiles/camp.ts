import { crop, noise, outline, Painter, shadeVolume, type Point } from "../painter";
import { INK, PALETTE } from "../palette";
import { hex, mix, PixelImage, type Rgba } from "../pixelImage";
import { box, S, type Draw } from "./common";
import { snow } from "./ground";

/** One tier of a thatched roof; stacked tiers overlap like real thatch. */
export function thatch(edge: "left" | "middle" | "right"): Draw {
  return (tile) => {
    for (let y = 0; y < S; y += 1) {
      for (let x = 0; x < S; x += 1) {
        const strand = noise(x, 0, 151);
        const base =
          strand < 0.3 ? PALETTE.thatchDark : strand > 0.8 ? PALETTE.thatchLight : PALETTE.thatch;
        tile.set(x, y, noise(x, y, 157) < 0.06 ? PALETTE.thatchDark : base);
      }
    }
    tile.fillRect(0, 0, S, 1, PALETTE.thatchLight);
    tile.fillRect(0, 9, S, 1, PALETTE.thatchDark);
    for (let x = 0; x < S; x += 1) {
      const fringe = 2 + Math.floor(noise(x, 1, 163) * 4);
      tile.fillRect(x, S - fringe, 1, fringe, mix(PALETTE.thatchDark, INK, 0.35));
    }
    tile.fillRect(0, S - 1, S, 1, INK);
    if (edge === "left") {
      tile.fillRect(0, 0, 3, S, PALETTE.thatchDark);
      tile.fillRect(0, 0, 1, S, INK);
    }
    if (edge === "right") {
      tile.fillRect(S - 3, 0, 3, S, PALETTE.thatchDark);
      tile.fillRect(S - 1, 0, 1, S, INK);
    }
  };
}

/** Horizontal logs over a footing of stones. */
export function logWall(tile: PixelImage): void {
  for (let top = 0; top < 26; top += 6) {
    tile.fillRect(0, top, S, 6, PALETTE.log);
    tile.fillRect(0, top, S, 1, PALETTE.logLight);
    tile.fillRect(0, top + 5, S, 1, PALETTE.logDark);
    for (let x = (top * 3) % 11; x < S; x += 11) tile.set(x, top + 2, PALETTE.logDark);
  }
  for (let x = 0; x < S; x += 1) {
    for (let y = 26; y < S - 1; y += 1) {
      const joint = (x + Math.floor((y - 26) / 3) * 4) % 8 === 0 || y === 28;
      tile.set(x, y, joint ? PALETTE.stoneDark : PALETTE.stone);
    }
  }
  tile.fillRect(0, S - 1, S, 1, INK);
}

/** A square opening in the logs, with a hide flap rolled up above it. */
export function hutWindow(tile: PixelImage): void {
  logWall(tile);
  box(tile, 7, 5, 18, 15, PALETTE.logDark, PALETTE.logLight, INK);
  tile.fillRect(9, 7, 14, 11, mix(INK, PALETTE.logDark, 0.4));
  tile.fillRect(9, 7, 14, 2, PALETTE.hideDark);
  box(tile, 6, 2, 20, 5, PALETTE.hide, PALETTE.hideDark, PALETTE.hideDark);
}

/** A doorway hung with a hide curtain. */
export function hutDoor(tile: PixelImage): void {
  logWall(tile);
  tile.fillRect(7, 3, 18, 29, INK);
  tile.fillRect(8, 5, 16, 26, PALETTE.hide);
  for (const x of [11, 15, 19]) tile.fillRect(x, 5, 1, 24, PALETTE.hideDark);
  for (let x = 8; x < 24; x += 2) tile.set(x, 30, PALETTE.hideDark);
  box(tile, 5, 1, 22, 5, PALETTE.log, PALETTE.logLight, PALETTE.logDark);
}

/** Sharpened stakes lashed together. */
export function palisade(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    tile.fillRect(0, 27, S, 3, mix(groundColor, INK, 0.3));
    const stakes = new PixelImage(S, S);
    const p = new Painter(stakes);
    for (let x = 1; x < S; x += 6) {
      const top = 3 + (x % 3);
      p.polygon(
        [
          [x, top + 5],
          [x + 2.5, top],
          [x + 5, top + 5],
          [x + 5, 29],
          [x, 29],
        ],
        PALETTE.log,
      );
    }
    shadeVolume(stakes, { highlightDepth: 1, shadowDepth: 2 });
    for (const y of [13, 22]) {
      for (let x = 0; x < S; x += 1) if (stakes.get(x, y)) stakes.set(x, y, PALETTE.hideDark);
    }
    outline(stakes);
    tile.blit(stakes, 0, 0);
  };
}

export function sign(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 29], 9, 2.5, mix(groundColor, INK, 0.35));
    box(tile, 14, 16, 5, 14, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
    box(tile, 3, 5, 26, 13, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
    tile.fillRect(3, 10, 26, 1, INK);
    for (const [x, y, w] of [
      [7, 8, 15],
      [7, 13, 11],
    ] as const) {
      tile.fillRect(x, y, w, 1, PALETTE.woodDark);
    }
    for (const y of [7, 15]) tile.fillRect(14, y, 5, 1, PALETTE.hideDark);
  };
}

/** A ring of stones round crossed logs and a fire. Blocks movement; used as a resting spot. */
export function campfire(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 24], 13, 6, mix(groundColor, INK, 0.3));
    fireAndStones(tile);
  };
}

function fireAndStones(tile: PixelImage): void {
  const fire = new PixelImage(S, S);
  const f = new Painter(fire);
  f.line([7, 26], [25, 20], 3, PALETTE.log);
  f.line([7, 20], [25, 26], 3, PALETTE.logDark);
  f.polygon(
    [
      [10, 23],
      [12, 14],
      [15, 17],
      [17, 6],
      [20, 15],
      [22, 12],
      [23, 23],
    ],
    PALETTE.flame,
  );
  f.polygon(
    [
      [13, 23],
      [15, 16],
      [17, 12],
      [19, 17],
      [20, 23],
    ],
    PALETTE.flameLight,
  );
  outline(fire);
  tile.blit(fire, 0, 0);
  const stones = new PixelImage(S, S);
  const s = new Painter(stones);
  for (let i = 0; i < 9; i += 1) {
    const angle = Math.PI * (0.05 + (i / 8) * 0.9);
    s.ellipse([16 + Math.cos(angle) * 12, 25 + Math.sin(angle) * 5], 2.6, 2, PALETTE.stone);
  }
  shadeVolume(stones, { highlightDepth: 1, shadowDepth: 1 });
  outline(stones);
  tile.blit(stones, 0, 0);
}

const DRIFTWOOD = { face: hex("#a89c88"), light: hex("#cfc6b2"), dark: hex("#7a6e5c") } as const;

/** A post of bleached driftwood standing in the sand, notched each year at the lowest tide. */
export function tidePost(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 29], 8, 2.5, mix(groundColor, INK, 0.35));
    const post = new PixelImage(S, S);
    box(post, 11, 0, 10, 30, DRIFTWOOD.face, DRIFTWOOD.light, DRIFTWOOD.dark);
    const notch = mix(DRIFTWOOD.dark, INK, 0.45);
    for (const [y, width] of [
      [3, 5],
      [5, 5],
      [7, 5],
      [9, 6],
      [12, 6],
      [16, 7],
      [21, 8],
    ] as const) {
      post.fillRect(12, y, width, 1, notch);
    }
    outline(post);
    tile.blit(post, 0, 0);
  };
}

/** A well dug down through the dry riverbed to the water still running underneath, ringed with stones. */
export function well(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 22], 14, 7, mix(groundColor, INK, 0.3));
    const ring = new PixelImage(S, S);
    const p = new Painter(ring);
    p.ellipse([16, 19], 13, 8, PALETTE.stone);
    p.ellipse([16, 18], 9, 5, INK);
    p.ellipse([16, 19], 7, 3.5, mix(PALETTE.waterDeep, INK, 0.55));
    p.line([13, 20], [17, 20], 1, PALETTE.waterLight);
    for (const [x, y] of [
      [5, 17],
      [9, 24],
      [16, 26],
      [23, 24],
      [27, 17],
      [11, 11],
      [21, 11],
    ] as const) {
      ring.fillRect(x - 1, y - 1, 3, 1, PALETTE.stoneDark);
    }
    outline(ring);
    tile.blit(ring, 0, 0);
    const stick = new Painter(tile);
    stick.line([25, 27], [30, 3], 2, PALETTE.wood);
    stick.line([28, 5], [31, 2], 1, PALETTE.woodLight);
  };
}

/** Two forked poles with a fishing net hung between them to dry. */
export function netRack(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 29], 14, 2.5, mix(groundColor, INK, 0.35));
    const rack = new PixelImage(S, S);
    const p = new Painter(rack);
    const cord = hex("#d8cba8");
    for (let x = 6; x <= 26; x += 4) {
      p.line([x, 9], [x + (x < 16 ? 1 : -1), 24 - Math.abs(x - 16) * 0.3], 1, cord);
    }
    for (let y = 12; y <= 22; y += 4) p.line([5, y - 1], [27, y - 1], 1, cord);
    p.line([4, 8], [28, 8], 2, PALETTE.woodDark);
    for (const x of [4, 28] as const) {
      p.line([x, 29], [x, 6], 2.5, PALETTE.wood);
      p.line([x, 7], [x - 2, 4], 1, PALETTE.wood);
      p.line([x, 7], [x + 2, 4], 1, PALETTE.wood);
    }
    p.ellipse([16, 25], 2, 1.5, PALETTE.waterLight);
    outline(rack);
    tile.blit(rack, 0, 0);
  };
}

/** A wall of bleached driftwood driven into the sand and lashed with cord, gapped and uneven. */
export function driftwoodWall(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    tile.fillRect(0, 27, S, 3, mix(groundColor, INK, 0.3));
    const stakes = new PixelImage(S, S);
    const p = new Painter(stakes);
    for (const [x, top, width, lean] of [
      [0, 6, 5, 1],
      [6, 2, 6, -1],
      [13, 7, 4, 2],
      [18, 3, 6, 0],
      [25, 5, 6, -1],
    ] as const) {
      p.polygon(
        [
          [x + lean, top + 2],
          [x + lean + width / 2, top],
          [x + lean + width, top + 3],
          [x + width, 29],
          [x, 29],
        ],
        noise(x, top, 307) < 0.5 ? DRIFTWOOD.face : DRIFTWOOD.light,
      );
      p.line([x + 1 + lean / 2, top + 6], [x + 1, 26], 1, DRIFTWOOD.dark);
    }
    shadeVolume(stakes, { highlightDepth: 1, shadowDepth: 2 });
    for (const y of [12, 21]) {
      for (let x = 0; x < S; x += 1) if (stakes.get(x, y)) stakes.set(x, y, PALETTE.hideDark);
    }
    outline(stakes);
    tile.blit(stakes, 0, 0);
  };
}

/** A bleached driftwood log washed up on the sand, its roots still clawing at the air. */
export function driftwoodLog(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 25], 14, 3, mix(groundColor, INK, 0.35));
    const log = new PixelImage(S, S);
    const p = new Painter(log);
    p.line([4, 21], [25, 18], 6, DRIFTWOOD.face);
    p.line([5, 19], [24, 16], 1, DRIFTWOOD.light);
    p.line([6, 23], [25, 20], 1, DRIFTWOOD.dark);
    for (const [to, width] of [
      [[30, 9], 2],
      [[31, 17], 2],
      [[29, 24], 1.5],
    ] as const) {
      p.line([25, 18], to, width, DRIFTWOOD.face);
    }
    p.ellipse([4, 21], 2.5, 3, DRIFTWOOD.light);
    p.ellipse([4, 21], 1, 1.5, DRIFTWOOD.dark);
    outline(log);
    tile.blit(log, 0, 0);
  };
}

/** Planks lashed across two beams, laid over the water between the stilt huts. */
export function boardwalk(tile: PixelImage): void {
  tile.fillRect(0, 0, S, S, PALETTE.woodDark);
  for (let x = 0; x < S; x += 8) {
    box(tile, x, 1, 8, 30, PALETTE.wood, PALETTE.woodLight, PALETTE.woodDark);
    for (const y of [6, 25]) tile.fillRect(x + 1, y, 6, 1, PALETTE.hideDark);
    tile.set(x + 2 + (x % 3), 14, PALETTE.woodDark);
  }
}

/** Two posts driven into the sea bed under a hut's floor, with the water moving round them. */
export function stilts(drawWater: Draw): Draw {
  return (tile) => {
    drawWater(tile);
    const posts = new PixelImage(S, S);
    const p = new Painter(posts);
    p.line([3, 17], [28, 17], 2, PALETTE.logDark);
    for (const x of [4, 23]) p.rect(x, 0, 5, 26, PALETTE.log);
    shadeVolume(posts, { highlightDepth: 1, shadowDepth: 2 });
    outline(posts);
    tile.blit(posts, 0, 0);
    const ripples = new Painter(tile);
    for (const x of [6.5, 25.5]) ripples.ellipse([x, 27], 5, 1.5, PALETTE.waterLight);
  };
}

export const BONE_HUT_SIZE = { columns: 5, rows: 3 } as const;

/**
 * A winter hut of the steppe, five tiles wide and three tall: hides stretched over a frame of
 * mammoth bone, weighed down with jaws, two tusks crossed over the door. The door is in the middle
 * of the bottom row.
 */
export function boneHut(): readonly (readonly Draw[])[] {
  const { columns, rows } = BONE_HUT_SIZE;
  const width = columns * S;
  const height = rows * S;
  const middle = width / 2;
  const floor = height - 6;
  const canvas = new PixelImage(width, height);
  new Painter(canvas).ellipse([middle, floor], 76, 6, mix(PALETTE.snowDark, INK, 0.3));

  const dome = new PixelImage(width, height);
  const d = new Painter(dome);
  const arch: readonly Point[] = Array.from({ length: 25 }, (_, i): Point => {
    const angle = Math.PI + (Math.PI * i) / 24;
    return [middle + Math.cos(angle) * 68, floor + Math.sin(angle) * 80];
  });
  d.polygon(arch, PALETTE.hide);
  for (const dx of [-44, -22, 22, 44]) {
    d.line([middle + dx, floor], [middle + dx * 0.45, 14], 1, PALETTE.hideDark);
  }
  for (let i = 0; i < 9; i += 1) {
    const x = middle - 36 + i * 9;
    d.ellipse([x, 14 + Math.abs(i - 4) ** 2 * 0.7], 7, 3.5, PALETTE.snowLight);
  }
  shadeVolume(dome, { highlightDepth: 2, shadowDepth: 6 });
  outline(dome);
  canvas.blit(dome, 0, 0);

  const bones = new PixelImage(width, height);
  const b = new Painter(bones);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i += 1) {
      const x = middle + side * (24 + i * 13);
      b.ellipse([x, floor - 5], 7, 5, PALETTE.bone);
      b.ellipse([x, floor - 7], 3.5, 2, PALETTE.boneDark);
      if (i < 3) b.ellipse([x + side * 5, floor - 14], 6, 4.5, PALETTE.bone);
    }
  }
  outline(bones);
  canvas.blit(bones, 0, 0);

  const door = new PixelImage(width, height);
  const o = new Painter(door);
  o.ellipse([middle, floor - 14], 12, 18, mix(PALETTE.hideDark, INK, 0.7));
  o.rect(middle - 12, floor - 14, 24, 14, mix(PALETTE.hideDark, INK, 0.7));
  for (const side of [-1, 1]) {
    const tusk: readonly Point[] = [
      [middle + side * 15, floor],
      [middle + side * 19, floor - 16],
      [middle + side * 13, floor - 32],
      [middle - side * 5, floor - 41],
    ];
    tusk.slice(1).forEach((to, i) => {
      const from = tusk[i];
      if (from !== undefined) o.line(from, to, 4 - i, PALETTE.bone);
    });
  }
  outline(door);
  canvas.blit(door, 0, 0);

  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column): Draw => {
      const piece = crop(canvas, column * S, row * S, S, S);
      return (tile) => {
        snow(tile);
        tile.blit(piece, 0, 0);
      };
    }),
  );
}
