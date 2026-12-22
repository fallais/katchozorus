import { crop, noise, outline, Painter, shadeVolume, speckle, type Point } from "../painter";
import { INK, PALETTE } from "../palette";
import { hex, mix, PixelImage, type Rgba } from "../pixelImage";
import { cellsAt, S, type Draw } from "./common";
import { blackSand, redTrail, saltCrust } from "./ground";

const ROCK_STONES: readonly (readonly [number, number])[] = [
  [5, 5],
  [19, 3],
  [28, 14],
  [12, 16],
  [4, 26],
  [20, 26],
];

/** Grey, blocky cliff stone. */
export function rockWall(tile: PixelImage): void {
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const { nearest, offsetX, offsetY, edge } = cellsAt(x, y, ROCK_STONES);
      const face = nearest % 3 === 0 ? mix(PALETTE.rock, PALETTE.rockDark, 0.3) : PALETTE.rock;
      const litSide = offsetX + offsetY < 0;
      const color =
        edge < 1.2
          ? mix(PALETTE.rockDark, INK, 0.5)
          : edge < 2.6
            ? litSide
              ? PALETTE.rockLight
              : PALETTE.rockDark
            : noise(x, y, 113) < 0.08
              ? PALETTE.rockDark
              : face;
      tile.set(x, y, color);
    }
  }
}

interface Strata {
  /** Bands from top to bottom, each four pixels deep, so eight of them repeat every tile. */
  readonly bands: readonly Rgba[];
  readonly pale: Rgba;
  readonly dark: Rgba;
}

const MESA_STRATA: Strata = {
  bands: [
    PALETTE.mesaLight,
    PALETTE.mesa,
    PALETTE.mesa,
    PALETTE.mesaDark,
    PALETTE.mesaPale,
    PALETTE.mesaLight,
    PALETTE.mesa,
    PALETTE.mesaDark,
  ],
  pale: PALETTE.mesaPale,
  dark: PALETTE.mesaDark,
};

const SANDSTONE_STRATA: Strata = {
  bands: [
    PALETTE.sandstonePale,
    PALETTE.sandstoneLight,
    PALETTE.sandstone,
    PALETTE.sandstone,
    PALETTE.sandstoneDark,
    PALETTE.sandstoneLight,
    PALETTE.sandstonePale,
    PALETTE.sandstone,
  ],
  pale: PALETTE.sandstonePale,
  dark: PALETTE.sandstoneDark,
};

const ICE_STRATA: Strata = {
  bands: [
    PALETTE.iceLight,
    PALETTE.ice,
    PALETTE.ice,
    PALETTE.iceDark,
    PALETTE.iceLight,
    PALETTE.ice,
    mix(PALETTE.ice, PALETTE.iceDark, 0.5),
    PALETTE.iceDark,
  ],
  pale: PALETTE.snowLight,
  dark: PALETTE.iceDark,
};

/** Chalky sea-cliff limestone, greyed by the spray, so the face stands out from the pale clifftop. */
const SEA_CLIFF_STRATA: Strata = {
  bands: [
    PALETTE.limestoneLight,
    PALETTE.limestone,
    PALETTE.limestone,
    PALETTE.limestoneDark,
    mix(PALETTE.limestoneDark, PALETTE.rockDark, 0.5),
    PALETTE.limestone,
    PALETTE.limestoneDark,
    mix(PALETTE.limestoneDark, PALETTE.rockDark, 0.3),
  ],
  pale: PALETTE.limestoneLight,
  dark: mix(PALETTE.limestoneDark, PALETTE.rockDark, 0.5),
};

/** A layered cliff face, with wavy strata and a few vertical cracks. */
function layeredCliff(tile: PixelImage, { bands, pale, dark }: Strata): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const shifted = y + Math.round(1.5 * Math.sin(turn(x)) + Math.sin(turn(2 * x + 7)));
      const stratum = ((Math.floor(shifted / 4) % bands.length) + bands.length) % bands.length;
      const band = bands[stratum] ?? dark;
      const grain = noise(x, y, 173);
      tile.set(x, y, grain < 0.08 ? mix(band, INK, 0.2) : grain > 0.96 ? pale : band);
    }
  }
  const cracks = new Painter(tile);
  cracks.line([7, 0], [9, 14], 1, mix(dark, INK, 0.4));
  cracks.line([9, 14], [7, 22], 1, mix(dark, INK, 0.4));
  cracks.line([24, 12], [25, 31], 1, mix(dark, INK, 0.4));
}

/** The red sandstone of the badlands mesas. */
export function mesa(tile: PixelImage): void {
  layeredCliff(tile, MESA_STRATA);
}

/** The pale, wind-worn sandstone of the deep desert. */
export function sandstone(tile: PixelImage): void {
  layeredCliff(tile, SANDSTONE_STRATA);
}

/** The face of the sea cliffs above the world ocean. */
export function seaCliff(tile: PixelImage): void {
  layeredCliff(tile, SEA_CLIFF_STRATA);
}

/** The front of the ice sheet: old blue ice in pressed layers, white where it has just broken. */
export function iceCliff(tile: PixelImage): void {
  layeredCliff(tile, ICE_STRATA);
}

/**
 * The red rock with one line of grey clay through it, a finger wide and dark with soot at its foot:
 * the giants' bones all lie below that line.
 */
export function greyBand(tile: PixelImage): void {
  mesa(tile);
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let x = 0; x < S; x += 1) {
    const top = 14 + Math.round(Math.sin(turn(x)));
    tile.fillRect(x, top, 1, 1, PALETTE.greyfallLight);
    tile.fillRect(
      x,
      top + 1,
      1,
      3,
      noise(x, 1, 311) < 0.2 ? PALETTE.greyfallDark : PALETTE.greyfall,
    );
    tile.fillRect(x, top + 4, 1, 2, INK);
  }
}

/** Chalk sea cliffs: soft white rock in thick beds, each parted by a row of black flint nodules. */
export function chalkCliff(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  const BED = 11;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const shifted = y + Math.round(Math.sin(turn(x)));
      const inBed = ((shifted % BED) + BED) % BED;
      const bed = Math.floor(shifted / BED);
      const grain = noise(x, y, 251);
      const nodule = (inBed === 5 || inBed === 6) && noise(Math.floor(x / 3), bed, 263) > 0.5;
      const color = nodule
        ? inBed === 5
          ? mix(PALETTE.flint, PALETTE.chalkLight, 0.35)
          : PALETTE.flint
        : inBed === 0
          ? PALETTE.chalkLight
          : inBed === BED - 1
            ? PALETTE.chalkDark
            : grain < 0.06
              ? PALETTE.chalkDark
              : PALETTE.chalk;
      tile.set(x, y, color);
    }
  }
  const cracks = new Painter(tile);
  cracks.line([12, 0], [13, 9], 1, PALETTE.chalkDark);
  cracks.line([26, 14], [25, 27], 1, PALETTE.chalkDark);
}

/** Highland granite peeling off in curved sheets, each lit on its upper lip. */
export function granite(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const bowed = y + 2 * Math.sin(turn(x)) + Math.sin(turn(2 * x + 5));
      const inSheet = (((bowed % 11) + 11) % 11) / 11;
      const grain = noise(x, y, 197);
      const face =
        grain < 0.1 ? PALETTE.graniteDark : grain > 0.9 ? PALETTE.granitePink : PALETTE.granite;
      const color =
        inSheet < 0.12
          ? PALETTE.graniteLight
          : inSheet > 0.88
            ? mix(PALETTE.graniteDark, INK, 0.35)
            : inSheet > 0.72
              ? PALETTE.graniteDark
              : face;
      tile.set(x, y, color);
    }
  }
  const joints = new Painter(tile);
  joints.line([10, 2], [11, 9], 1, mix(PALETTE.graniteDark, INK, 0.4));
  joints.line([23, 13], [22, 20], 1, mix(PALETTE.graniteDark, INK, 0.4));
  joints.line([5, 24], [6, 30], 1, mix(PALETTE.graniteDark, INK, 0.4));
}

/** Lagoon limestone splits into thick, even plates; each ledge is lit on its upper lip. */
export function limestone(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const shifted = y + Math.round(Math.sin(turn(x + 3)));
      const inPlate = ((shifted % 8) + 8) % 8;
      const grain = noise(x, y, 211);
      const face = grain < 0.06 ? PALETTE.limestoneDark : PALETTE.limestone;
      const color =
        inPlate === 0
          ? PALETTE.limestoneLight
          : inPlate === 7
            ? mix(PALETTE.limestoneDark, INK, 0.3)
            : inPlate === 6
              ? PALETTE.limestoneDark
              : face;
      tile.set(x, y, color);
    }
  }
  const joint = mix(PALETTE.limestoneDark, INK, 0.2);
  const joints = new Painter(tile);
  joints.line([7, 2], [7, 5], 1, joint);
  joints.line([22, 10], [22, 13], 1, joint);
  joints.line([13, 18], [13, 21], 1, joint);
  joints.line([27, 26], [27, 29], 1, joint);
}

/** A split plate of limestone propped on the ground, with a small skeleton pressed into it. */
export function fossilSlab(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 27], 14, 4, mix(groundColor, INK, 0.35));
    const slab = new PixelImage(S, S);
    const p = new Painter(slab);
    p.polygon(
      [
        [3, 26],
        [4, 9],
        [9, 5],
        [27, 4],
        [29, 8],
        [28, 26],
      ],
      PALETTE.limestone,
    );
    shadeVolume(slab, { highlightDepth: 2, shadowDepth: 3 });
    const print = mix(PALETTE.limestoneDark, INK, 0.25);
    p.line([8, 18], [14, 15], 1, print);
    p.line([14, 15], [22, 16], 1, print);
    p.line([22, 16], [26, 11], 1, print);
    p.ellipse([7, 18], 2, 1.5, print);
    for (const x of [15, 17, 19]) p.line([x, 14], [x, 18], 1, print);
    p.line([16, 16], [13, 21], 1, print);
    p.line([20, 16], [21, 21], 1, print);
    p.line([12, 13], [9, 9], 1, print);
    p.line([10, 10], [14, 8], 1, print);
    outline(slab);
    tile.blit(slab, 0, 0);
  };
}

export const GRANITE_STONE: StoneColors = { face: PALETTE.granite, crack: PALETTE.graniteDark };

interface StoneColors {
  readonly face: Rgba;
  readonly crack: Rgba;
}

export const GREY_STONE: StoneColors = { face: PALETTE.rock, crack: PALETTE.rockDark };
export const RED_STONE: StoneColors = { face: PALETTE.mesa, crack: PALETTE.mesaDark };
export const SANDSTONE: StoneColors = { face: PALETTE.sandstone, crack: PALETTE.sandstoneDark };

export function boulder(drawGround: Draw, groundColor: Rgba, stone: StoneColors): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([17, 27], 13, 4, mix(groundColor, INK, 0.35));
    const rock = new PixelImage(S, S);
    new Painter(rock).polygon(
      [
        [5, 27],
        [3, 19],
        [7, 10],
        [15, 5],
        [24, 7],
        [29, 15],
        [29, 24],
        [25, 28],
      ],
      stone.face,
    );
    speckle(rock, 127, 0.1, 0.2);
    shadeVolume(rock, { highlightDepth: 3, shadowDepth: 4 });
    new Painter(rock).line([18, 11], [21, 18], 1, stone.crack);
    rock.set(22, 19, stone.crack);
    outline(rock);
    tile.blit(rock, 0, 0);
  };
}

function bones(draw: (painter: Painter, image: PixelImage) => void) {
  return (drawGround: Draw, groundColor: Rgba): Draw =>
    (tile) => {
      drawGround(tile);
      new Painter(tile).ellipse([16, 27], 14, 4, mix(groundColor, INK, 0.3));
      const image = new PixelImage(S, S);
      draw(new Painter(image), image);
      shadeVolume(image, { highlightDepth: 1, shadowDepth: 2, shadow: 0.2 });
      outline(image);
      tile.blit(image, 0, 0);
    };
}

/** The bleached skull of a big predator, jaws half buried. */
export const skull = bones((p, image) => {
  p.polygon(
    [
      [2, 20],
      [6, 13],
      [14, 9],
      [24, 8],
      [30, 12],
      [30, 22],
      [24, 27],
      [4, 25],
    ],
    PALETTE.bone,
  );
  p.ellipse([22, 14], 3.5, 3, INK);
  p.ellipse([14, 16], 2.5, 3, mix(PALETTE.boneDark, INK, 0.5));
  p.ellipse([27, 19], 2, 2.5, mix(PALETTE.boneDark, INK, 0.5));
  for (let x = 4; x < 22; x += 3) {
    image.set(x, 23, PALETTE.bone);
    image.set(x, 24, PALETTE.boneDark);
    image.set(x + 1, 22, INK);
  }
  p.line([3, 21], [22, 21], 1, PALETTE.boneDark);
});

/** A ribcage arching out of the ground. */
export const ribs = bones((p) => {
  p.line([2, 26], [30, 24], 2, PALETTE.boneDark);
  for (const [x, h] of [
    [5, 10],
    [10, 15],
    [15, 18],
    [20, 17],
    [25, 13],
  ] as const) {
    const top = 26 - h;
    p.line([x, 26], [x - 3, top + 4], 2, PALETTE.bone);
    p.line([x - 3, top + 4], [x + 1, top], 2, PALETTE.bone);
  }
});

/**
 * A lake bank cut back into a low cliff: pale bands of old ashfalls between thick dark lake mud.
 * Band depths are uneven but add up to the tile height, so the pattern repeats every tile.
 */
const ASH_BANDS: readonly (readonly [depth: number, ash: boolean])[] = [
  [7, false],
  [2, true],
  [5, false],
  [4, true],
  [9, false],
  [1, true],
  [4, false],
];

export function ashBands(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  const bandAt: boolean[] = ASH_BANDS.flatMap(([depth, ash]) => Array<boolean>(depth).fill(ash));
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const sag = Math.round(Math.sin(turn(x + 5)) * 0.8);
      const row = (((y + sag) % S) + S) % S;
      const ash = bandAt[row] ?? false;
      const above = bandAt[(row + S - 1) % S] ?? false;
      const grain = noise(x, y, 277);
      const color = ash
        ? above
          ? PALETTE.greyfall
          : PALETTE.greyfallLight
        : grain < 0.08
          ? PALETTE.lakeMudDark
          : above
            ? mix(PALETTE.lakeMud, INK, 0.25)
            : PALETTE.lakeMud;
      tile.set(x, y, color);
    }
  }
  const crack = new Painter(tile);
  crack.line([9, 1], [10, 6], 1, PALETTE.lakeMudDark);
  crack.line([24, 18], [23, 26], 1, PALETTE.lakeMudDark);
}

/** Where each wisp of steam drifts on each frame, rising from the vent and thinning out. */
const STEAM: Readonly<Record<0 | 1, readonly (readonly [x: number, y: number, r: number])[]>> = {
  0: [
    [15, 17, 4],
    [17, 12, 3.5],
    [15, 7, 3],
    [17, 3, 2],
  ],
  1: [
    [17, 17, 4],
    [15, 12, 3.5],
    [17, 7, 3],
    [14, 3, 2],
  ],
};

/** A crack in the black sand ringed with cinders, glowing deep down and breathing steam. */
/** The ground round a vent, and the tones its scorch mark and steam are mixed from. */
interface VentGround {
  readonly draw: Draw;
  readonly dark: Rgba;
  readonly light: Rgba;
}

const BLACK_SAND_VENT: VentGround = {
  draw: blackSand,
  dark: PALETTE.blackSandDark,
  light: PALETTE.blackSandLight,
};

export function steamVent(frame: 0 | 1, ground: VentGround = BLACK_SAND_VENT): Draw {
  return (tile) => {
    ground.draw(tile);
    const p = new Painter(tile);
    p.ellipse([16, 24], 12, 5, mix(ground.dark, INK, 0.3));
    const vent = new PixelImage(S, S);
    const v = new Painter(vent);
    for (const [x, y] of [
      [6, 22],
      [10, 26],
      [16, 27],
      [22, 26],
      [26, 22],
      [21, 19],
      [11, 19],
    ] as const) {
      v.ellipse([x, y], 3, 2.2, PALETTE.cinderDark);
    }
    v.ellipse([16, 22.5], 7, 3, INK);
    v.ellipse([16, 23], 4.5, 1.6, mix(PALETTE.ember, INK, 0.35));
    v.ellipse([16, 23], 2, 0.8, PALETTE.ember);
    outline(vent);
    tile.blit(vent, 0, 0);
    for (const [x, y, r] of STEAM[frame]) {
      p.ellipse([x, y], r, r * 0.8, mix(PALETTE.steam, ground.light, 0.35));
      p.ellipse([x - 0.5, y - 0.5], r * 0.6, r * 0.5, PALETTE.steam);
    }
  };
}

/** A vent in the crust a hot spring leaves round itself, breathing steam. */
export const saltSteamVent = (frame: 0 | 1): Draw =>
  steamVent(frame, {
    draw: saltCrust,
    dark: PALETTE.saltCrustDark,
    light: PALETTE.saltCrustLight,
  });

const STONE_TRUNK = {
  bark: hex("#a8503a"),
  barkLight: hex("#d88a4a"),
  barkDark: hex("#6e3a34"),
  rings: hex("#e8c060"),
  heart: hex("#7a4a6a"),
} as const;

/** A fallen trunk turned to stone and broken into rounds, its banded rings showing at the breaks. */
export function stoneTrunk(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([16, 25], 15, 3.5, mix(groundColor, INK, 0.35));
    const log = new PixelImage(S, S);
    const p = new Painter(log);
    for (const [left, right] of [
      [2, 13],
      [15, 29],
    ] as const) {
      p.rect(left, 15, right - left, 9, STONE_TRUNK.bark);
      p.line([left, 16], [right - 1, 16], 1, STONE_TRUNK.barkLight);
      p.line([left + 1, 21], [right - 2, 21], 1, STONE_TRUNK.barkDark);
      p.ellipse([right, 19.5], 2.5, 4.5, STONE_TRUNK.barkLight);
      p.ellipse([right, 19.5], 1.6, 3.2, STONE_TRUNK.rings);
      p.ellipse([right, 19.5], 0.8, 1.4, STONE_TRUNK.heart);
    }
    speckle(log, 349, 0.1, 0.15);
    outline(log);
    tile.blit(log, 0, 0);
  };
}

/** A block of pale limestone fallen from a headland, with a coiled stone shell set in its face. */
export function spiralStone(drawGround: Draw, groundColor: Rgba): Draw {
  return (tile) => {
    boulder(drawGround, groundColor, { face: PALETTE.limestone, crack: PALETTE.limestoneDark })(
      tile,
    );
    const p = new Painter(tile);
    const center = [15, 17] as const;
    const groove = mix(PALETTE.limestoneDark, INK, 0.55);
    p.ellipse(center, 7, 7, PALETTE.limestoneDark);
    p.ellipse(center, 6, 6, PALETTE.limestoneLight);
    let previous: readonly [number, number] = center;
    for (let turn = 0.4; turn <= 3 * Math.PI; turn += 0.25) {
      const radius = 0.65 + turn * 0.62;
      const point = [
        center[0] + Math.cos(turn) * radius,
        center[1] + Math.sin(turn) * radius,
      ] as const;
      p.line(previous, point, 1, groove);
      previous = point;
    }
    for (let rib = 0; rib < 2 * Math.PI; rib += Math.PI / 6) {
      const inner = [center[0] + Math.cos(rib) * 4.2, center[1] + Math.sin(rib) * 4.2] as const;
      const outer = [center[0] + Math.cos(rib) * 5.8, center[1] + Math.sin(rib) * 5.8] as const;
      p.line(inner, outer, 1, PALETTE.limestoneDark);
    }
  };
}

/** Smooth round stones, worn by a long-neck's gut and dropped in a heap where the herd rests. */
const HEAP_STONES: readonly (readonly [x: number, y: number, radius: number, tone: number])[] = [
  [9, 23, 4.5, 0],
  [17, 24, 5, 1],
  [24, 22, 4, 2],
  [13, 17, 4.5, 2],
  [21, 16, 4, 0],
  [17, 10, 3.5, 1],
];

export function stoneHeap(drawGround: Draw, groundColor: Rgba): Draw {
  const tones = [PALETTE.stone, PALETTE.limestoneDark, mix(PALETTE.stone, PALETTE.mesa, 0.3)];
  return (tile) => {
    drawGround(tile);
    new Painter(tile).ellipse([17, 27], 13, 4, mix(groundColor, INK, 0.35));
    const heap = new PixelImage(S, S);
    const p = new Painter(heap);
    for (const [x, y, radius, tone] of HEAP_STONES) {
      const face = tones[tone] ?? PALETTE.stone;
      p.ellipse([x, y], radius, radius * 0.8, face);
      p.ellipse(
        [x - radius * 0.35, y - radius * 0.35],
        radius * 0.3,
        radius * 0.22,
        mix(face, PALETTE.limestoneLight, 0.6),
      );
    }
    shadeVolume(heap, { highlightDepth: 1, shadowDepth: 2, shadow: 0.2 });
    outline(heap);
    tile.blit(heap, 0, 0);
  };
}

export const CRAG_SIZE = { columns: 5, rows: 6 } as const;

const FLINT = hex("#3a3a44");
const FLINT_FLECK = hex("#8a8a96");

/**
 * The red spire Redcrag is named after, five tiles wide and six tall, over a seam of dark flint at
 * its foot, standing on the trail of the capital's yard.
 */
export function crag(): readonly (readonly Draw[])[] {
  const { columns, rows } = CRAG_SIZE;
  const width = columns * S;
  const height = rows * S;
  const canvas = new PixelImage(width, height);
  new Painter(canvas).ellipse([width / 2, height - 6], 58, 7, mix(PALETTE.redEarth, INK, 0.35));

  const rock = new PixelImage(width, height);
  const p = new Painter(rock);
  const body: readonly Point[] = [
    [34, height - 4],
    [38, 150],
    [46, 112],
    [52, 72],
    [56, 40],
    [62, 28],
    [98, 28],
    [104, 40],
    [108, 72],
    [114, 112],
    [122, 150],
    [126, height - 4],
  ];
  p.polygon(body, PALETTE.mesa);
  p.ellipse([80, 24], 32, 13, PALETTE.mesa);
  const seamTop = height - 34;
  const seamBottom = height - 24;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!rock.get(x, y)) continue;
      if (y >= seamTop && y < seamBottom) {
        rock.set(x, y, noise(x, y, 619) < 0.12 ? FLINT_FLECK : FLINT);
        continue;
      }
      const shifted = y + Math.round(1.5 * Math.sin(x / 9) + Math.sin(x / 4 + 1));
      const bands = MESA_STRATA.bands;
      const band = bands[Math.floor(shifted / 5) % bands.length] ?? MESA_STRATA.dark;
      const grain = noise(x, y, 607);
      rock.set(x, y, grain < 0.07 ? mix(band, INK, 0.2) : grain > 0.97 ? MESA_STRATA.pale : band);
    }
  }
  const crack = mix(MESA_STRATA.dark, INK, 0.4);
  p.line([66, 44], [62, 96], 1, crack);
  p.line([62, 96], [66, 140], 1, crack);
  p.line([96, 60], [100, 120], 1, crack);
  p.line([84, 120], [82, seamTop], 1, crack);
  shadeVolume(rock, { highlightDepth: 2, shadowDepth: 5 });
  outline(rock);
  canvas.blit(rock, 0, 0);

  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column): Draw => {
      const piece = crop(canvas, column * S, row * S, S, S);
      return (tile) => {
        redTrail(tile);
        tile.blit(piece, 0, 0);
      };
    }),
  );
}

const PAGE_STONE = { face: hex("#666a72"), dark: hex("#42464e"), light: hex("#8a8f96") } as const;

/** The oldest stone of all: dark shale in beds as thin as pages. */
export function pageStone(tile: PixelImage): void {
  const turn = (value: number) => (2 * Math.PI * value) / S;
  const PAGE = 4;
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const shifted = y + Math.round(Math.sin(turn(x)));
      const inPage = ((shifted % PAGE) + PAGE) % PAGE;
      const page = Math.floor(shifted / PAGE);
      const broken = noise(Math.floor(x / 5), page, 337) < 0.18;
      tile.set(
        x,
        y,
        inPage === 0
          ? PAGE_STONE.light
          : inPage === PAGE - 1 || (broken && inPage === 2)
            ? PAGE_STONE.dark
            : PAGE_STONE.face,
      );
    }
  }
}

/** Page stone split open on a crawler with a ribbed shield, pale against the dark. */
export function pageFossil(tile: PixelImage): void {
  pageStone(tile);
  const p = new Painter(tile);
  p.ellipse([16, 16], 12, 13, mix(PAGE_STONE.dark, INK, 0.3));
  p.ellipse([16, 16], 11, 12, PAGE_STONE.face);
  p.ellipse([16, 17], 5.5, 8, PALETTE.boneDark);
  p.ellipse([16, 10], 6.5, 3.5, PALETTE.bone);
  for (const side of [-1, 1]) {
    p.line([16 + side * 6, 10], [16 + side * 8, 18], 1, PALETTE.bone);
    tile.set(16 + side * 3, 10, INK);
  }
  for (let y = 14; y <= 23; y += 2) p.line([12, y], [20, y], 1, PALETTE.bone);
  p.line([16, 13], [16, 24], 1, mix(PALETTE.boneDark, INK, 0.3));
}
