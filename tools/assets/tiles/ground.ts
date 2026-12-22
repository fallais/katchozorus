import { noise, outline, Painter } from "../painter";
import { INK, PALETTE, WHITE } from "../palette";
import { mix, PixelImage, type Rgba } from "../pixelImage";
import { arcs, cellsAt, S, speckledGround, type Draw } from "./common";

export function grass(tile: PixelImage): void {
  speckledGround(tile, 11, PALETTE.grass, PALETTE.grassDark, PALETTE.grassLight);
  for (const [x, y] of [
    [5, 7],
    [20, 4],
    [12, 18],
    [27, 15],
    [3, 26],
    [22, 27],
  ] as const) {
    tile.set(x, y, PALETTE.grassDark);
    tile.set(x + 2, y, PALETTE.grassDark);
    tile.set(x + 1, y + 1, PALETTE.grassDark);
    tile.set(x + 1, y - 1, PALETTE.grassLight);
  }
}

function pebbles(
  tile: PixelImage,
  spots: readonly (readonly [number, number])[],
  dark: Rgba,
  light: Rgba,
): void {
  for (const [x, y] of spots) {
    tile.fillRect(x, y, 3, 2, dark);
    tile.fillRect(x, y, 2, 1, light);
  }
}

const TRAIL_PEBBLES = [
  [6, 5],
  [22, 9],
  [13, 21],
  [27, 26],
  [3, 28],
] as const;

/** Packed dirt worn into the ground by feet and claws. */
export function path(tile: PixelImage): void {
  speckledGround(tile, 23, PALETTE.path, PALETTE.pathDark, PALETTE.pathLight);
  pebbles(tile, TRAIL_PEBBLES, PALETTE.pathDark, PALETTE.pathLight);
}

/**
 * Where a trail frays into the undergrowth: blotches of dirt through the ground cover, so trails get
 * soft, irregular edges instead of straight borders.
 */
export function fray(drawGround: (tile: PixelImage) => void, seed: number) {
  return (tile: PixelImage): void => {
    drawGround(tile);
    const blotches = [
      [8, 9, 6, 4],
      [24, 6, 4, 3],
      [18, 21, 7, 4],
      [5, 26, 4, 3],
    ] as const;
    for (let y = 0; y < S; y += 1) {
      for (let x = 0; x < S; x += 1) {
        const wobble = (noise(x, y, seed) - 0.5) * 0.6;
        const dirt = blotches.some(
          ([cx, cy, rx, ry]) =>
            ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1 + wobble,
        );
        if (dirt) tile.set(x, y, noise(x, y, seed + 1) < 0.1 ? PALETTE.pathDark : PALETTE.path);
      }
    }
  };
}

export function sand(tile: PixelImage): void {
  speckledGround(tile, 71, PALETTE.sand, PALETTE.sandDark, PALETTE.sandLight);
  arcs(
    tile,
    [
      [3, 7],
      [18, 4],
      [9, 19],
      [22, 25],
    ],
    7,
    PALETTE.sandDark,
  );
  tile.fillRect(25, 12, 3, 2, PALETTE.shell);
  tile.set(25, 12, PALETTE.sandLight);
  tile.set(5, 27, PALETTE.sandLight);
  tile.set(6, 27, PALETTE.sandDark);
}

/** Sand giving way to ground cover, with tufts poking through: the soft edge of a beach. */
export function sandTufts(tile: PixelImage): void {
  sand(tile);
  for (const [x, y] of [
    [6, 8],
    [20, 5],
    [13, 17],
    [26, 21],
    [4, 26],
    [17, 28],
  ] as const) {
    for (const [dx, h] of [
      [-2, 3],
      [0, 5],
      [2, 3],
    ] as const) {
      for (let i = 0; i < h; i += 1)
        tile.set(x + dx + (i > 2 ? Math.sign(dx) : 0), y - i, PALETTE.grass);
    }
    tile.set(x, y - 5, PALETTE.grassLight);
    tile.fillRect(x - 2, y + 1, 5, 1, PALETTE.sandDark);
  }
}

export function mud(tile: PixelImage): void {
  speckledGround(tile, 83, PALETTE.mud, PALETTE.mudDark, PALETTE.mudLight);
  const p = new Painter(tile);
  for (const [x, y, r] of [
    [9, 9, 5],
    [23, 22, 4],
  ] as const) {
    p.ellipse([x, y], r, r / 2, PALETTE.mudDark);
    tile.fillRect(x - 2, y - 1, 2, 1, PALETTE.shallowsLight);
  }
}

export function ash(tile: PixelImage): void {
  speckledGround(tile, 101, PALETTE.ash, PALETTE.ashDark, PALETTE.ashLight);
  for (const [x, y] of [
    [7, 6],
    [24, 18],
    [13, 27],
  ] as const) {
    tile.set(x, y, PALETTE.ember);
  }
  new Painter(tile).line([4, 15], [12, 18], 1, PALETTE.ashDark);
  tile.set(13, 19, PALETTE.ashDark);
}

export function cinder(tile: PixelImage): void {
  speckledGround(tile, 109, PALETTE.cinder, PALETTE.cinderDark, PALETTE.cinderLight);
  pebbles(tile, TRAIL_PEBBLES, PALETTE.cinderDark, PALETTE.cinderLight);
}

/** Sun-baked badlands earth, split by dry cracks. */
export function redEarth(tile: PixelImage): void {
  speckledGround(tile, 163, PALETTE.redEarth, PALETTE.redEarthDark, PALETTE.redEarthLight);
  const cracks = new Painter(tile);
  for (const [from, to] of [
    [
      [3, 9],
      [10, 12],
    ],
    [
      [10, 12],
      [13, 18],
    ],
    [
      [10, 12],
      [17, 10],
    ],
    [
      [21, 24],
      [28, 27],
    ],
  ] as const) {
    cracks.line(from, to, 1, PALETTE.redEarthDark);
  }
  pebbles(
    tile,
    [
      [24, 6],
      [6, 25],
    ],
    PALETTE.mesaDark,
    PALETTE.redEarthLight,
  );
}

/** A pale trail of packed earth across the badlands. */
export function redTrail(tile: PixelImage): void {
  speckledGround(tile, 167, PALETTE.mesaPale, PALETTE.redEarthLight, PALETTE.sandLight);
  pebbles(tile, TRAIL_PEBBLES, PALETTE.redEarthDark, PALETTE.sandLight);
}

/** Deep-desert sand, combed by the wind into ripples that run across the tile and wrap. */
export function dune(tile: PixelImage): void {
  speckledGround(tile, 211, PALETTE.dune, PALETTE.duneDark, PALETTE.duneLight);
  for (const [row, phase] of [
    [6, 0],
    [17, 2],
    [27, 4],
  ] as const) {
    for (let x = 0; x < S; x += 1) {
      const y = row + Math.round(1.5 * Math.sin((2 * Math.PI * (x + phase * 3)) / S));
      tile.set(x, y, PALETTE.duneDark);
      tile.set(x, y - 1, PALETTE.duneLight);
    }
  }
}

/** Grass with the first flowers in it: small, pale and cupped, low among the blades. */
export function flowers(tile: PixelImage): void {
  grass(tile);
  const p = new Painter(tile);
  const petal = mix(WHITE, PALETTE.sandLight, 0.35);
  for (const [x, y] of [
    [6, 8],
    [19, 5],
    [27, 16],
    [12, 20],
    [23, 27],
    [4, 27],
  ] as const) {
    p.ellipse([x, y + 1], 2, 1.5, PALETTE.grassDark);
    p.ellipse([x, y], 2, 1.5, petal);
    tile.set(x, y, PALETTE.sand);
  }
}

/** Snow packed by the wind into low drifts, blue in their lee. */
export function snow(tile: PixelImage): void {
  speckledGround(tile, 293, PALETTE.snow, PALETTE.snowDark, PALETTE.snowLight);
  arcs(
    tile,
    [
      [4, 6],
      [20, 11],
      [9, 20],
      [23, 27],
    ],
    8,
    PALETTE.snowDark,
  );
}

/** A trail trodden through the snow to the frozen earth. */
export function snowTrail(tile: PixelImage): void {
  const earth = mix(PALETTE.path, PALETTE.snowDark, 0.5);
  speckledGround(tile, 307, earth, mix(earth, INK, 0.18), PALETTE.snow);
  pebbles(tile, TRAIL_PEBBLES, mix(earth, INK, 0.25), PALETTE.snowLight);
}

/** A track worn white through the turf of the chalk downs, with flints turned up in it. */
export function chalkTrail(tile: PixelImage): void {
  speckledGround(tile, 241, PALETTE.chalk, PALETTE.chalkDark, PALETTE.chalkLight);
  pebbles(tile, TRAIL_PEBBLES, PALETTE.flint, PALETTE.chalkLight);
}

/** A pale trail of packed sand across the dunes. */
export function duneTrail(tile: PixelImage): void {
  speckledGround(tile, 223, PALETTE.sandstonePale, PALETTE.duneLight, PALETTE.saltCrustLight);
  pebbles(tile, TRAIL_PEBBLES, PALETTE.duneDark, PALETTE.saltCrustLight);
}

/**
 * Salt left by a dried-up lake, broken into plates. The cracks meet the edges where the next tile
 * picks them up, so a flat of salt reads as one sheet.
 */
export function saltCrust(tile: PixelImage): void {
  speckledGround(tile, 227, PALETTE.saltCrust, PALETTE.saltCrustDark, PALETTE.saltCrustLight);
  const cracks = new Painter(tile);
  for (const crack of [
    [
      [0, 10],
      [8, 8],
      [16, 11],
      [24, 9],
      [S, 10],
    ],
    [
      [0, 26],
      [6, 24],
      [14, 27],
      [22, 25],
      [S, 26],
    ],
    [
      [8, 8],
      [6, 24],
    ],
    [
      [24, 9],
      [22, 25],
    ],
    [
      [16, 0],
      [16, 11],
    ],
    [
      [14, 27],
      [16, S],
    ],
  ] as const) {
    crack.slice(1).forEach((to, i) => {
      const from = crack[i];
      if (from !== undefined) cracks.line(from, to, 1, PALETTE.saltCrustDark);
    });
  }
}

/** A trail churned by a long-neck herd: the ground trodden flat around round, toe-rimmed prints. */
function trodden(drawGround: Draw, light: Rgba, dark: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    const p = new Painter(tile);
    for (const [x, y] of [
      [9, 9],
      [23, 23],
    ] as const) {
      p.ellipse([x, y + 1], 6, 4.5, light);
      p.ellipse([x, y], 6, 4.5, dark);
      p.ellipse([x, y + 1], 4, 3, mix(dark, INK, 0.2));
      for (const dx of [-4, 0, 4]) tile.set(x + dx, y - 5, mix(dark, INK, 0.3));
    }
  };
}

export const tracks = trodden(path, PALETTE.pathLight, PALETTE.pathDark);
export const redTracks = trodden(redTrail, PALETTE.redEarthLight, PALETTE.redEarthDark);

/** The floor of a pine forest: a mat of brown needles with fallen twigs and cones. */
export function needles(tile: PixelImage): void {
  speckledGround(tile, 191, PALETTE.needles, PALETTE.needlesDark, PALETTE.needlesLight);
  for (let i = 0; i < 26; i += 1) {
    const x = Math.floor(noise(i, 1, 193) * S);
    const y = Math.floor(noise(i, 2, 193) * S);
    const color = i % 3 === 0 ? PALETTE.needlesLight : PALETTE.needlesDark;
    tile.set(x, y, color);
    tile.set((x + 1) % S, (y + (i % 2 === 0 ? 1 : S - 1)) % S, color);
  }
  for (const [x, y] of [
    [7, 21],
    [24, 8],
  ] as const) {
    tile.fillRect(x, y, 3, 2, PALETTE.trunk);
    tile.set(x + 1, y, PALETTE.needlesLight);
  }
}

const SLAB_SEEDS: readonly (readonly [number, number])[] = [
  [7, 6],
  [23, 5],
  [15, 16],
  [4, 24],
  [27, 22],
  [17, 29],
];

/** Pavement of flat limestone plates, worn smooth, with thin dark joints between them. */
export function slabs(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { nearest, offsetX, offsetY, edge } = cellsAt(x, y, SLAB_SEEDS);
      const plate =
        nearest % 2 === 0 ? PALETTE.limestone : mix(PALETTE.limestone, PALETTE.sand, 0.4);
      const color =
        edge < 1
          ? mix(PALETTE.limestoneDark, INK, 0.2)
          : edge < 2 && offsetX + offsetY < 0
            ? PALETTE.limestoneLight
            : noise(x, y, 223) < 0.05
              ? PALETTE.limestoneDark
              : plate;
      tile.set(x, y, color);
    }
  }
}

/** A scraped hollow in warm sand, its eggs hatched: shards of thick shell lie around the rim. */
export function nest(tile: PixelImage): void {
  sand(tile);
  const p = new Painter(tile);
  p.ellipse([16, 17], 11, 7, PALETTE.sandLight);
  p.ellipse([16, 18], 9, 5, PALETTE.sandDark);
  p.ellipse([16, 19], 6, 3, mix(PALETTE.sandDark, INK, 0.2));
  const shard = (at: readonly [number, number], width: number): void => {
    tile.fillRect(at[0], at[1], width, 2, PALETTE.bone);
    tile.fillRect(at[0], at[1] + 2, width, 1, mix(PALETTE.boneDark, INK, 0.3));
  };
  shard([8, 15], 4);
  shard([19, 20], 3);
  shard([14, 13], 2);
  shard([24, 9], 3);
  shard([4, 24], 2);
}

/** Ground heaped from generations of opened shells, bleached pale and crunching underfoot. */
export function shells(tile: PixelImage): void {
  speckledGround(tile, 241, PALETTE.sandLight, PALETTE.sand, PALETTE.bone);
  const layer = new PixelImage(S, S);
  const p = new Painter(layer);
  const ribs = mix(PALETTE.boneDark, INK, 0.25);
  const scallop = (x: number, y: number, color: Rgba): void => {
    p.polygon(
      [
        [x - 4, y],
        [x - 3, y - 3],
        [x, y - 4],
        [x + 3, y - 3],
        [x + 4, y],
        [x + 1, y + 2],
        [x - 1, y + 2],
      ],
      color,
    );
    for (const dx of [-2, 0, 2]) layer.set(x + dx, y - 1, ribs);
    layer.set(x, y - 3, ribs);
  };
  scallop(7, 8, PALETTE.shell);
  scallop(23, 14, PALETTE.bone);
  scallop(11, 25, PALETTE.bone);
  for (const [x, y] of [
    [26, 27],
    [18, 4],
  ] as const) {
    p.ellipse([x, y], 2, 2, PALETTE.bone);
    layer.set(x, y, ribs);
  }
  outline(layer);
  tile.blit(layer, 0, 0);
}

const CLAY_SEEDS: readonly (readonly [number, number])[] = [
  [6, 7],
  [22, 4],
  [14, 19],
  [28, 21],
  [4, 28],
];

/** A dried-out riverbed: pale clay baked into plates, split by cracks, their edges curling up. */
export function clay(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { nearest, offsetX, offsetY, edge } = cellsAt(x, y, CLAY_SEEDS);
      const plate = nearest % 3 === 0 ? mix(PALETTE.clay, PALETTE.clayLight, 0.3) : PALETTE.clay;
      const color =
        edge < 0.9
          ? PALETTE.clayDark
          : edge < 1.8 && offsetX + offsetY < -2
            ? PALETTE.clayLight
            : noise(x, y, 251) < 0.05
              ? mix(PALETTE.clay, PALETTE.clayDark, 0.5)
              : plate;
      tile.set(x, y, color);
    }
  }
}

/** Pine needles under a fresh dusting of ash, drifted into soft grey patches. */
export function ashenNeedles(tile: PixelImage): void {
  needles(tile);
  const drifts = [
    [9, 8, 7, 4],
    [24, 14, 6, 3.5],
    [12, 24, 8, 4],
    [27, 27, 3, 2],
  ] as const;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const wobble = (noise(x, y, 263) - 0.5) * 0.5;
      const depth = Math.min(
        ...drifts.map(
          ([cx, cy, rx, ry]) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2,
        ),
      );
      if (depth <= 0.6 + wobble) {
        tile.set(x, y, noise(x, y, 269) < 0.08 ? PALETTE.greyfallLight : PALETTE.greyfall);
      } else if (depth <= 1 + wobble) {
        tile.set(x, y, mix(tile.get(x, y) ?? PALETTE.needles, PALETTE.greyfall, 0.55));
      } else if (noise(x, y, 271) < 0.04) {
        tile.set(x, y, PALETTE.greyfallLight);
      }
    }
  }
}

/** Ash fallen deep enough to bury the forest floor, rippled where the wind has crossed it. */
export function greyfall(tile: PixelImage): void {
  speckledGround(tile, 271, PALETTE.greyfall, PALETTE.greyfallDark, PALETTE.greyfallLight);
  arcs(
    tile,
    [
      [3, 6],
      [18, 12],
      [6, 21],
      [21, 26],
    ],
    7,
    PALETTE.greyfallLight,
  );
  for (const [x, y] of [
    [26, 4],
    [11, 14],
    [28, 18],
  ] as const) {
    tile.set(x, y, PALETTE.needlesDark);
    tile.set(x + 1, y + 1, PALETTE.needlesDark);
  }
}

/** Black sand ground from old lava, warm underfoot, glinting where the light catches it. */
export function blackSand(tile: PixelImage): void {
  speckledGround(tile, 281, PALETTE.blackSand, PALETTE.blackSandDark, PALETTE.blackSandLight);
  arcs(
    tile,
    [
      [4, 6],
      [19, 3],
      [10, 18],
      [23, 24],
    ],
    7,
    PALETTE.blackSandDark,
  );
  for (const [x, y] of [
    [14, 9],
    [27, 15],
    [6, 25],
    [20, 29],
  ] as const) {
    tile.set(x, y, PALETTE.blackSandLight);
    tile.set(x + 1, y, mix(PALETTE.blackSandLight, PALETTE.ember, 0.25));
  }
}

/**
 * The trail a turtle leaves dragging itself up or down the beach: paddle scrapes either side of the
 * furrow its shell ploughs. It runs straight down the tile, so tracks stack into one long trail.
 */
export function turtleTracks(tile: PixelImage): void {
  blackSand(tile);
  const furrow = mix(PALETTE.blackSandDark, INK, 0.35);
  tile.fillRect(12, 0, 1, S, PALETTE.blackSandLight);
  tile.fillRect(19, 0, 1, S, PALETTE.blackSandLight);
  tile.fillRect(13, 0, 6, S, PALETTE.blackSandDark);
  tile.fillRect(15, 0, 2, S, furrow);
  for (let y = 1; y < S; y += 8) {
    for (const [x, step] of [
      [4, 1],
      [25, -1],
    ] as const) {
      for (let i = 0; i < 4; i += 1) {
        tile.fillRect(x + i * step, y + i, 3, 1, furrow);
        tile.set(x + i * step + (step > 0 ? 3 : -1), y + i, PALETTE.blackSandLight);
      }
    }
  }
}

/** A hollow scraped in the warm sand and filled with long pale eggs, half buried. */
export function clutch(tile: PixelImage): void {
  blackSand(tile);
  const p = new Painter(tile);
  p.ellipse([16, 18], 14, 10, PALETTE.blackSandLight);
  p.ellipse([16, 19], 12, 8, mix(PALETTE.blackSandDark, INK, 0.2));
  const eggs = new PixelImage(S, S);
  const e = new Painter(eggs);
  for (const [x, y] of [
    [9, 17],
    [15, 13],
    [22, 16],
    [12, 23],
    [20, 23],
  ] as const) {
    e.ellipse([x, y], 2.5, 4, PALETTE.bone);
    e.ellipse([x + 1, y + 1.5], 1.5, 2.5, PALETTE.boneDark);
    e.ellipse([x - 0.5, y - 1.5], 1, 1.5, mix(PALETTE.bone, WHITE, 0.6));
  }
  outline(eggs, mix(PALETTE.blackSandDark, INK, 0.5));
  tile.blit(eggs, 0, 0);
  for (const [x, y] of [
    [9, 21],
    [15, 17],
    [22, 20],
    [12, 27],
    [20, 27],
  ] as const) {
    p.ellipse([x, y], 3.5, 1.5, PALETTE.blackSand);
  }
}

/** A ring of long eggs laid in pairs, points inward round an empty middle where the parent sat. */
export function duneClutch(tile: PixelImage): void {
  dune(tile);
  const p = new Painter(tile);
  p.ellipse([16, 17], 13, 10, PALETTE.duneLight);
  p.ellipse([16, 18], 11, 8, PALETTE.duneDark);
  p.ellipse([16, 18], 4, 3, mix(PALETTE.duneDark, INK, 0.15));
  const eggs = new PixelImage(S, S);
  const e = new Painter(eggs);
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * 2 * Math.PI + 0.2;
    const x = 16 + Math.cos(angle) * 8;
    const y = 18 + Math.sin(angle) * 5.5;
    e.ellipse([x, y], 1.8, 2.6, mix(PALETTE.bone, PALETTE.sandstoneDark, 0.35));
    e.ellipse([x - 0.5, y - 1], 0.8, 1, mix(PALETTE.bone, WHITE, 0.4));
  }
  outline(eggs, mix(PALETTE.duneDark, INK, 0.5));
  tile.blit(eggs, 0, 0);
}

/** Round eggs as big as a head, half sunk in the ground, their shells pitted and cracked. */
export function giantEggs(ground: Draw, base: Rgba, dark: Rgba): Draw {
  return (tile) => {
    ground(tile);
    const eggs = new PixelImage(S, S);
    const e = new Painter(eggs);
    const shell = mix(PALETTE.bone, dark, 0.3);
    for (const [x, y, r] of [
      [10, 15, 6],
      [22, 13, 5.5],
      [17, 24, 6],
    ] as const) {
      e.ellipse([x, y], r, r, shell);
      e.ellipse([x - r * 0.3, y - r * 0.35], r * 0.35, r * 0.3, mix(shell, WHITE, 0.45));
      e.ellipse([x + r * 0.25, y + r * 0.3], r * 0.5, r * 0.35, mix(shell, dark, 0.5));
    }
    outline(eggs, mix(dark, INK, 0.55));
    tile.blit(eggs, 0, 0);
    const crack = mix(PALETTE.boneDark, INK, 0.45);
    for (const [x, y] of [
      [9, 12],
      [10, 13],
      [10, 14],
      [11, 15],
      [22, 11],
      [21, 12],
    ] as const) {
      tile.set(x, y, crack);
    }
    for (const [x, y, w] of [
      [4, 20, 13],
      [17, 18, 10],
      [11, 29, 13],
    ] as const) {
      tile.fillRect(x, y, w, 1, dark);
      tile.fillRect(x + 1, y + 1, w - 2, 1, base);
    }
  };
}
