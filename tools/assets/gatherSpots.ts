import type { GatherNodeId } from "../../src/content/gatherNodes";
import { GATHER_SPOT_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { outline, Painter, shadeVolume, speckle } from "./painter";
import { INK, PALETTE, WHITE } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";

const S = GATHER_SPOT_SHEET.frameSize;
/** The row the spot stands on, matching where actors' feet touch their tile. */
const BASE = 28;
const GROUND_SHADOW: Rgba = [INK[0], INK[1], INK[2], 70];

const AMBER = hex("#e8962a");
const AMBER_LIGHT = hex("#ffd05a");
const OBSIDIAN = hex("#24222c");
const OBSIDIAN_SHEEN = hex("#6a6e8c");
const EMBERROOT = hex("#b8382a");
const EMBERROOT_LIGHT = hex("#e8644a");
const SEED = hex("#e07a2c");
const BUD = hex("#d86a8a");
const BUD_LIGHT = hex("#f2a0b8");
const FORKFERN = hex("#7a8a3a");
const FORKFERN_LIGHT = hex("#a4b456");
const FORKFERN_DARK = hex("#4e5a26");
const STONEWOOD = hex("#a8503a");
const STONEWOOD_LIGHT = hex("#d88a4a");
const STONEWOOD_GOLD = hex("#e8c060");
const STONEWOOD_PURPLE = hex("#7a4a6a");

type Draw = (image: PixelImage) => void;

/** Every spot sits on a soft shadow, so it reads on any ground. */
function spot(draw: Draw, shadowWidth = 11): PixelImage {
  const image = new PixelImage(S, S);
  new Painter(image).ellipse([16, BASE], shadowWidth, 3, GROUND_SHADOW);
  const body = new PixelImage(S, S);
  draw(body);
  image.blit(body, 0, 0);
  return image;
}

function finish(image: PixelImage, edge: Rgba = INK): void {
  shadeVolume(image, { highlightDepth: 1, shadowDepth: 1 });
  outline(image, edge);
}

function frond(p: Painter, from: readonly [number, number], dx: number, dy: number): void {
  const to: [number, number] = [from[0] + dx, from[1] + dy];
  p.line(from, to, 1, PALETTE.fernDark);
  for (let t = 0.25; t < 1; t += 0.25) {
    const x = from[0] + dx * t;
    const y = from[1] + dy * t;
    const spread = 3 * (1 - t) + 1;
    p.line([x, y], [x - spread * Math.sign(dy || 1), y - spread], 1, PALETTE.fern);
    p.line([x, y], [x + spread * Math.sign(dy || 1), y - spread * 0.4], 1, PALETTE.fernLight);
  }
}

const FROND_TIPS = [
  [-11, -9],
  [-6, -15],
  [1, -17],
  [7, -14],
  [12, -8],
] as const;

const fernReady: Draw = (image) => {
  const p = new Painter(image);
  for (const [dx, dy] of FROND_TIPS) frond(p, [16, BASE - 1], dx, dy);
  finish(image, PALETTE.fernDark);
};

const fernSpent: Draw = (image) => {
  const p = new Painter(image);
  for (const [dx] of FROND_TIPS)
    p.line([16, BASE - 1], [16 + dx * 0.3, BASE - 4], 1, PALETTE.fernDark);
  p.line([12, BASE - 2], [11, BASE - 6], 1, PALETTE.fern);
  image.set(10, BASE - 7, PALETTE.fernLight);
  finish(image, PALETTE.fernDark);
};

function cycad(image: PixelImage, crown: Rgba | null): void {
  const p = new Painter(image);
  p.ellipse([16, BASE - 5], 4, 5, PALETTE.cycadTrunk);
  for (let y = BASE - 9; y < BASE; y += 3) {
    for (let x = 13; x < 20; x += 3) image.set(x, y, PALETTE.trunkDark);
  }
  for (const [dx, dy] of [
    [-12, 1],
    [-10, -6],
    [-4, -11],
    [4, -11],
    [10, -6],
    [12, 1],
  ] as const) {
    p.line([16, BASE - 11], [16 + dx, BASE - 11 + dy], 2, PALETTE.fern);
    p.line([16, BASE - 12], [16 + dx * 0.8, BASE - 12 + dy * 0.8], 1, PALETTE.fernLight);
  }
  if (crown !== null) {
    for (const [x, y] of [
      [14, BASE - 13],
      [17, BASE - 14],
      [19, BASE - 12],
      [15, BASE - 10],
    ] as const) {
      p.ellipse([x, y], 1.6, 1.6, crown);
    }
  }
  finish(image, PALETTE.fernDark);
}

const cycadReady: Draw = (image) => cycad(image, SEED);
const cycadSpent: Draw = (image) => cycad(image, null);

function horsetails(image: PixelImage, height: number): void {
  const p = new Painter(image);
  for (const [x, tall] of [
    [9, 0.7],
    [12, 1],
    [15, 0.85],
    [18, 1],
    [21, 0.75],
    [24, 0.9],
  ] as const) {
    const top = BASE - 1 - Math.round(height * tall);
    p.line([x, BASE - 1], [x, top], 1, PALETTE.horsetail);
    for (let y = BASE - 4; y > top; y -= 4) {
      image.set(x, y, PALETTE.horsetailDark);
      if (height > 6) {
        image.set(x - 1, y - 1, PALETTE.horsetail);
        image.set(x + 1, y - 1, PALETTE.horsetail);
      }
    }
    if (height > 6) image.set(x, top - 1, PALETTE.cattail);
  }
  finish(image, PALETTE.horsetailDark);
}

const horsetailReady: Draw = (image) => horsetails(image, 20);
const horsetailSpent: Draw = (image) => horsetails(image, 4);

function coneFlower(image: PixelImage, bud: boolean): void {
  const p = new Painter(image);
  for (const [dx, dy] of [
    [-12, 0],
    [-9, -5],
    [-3, -7],
    [3, -7],
    [9, -5],
    [12, 0],
  ] as const) {
    p.line([16, BASE - 3], [16 + dx, BASE - 3 + dy], 2, PALETTE.fern);
    p.line([16, BASE - 4], [16 + dx * 0.8, BASE - 4 + dy * 0.8], 1, PALETTE.fernLight);
  }
  if (bud) {
    p.line([16, BASE - 4], [16, BASE - 12], 2, PALETTE.fernDark);
    p.ellipse([16, BASE - 16], 3.5, 5, BUD);
    p.line([15, BASE - 19], [15, BASE - 14], 1, BUD_LIGHT);
    for (let y = BASE - 20; y < BASE - 12; y += 2) image.set(17, y, mix(BUD, INK, 0.3));
  }
  finish(image, PALETTE.fernDark);
}

const coneFlowerReady: Draw = (image) => coneFlower(image, true);
const coneFlowerSpent: Draw = (image) => coneFlower(image, false);

function emberroot(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  p.ellipse([16, BASE - 2], 8, 3, mix(PALETTE.ash, INK, 0.2));
  if (ready) {
    for (const [x, lean] of [
      [12, -4],
      [15, -1],
      [18, 2],
      [21, 4],
    ] as const) {
      p.line([x, BASE - 3], [x + lean, BASE - 14], 2, EMBERROOT);
      p.line([x, BASE - 4], [x + lean * 0.7, BASE - 11], 1, EMBERROOT_LIGHT);
    }
    p.ellipse([14, BASE - 3], 2.5, 1.5, EMBERROOT);
    p.ellipse([19, BASE - 3], 2.5, 1.5, EMBERROOT);
  } else {
    p.line([13, BASE - 3], [12, BASE - 6], 1, EMBERROOT);
    p.line([19, BASE - 3], [20, BASE - 5], 1, EMBERROOT);
  }
  finish(image);
}

const emberrootReady: Draw = (image) => emberroot(image, true);
const emberrootSpent: Draw = (image) => emberroot(image, false);

/** Each frond splits in two at its base, the mark of the Triassic seed fern. */
function forkfern(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  p.line([16, BASE - 1], [16, BASE - 6], 2, PALETTE.trunkDark);
  const fronds: readonly (readonly [number, number])[] = ready
    ? [
        [-10, -8],
        [-5, -14],
        [5, -14],
        [10, -8],
      ]
    : [
        [-5, -5],
        [5, -5],
      ];
  for (const [dx, dy] of fronds) {
    const fork: [number, number] = [16 + dx * 0.35, BASE - 6 + dy * 0.35];
    p.line([16, BASE - 6], fork, 1, FORKFERN_DARK);
    for (const spread of [-2.5, 2.5]) {
      const tip: [number, number] = [16 + dx + spread, BASE - 6 + dy - Math.abs(spread) * 0.4];
      p.line(fork, tip, 2, FORKFERN);
      p.line(fork, [tip[0] - spread * 0.3, tip[1] + 1], 1, FORKFERN_LIGHT);
    }
  }
  finish(image, FORKFERN_DARK);
}

const forkfernReady: Draw = (image) => forkfern(image, true);
const forkfernSpent: Draw = (image) => forkfern(image, false);

/** A trunk lying on its side, its cut end showing rings turned to banded stone. */
function stonewood(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const length = ready ? 18 : 9;
  const left = 22 - length;
  p.rect(left, BASE - 9, length, 8, STONEWOOD);
  p.line([left, BASE - 8], [22, BASE - 8], 1, STONEWOOD_LIGHT);
  p.line([left + 2, BASE - 4], [20, BASE - 4], 1, STONEWOOD_PURPLE);
  speckle(image, 337, 0.1, 0.15);
  p.ellipse([23, BASE - 5], 4, 4.5, STONEWOOD_LIGHT);
  p.ellipse([23, BASE - 5], 2.6, 3, STONEWOOD_GOLD);
  p.ellipse([23, BASE - 5], 1.2, 1.4, STONEWOOD_PURPLE);
  finish(image, mix(STONEWOOD_PURPLE, INK, 0.5));
  if (ready) {
    image.set(9, BASE - 10, STONEWOOD_GOLD);
    image.set(15, BASE - 10, STONEWOOD_GOLD);
  } else {
    image.set(9, BASE, STONEWOOD_LIGHT);
    image.set(6, BASE - 1, STONEWOOD);
  }
}

const stonewoodReady: Draw = (image) => stonewood(image, true);
const stonewoodSpent: Draw = (image) => stonewood(image, false);

function rock(image: PixelImage, face: Rgba, height: number, seed: number): Painter {
  const p = new Painter(image);
  p.polygon(
    [
      [6, BASE],
      [5, BASE - height * 0.5],
      [9, BASE - height],
      [17, BASE - height - 2],
      [24, BASE - height + 1],
      [27, BASE - height * 0.4],
      [26, BASE],
    ],
    face,
  );
  speckle(image, seed, 0.12, 0.15);
  return p;
}

function flint(image: PixelImage, ready: boolean): void {
  const p = rock(image, PALETTE.limestoneLight, ready ? 14 : 9, 311);
  const nodules: readonly (readonly [number, number])[] = ready
    ? [
        [11, BASE - 9],
        [18, BASE - 12],
        [22, BASE - 6],
        [14, BASE - 4],
      ]
    : [[20, BASE - 4]];
  for (const [x, y] of nodules) {
    p.ellipse([x, y], 2.5, 2, hex("#3a3a44"));
    image.set(x - 1, y - 1, hex("#6a6a7a"));
  }
  finish(image);
  if (!ready) {
    for (const [x, y] of [
      [4, BASE + 1],
      [27, BASE],
      [29, BASE - 2],
    ] as const) {
      image.set(x, y, PALETTE.limestone);
    }
  }
}

const flintReady: Draw = (image) => flint(image, true);
const flintSpent: Draw = (image) => flint(image, false);

function amber(image: PixelImage, ready: boolean): void {
  const p = rock(image, PALETTE.rock, 15, 313);
  const seam: readonly (readonly [number, number])[] = [
    [8, BASE - 5],
    [14, BASE - 9],
    [20, BASE - 8],
    [25, BASE - 12],
  ];
  seam.forEach((from, i) => {
    const to = seam[i + 1];
    if (to === undefined) return;
    p.line(from, to, ready ? 3 : 2, ready ? AMBER : mix(PALETTE.rockDark, INK, 0.4));
  });
  finish(image);
  if (ready) {
    image.set(14, BASE - 10, AMBER_LIGHT);
    image.set(20, BASE - 9, AMBER_LIGHT);
    image.set(15, BASE - 10, WHITE);
  }
}

const amberReady: Draw = (image) => amber(image, true);
const amberSpent: Draw = (image) => amber(image, false);

function obsidian(image: PixelImage, ready: boolean): void {
  if (ready) {
    const p = rock(image, OBSIDIAN, 16, 317);
    p.line([10, BASE - 12], [14, BASE - 4], 1, OBSIDIAN_SHEEN);
    p.line([19, BASE - 15], [22, BASE - 9], 1, OBSIDIAN_SHEEN);
    finish(image);
    image.set(18, BASE - 16, WHITE);
    return;
  }
  const p = new Painter(image);
  for (const [x, y, r] of [
    [11, BASE - 2, 3],
    [18, BASE - 3, 4],
    [24, BASE - 1, 2],
  ] as const) {
    p.ellipse([x, y], r, r * 0.7, OBSIDIAN);
  }
  image.set(17, BASE - 5, OBSIDIAN_SHEEN);
  finish(image);
}

const obsidianReady: Draw = (image) => obsidian(image, true);
const obsidianSpent: Draw = (image) => obsidian(image, false);

const SHALE = hex("#7c8088");
const SHALE_DARK = hex("#565a64");
const SHALE_LIGHT = hex("#a4a8b0");

function mound(image: PixelImage, height: number): Painter {
  const p = new Painter(image);
  p.ellipse([16, BASE - height / 2], 11, height / 2 + 1, PALETTE.clayDark);
  p.ellipse([14, BASE - height / 2 - 1], 6, height / 3, PALETTE.clay);
  speckle(image, 331, 0.1, 0.12);
  return p;
}

function boneBed(image: PixelImage, ready: boolean): void {
  if (!ready) {
    const p = mound(image, 3);
    p.ellipse([16, BASE - 1], 6, 1.5, mix(PALETTE.clayDark, INK, 0.3));
    image.set(21, BASE - 2, PALETTE.bone);
    finish(image, mix(PALETTE.clayDark, INK, 0.5));
    return;
  }
  const p = mound(image, 8);
  for (const x of [10, 14, 18]) {
    p.line([x, BASE - 5], [x + 2, BASE - 12], 2, PALETTE.bone);
    image.set(x + 2, BASE - 12, PALETTE.boneDark);
  }
  p.ellipse([23, BASE - 6], 2.5, 2, PALETTE.bone);
  image.set(23, BASE - 6, PALETTE.boneDark);
  finish(image, mix(PALETTE.clayDark, INK, 0.5));
}

const boneBedReady: Draw = (image) => boneBed(image, true);
const boneBedSpent: Draw = (image) => boneBed(image, false);

function shaleBank(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const layers = ready ? 4 : 2;
  for (let i = 0; i < layers; i += 1) {
    const inset = i * 2;
    const y = BASE - 3 - i * 3;
    p.rect(5 + inset, y, 22 - 2 * inset, 3, i % 2 === 0 ? SHALE : SHALE_LIGHT);
    p.line([5 + inset, y + 2], [26 - inset, y + 2], 1, SHALE_DARK);
  }
  finish(image, SHALE_DARK);
  if (ready) {
    p.line([11, BASE - 11], [18, BASE - 11], 1, PALETTE.bone);
    for (const x of [12, 14, 16]) image.set(x, BASE - 12, PALETTE.boneDark);
    for (const x of [12, 14, 16]) image.set(x, BASE - 10, PALETTE.boneDark);
    image.set(19, BASE - 12, PALETTE.bone);
    image.set(19, BASE - 10, PALETTE.bone);
  } else {
    image.set(24, BASE, SHALE_LIGHT);
    image.set(27, BASE - 1, SHALE);
  }
}

const shaleBankReady: Draw = (image) => shaleBank(image, true);
const shaleBankSpent: Draw = (image) => shaleBank(image, false);

/** Falls of grey ash laid one on another, each with a pale crust; the oldest hold bones. */
function ashBed(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const layers = ready ? 5 : 3;
  for (let i = 0; i < layers; i += 1) {
    const inset = i * 2;
    const y = BASE - 3 - i * 3;
    p.rect(4 + inset, y, 24 - 2 * inset, 3, i % 2 === 0 ? PALETTE.ash : PALETTE.ashLight);
    p.line([4 + inset, y], [27 - inset, y], 1, mix(PALETTE.ashLight, WHITE, 0.35));
  }
  finish(image, PALETTE.ashDark);
  if (ready) {
    p.line([9, BASE - 2], [15, BASE - 4], 1, PALETTE.bone);
    image.set(9, BASE - 3, PALETTE.boneDark);
    image.set(15, BASE - 5, PALETTE.boneDark);
    p.ellipse([21, BASE - 2], 2, 1.5, PALETTE.bone);
    image.set(21, BASE - 2, PALETTE.boneDark);
  } else {
    image.set(23, BASE, PALETTE.ashLight);
    image.set(26, BASE - 1, PALETTE.ash);
  }
}

const ashBedReady: Draw = (image) => ashBed(image, true);
const ashBedSpent: Draw = (image) => ashBed(image, false);

/** A block fallen from the sea cliff, with a swimmer's backbone in it: a row of round discs. */
function swimmerBones(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const height = ready ? 12 : 6;
  p.rect(5, BASE - height, 22, height, PALETTE.limestone);
  p.line([5, BASE - height], [26, BASE - height], 1, PALETTE.limestoneLight);
  p.line([5, BASE - 1], [26, BASE - 1], 1, PALETTE.limestoneDark);
  speckle(image, 347, 0.08, 0.1);
  finish(image, PALETTE.limestoneDark);
  if (!ready) {
    p.ellipse([16, BASE - 3], 2, 1.5, PALETTE.bone);
    image.set(16, BASE - 3, PALETTE.boneDark);
    return;
  }
  for (const x of [9, 14, 19, 24]) {
    p.ellipse([x, BASE - 6], 2, 2.5, PALETTE.bone);
    image.set(x, BASE - 6, PALETTE.boneDark);
    image.set(x, BASE - 8, PALETTE.boneDark);
  }
}

const swimmerBonesReady: Draw = (image) => swimmerBones(image, true);
const swimmerBonesSpent: Draw = (image) => swimmerBones(image, false);

const DARK_REEF = hex("#4e545e");
const DARK_REEF_LIGHT = hex("#727a84");
const DARK_REEF_DARK = hex("#30343c");

/** A block of the dark stone under Saltreef's spiral band, with a straight shell lying in its face. */
function darkReefStone(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const height = ready ? 11 : 6;
  p.rect(6, BASE - height, 20, height, DARK_REEF);
  p.line([6, BASE - height], [25, BASE - height], 1, DARK_REEF_LIGHT);
  p.line([6, BASE - 1], [25, BASE - 1], 1, DARK_REEF_DARK);
  speckle(image, 523, 0.08, 0.12);
  finish(image, DARK_REEF_DARK);
  if (!ready) {
    image.set(12, BASE - 3, PALETTE.shell);
    image.set(13, BASE - 3, PALETTE.shell);
    image.set(14, BASE - 3, PALETTE.limestoneDark);
    return;
  }
  // A cone narrowing to its tip, walled into rooms, open at the wide end where the animal lived.
  for (let x = 9; x <= 23; x += 1) {
    const mid = BASE - 5 - Math.round((x - 9) * 0.2);
    const half = Math.floor((x - 9) / 6);
    const room = x < 22 && (x - 9) % 3 === 2;
    for (let y = mid - half; y <= mid + half + 1; y += 1) {
      image.set(x, y, room ? PALETTE.limestoneDark : PALETTE.limestoneLight);
    }
    image.set(x, mid + half + 1, room ? PALETTE.limestoneDark : PALETTE.limestone);
  }
  image.set(23, BASE - 9, PALETTE.shell);
  image.set(23, BASE - 6, PALETTE.shell);
}

const darkReefStoneReady: Draw = (image) => darkReefStone(image, true);
const darkReefStoneSpent: Draw = (image) => darkReefStone(image, false);

const PAGE_STONE = hex("#9a968a");
const PAGE_STONE_LIGHT = hex("#c4bfae");
const PAGE_STONE_DARK = hex("#66625a");

/** A ledge of fine grey stone split into thin pages, the top one bare with a small creature on it. */
function pageStone(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const height = ready ? 12 : 6;
  const top = BASE - height;
  p.rect(5, top, 22, height, PAGE_STONE);
  finish(image, PAGE_STONE_DARK);
  for (let y = top + 2; y < BASE - 1; y += 2) {
    p.line([6, y], [25, y], 1, PAGE_STONE_DARK);
    p.line([6, y + 1], [25, y + 1], 1, PAGE_STONE_LIGHT);
  }
  p.line([6, top + 1], [25, top + 1], 1, PAGE_STONE_LIGHT);
  if (!ready) {
    image.set(21, top + 1, PAGE_STONE_DARK);
    image.set(22, top + 1, PAGE_STONE_DARK);
    return;
  }
  // A lifted page, propped on the ledge, with a dark body and a row of spines pressed into it.
  p.rect(9, top - 3, 14, 3, PAGE_STONE_LIGHT);
  p.line([9, top - 1], [22, top - 1], 1, PAGE_STONE_DARK);
  p.line([11, top - 2], [19, top - 2], 1, PAGE_STONE_DARK);
  for (const x of [12, 14, 16, 18]) image.set(x, top - 3, PAGE_STONE_DARK);
  image.set(20, top - 2, PAGE_STONE_DARK);
}

const pageStoneReady: Draw = (image) => pageStone(image, true);
const pageStoneSpent: Draw = (image) => pageStone(image, false);

const MAGNOLIA = hex("#f4ece0");
const MAGNOLIA_BLUSH = hex("#e8a8b8");
const MAGNOLIA_LEAF = hex("#3e6a3a");
const MAGNOLIA_LEAF_LIGHT = hex("#5e8e4a");

/** A low magnolia bush; in flower, its white cups open among the leaves. */
function magnolia(image: PixelImage, inFlower: boolean): void {
  const p = new Painter(image);
  p.line([16, BASE - 1], [16, BASE - 8], 2, PALETTE.trunkDark);
  p.line([16, BASE - 6], [11, BASE - 10], 1, PALETTE.trunkDark);
  p.line([16, BASE - 7], [21, BASE - 11], 1, PALETTE.trunkDark);
  for (const [x, y, rx, ry] of [
    [11, BASE - 12, 5, 4],
    [21, BASE - 13, 5, 4],
    [16, BASE - 16, 6, 4],
  ] as const) {
    p.ellipse([x, y], rx, ry, MAGNOLIA_LEAF);
    p.ellipse([x - 1, y - 1], rx - 2, ry - 2, MAGNOLIA_LEAF_LIGHT);
  }
  finish(image, mix(MAGNOLIA_LEAF, INK, 0.5));
  if (!inFlower) return;
  for (const [x, y] of [
    [10, BASE - 14],
    [17, BASE - 19],
    [22, BASE - 14],
  ] as const) {
    p.ellipse([x, y], 2, 2, MAGNOLIA);
    image.set(x - 1, y - 2, MAGNOLIA);
    image.set(x + 1, y - 2, MAGNOLIA);
    image.set(x, y + 1, MAGNOLIA_BLUSH);
    image.set(x, y - 1, WHITE);
  }
}

const magnoliaReady: Draw = (image) => magnolia(image, true);
const magnoliaSpent: Draw = (image) => magnolia(image, false);

const LILY_PAD = hex("#4a8a4a");
const LILY_PAD_LIGHT = hex("#72ac5e");

/** Round pads, each with its notch, on a little pool at the water's edge. */
function waterLily(image: PixelImage, inFlower: boolean): void {
  const p = new Painter(image);
  p.ellipse([16, BASE - 3], 12, 4, PALETTE.water);
  p.ellipse([14, BASE - 4], 7, 2, PALETTE.waterLight);
  const pads: readonly (readonly [number, number, number])[] = inFlower
    ? [
        [10, BASE - 3, 4],
        [20, BASE - 2, 4],
        [17, BASE - 6, 3],
      ]
    : [[19, BASE - 3, 3]];
  for (const [x, y, r] of pads) {
    p.ellipse([x, y], r, r * 0.55, LILY_PAD);
    p.ellipse([x - 1, y - 1], r - 1.5, r * 0.3, LILY_PAD_LIGHT);
    p.line([x, y], [x + r, y - 1], 1, PALETTE.water);
  }
  if (!inFlower) return;
  p.ellipse([13, BASE - 7], 2.5, 1.5, MAGNOLIA);
  for (const [dx, dy] of [
    [-2, -2],
    [0, -3],
    [2, -2],
  ] as const) {
    image.set(13 + dx, BASE - 7 + dy, MAGNOLIA);
  }
  image.set(13, BASE - 8, AMBER_LIGHT);
  image.set(12, BASE - 9, MAGNOLIA_BLUSH);
  image.set(14, BASE - 9, MAGNOLIA_BLUSH);
}

const waterLilyReady: Draw = (image) => waterLily(image, true);
const waterLilySpent: Draw = (image) => waterLily(image, false);

const NEW_GRASS = hex("#9ab24a");
const NEW_GRASS_LIGHT = hex("#c8d470");
const NEW_GRASS_SEED = hex("#d8b860");

/** Thin blades that grow back from the root, with seed heads nodding at the top. */
function newGrass(image: PixelImage, grown: boolean): void {
  const p = new Painter(image);
  const blades: readonly (readonly [number, number])[] = [
    [-9, -2],
    [-6, -4],
    [-3, -1],
    [0, -3],
    [3, 0],
    [6, -2],
    [9, -1],
  ];
  const height = grown ? 15 : 4;
  for (const [dx, lean] of blades) {
    const tip: [number, number] = [16 + dx + lean, BASE - height + Math.abs(dx) * 0.4];
    p.line([16 + dx * 0.4, BASE - 1], tip, 1, dx % 2 === 0 ? NEW_GRASS : NEW_GRASS_LIGHT);
    if (grown && dx % 3 === 0) {
      image.set(tip[0], tip[1], NEW_GRASS_SEED);
      image.set(tip[0] + 1, tip[1] + 1, NEW_GRASS_SEED);
    }
  }
  finish(image, mix(NEW_GRASS, INK, 0.55));
}

const newGrassReady: Draw = (image) => newGrass(image, true);
const newGrassSpent: Draw = (image) => newGrass(image, false);

const RAINBOW: readonly Rgba[] = [hex("#d8504a"), hex("#e8b040"), hex("#58b860"), hex("#4a88d8")];

/** A block of dark shale with a great coiled shell in its face, shining every colour as it turns. */
function ammoliteShale(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  p.rect(5, BASE - 14, 22, 14, SHALE_DARK);
  for (let y = BASE - 11; y < BASE; y += 3) p.line([5, y], [26, y], 1, mix(SHALE_DARK, INK, 0.35));
  finish(image, mix(SHALE_DARK, INK, 0.5));
  const [cx, cy] = [16, BASE - 7];
  if (!ready) {
    p.ellipse([cx, cy], 5, 5, mix(SHALE_DARK, INK, 0.25));
    p.ellipse([cx, cy], 2.5, 2.5, SHALE_DARK);
    return;
  }
  for (let y = -6; y <= 6; y += 1) {
    for (let x = -6; x <= 6; x += 1) {
      const distance = Math.hypot(x, y);
      if (distance > 5.6) continue;
      const turn = (Math.atan2(y, x) / (2 * Math.PI) + 1 + distance / 6) % 1;
      const band = RAINBOW[Math.floor(turn * RAINBOW.length) % RAINBOW.length] ?? WHITE;
      const whorl = distance > 2.2 && distance < 3.2;
      image.set(cx + x, cy + y, whorl ? mix(band, INK, 0.45) : band);
    }
  }
  image.set(cx, cy, mix(SHALE, INK, 0.3));
  image.set(cx - 3, cy - 4, WHITE);
  image.set(cx - 2, cy - 4, WHITE);
}

const ammoliteReady: Draw = (image) => ammoliteShale(image, true);
const ammoliteSpent: Draw = (image) => ammoliteShale(image, false);

/** The stump of an old pine on splayed roots, with a fat drop of amber that has a feather inside. */
function weepingPine(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  p.polygon(
    [
      [7, BASE],
      [11, BASE - 3],
      [12, BASE - 15],
      [20, BASE - 15],
      [21, BASE - 3],
      [25, BASE],
    ],
    PALETTE.logDark,
  );
  p.rect(14, BASE - 15, 4, 13, PALETTE.log);
  p.line([12, BASE - 11], [15, BASE - 9], 1, mix(PALETTE.logDark, INK, 0.3));
  p.line([17, BASE - 6], [20, BASE - 8], 1, mix(PALETTE.logDark, INK, 0.3));
  finish(image);
  p.ellipse([16, BASE - 15], 4, 1.5, PALETTE.logLight);
  image.set(16, BASE - 15, PALETTE.logDark);
  if (!ready) {
    p.line([19, BASE - 12], [19, BASE - 8], 1, mix(AMBER, INK, 0.55));
    return;
  }
  p.line([19, BASE - 13], [19, BASE - 9], 2, AMBER);
  p.ellipse([19, BASE - 6], 3, 3.5, AMBER);
  p.line([18, BASE - 7], [20, BASE - 5], 1, mix(AMBER, INK, 0.55));
  image.set(18, BASE - 6, mix(AMBER, INK, 0.4));
  image.set(18, BASE - 8, AMBER_LIGHT);
  image.set(18, BASE - 9, WHITE);
}

const weepingPineReady: Draw = (image) => weepingPine(image, true);
const weepingPineSpent: Draw = (image) => weepingPine(image, false);

const EGG_STONE = hex("#c8b49a");
const EGG_STONE_DARK = hex("#8a7864");

/** A mound of red sandstone with a ring of long stone eggs breaking out of its top. */
function stoneClutch(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  p.ellipse([16, BASE - 4], 12, 5, PALETTE.redEarthDark);
  p.ellipse([14, BASE - 5], 8, 3, PALETTE.redEarth);
  speckle(image, 347, 0.1, 0.12);
  const eggs: readonly (readonly [number, number])[] = [
    [9, BASE - 7],
    [13, BASE - 9],
    [18, BASE - 9],
    [22, BASE - 7],
    [16, BASE - 5],
  ];
  if (!ready) {
    for (const [x, y] of eggs.slice(0, 3)) p.ellipse([x, y + 2], 1.5, 1, PALETTE.redEarthDark);
    finish(image, mix(PALETTE.redEarthDark, INK, 0.5));
    return;
  }
  for (const [x, y] of eggs) {
    p.ellipse([x, y], 2, 3, EGG_STONE);
    image.set(x + 1, y + 1, EGG_STONE_DARK);
    image.set(x - 1, y - 2, PALETTE.bone);
  }
  finish(image, mix(PALETTE.redEarthDark, INK, 0.5));
}

const stoneClutchReady: Draw = (image) => stoneClutch(image, true);
const stoneClutchSpent: Draw = (image) => stoneClutch(image, false);

/** A bank of river mud packed with bones, a horned grazer's frill fanned out on top. */
function drownedHerd(image: PixelImage, ready: boolean): void {
  const p = new Painter(image);
  const height = ready ? 9 : 4;
  p.rect(4, BASE - height, 24, height, PALETTE.mudDark);
  p.line([4, BASE - height], [27, BASE - height], 1, PALETTE.mud);
  finish(image, mix(PALETTE.mudDark, INK, 0.5));
  if (!ready) {
    p.line([10, BASE - 2], [15, BASE - 3], 1, PALETTE.bone);
    return;
  }
  for (const [x, y] of [
    [7, BASE - 4],
    [21, BASE - 3],
  ] as const) {
    p.line([x, y], [x + 4, y - 1], 2, PALETTE.bone);
    image.set(x + 4, y - 1, PALETTE.boneDark);
  }
  const hinge: [number, number] = [15, BASE - 8];
  p.polygon([hinge, [9, BASE - 14], [15, BASE - 17], [21, BASE - 14]], PALETTE.bone);
  for (const tip of [
    [8, BASE - 16],
    [12, BASE - 18],
    [18, BASE - 18],
    [22, BASE - 16],
  ] as const) {
    p.line([tip[0] + (hinge[0] - tip[0]) * 0.2, tip[1] + 2], tip, 1, PALETTE.bone);
  }
  p.ellipse([12, BASE - 13], 1, 1, PALETTE.boneDark);
  p.ellipse([18, BASE - 13], 1, 1, PALETTE.boneDark);
  image.set(15, BASE - 10, PALETTE.boneDark);
}

const drownedHerdReady: Draw = (image) => drownedHerd(image, true);
const drownedHerdSpent: Draw = (image) => drownedHerd(image, false);

const SPOTS: Readonly<Record<GatherNodeId, readonly [ready: Draw, spent: Draw]>> = {
  "fern-patch": [fernReady, fernSpent],
  "cycad-cone": [cycadReady, cycadSpent],
  "horsetail-bed": [horsetailReady, horsetailSpent],
  "cone-flower": [coneFlowerReady, coneFlowerSpent],
  "emberroot-tuft": [emberrootReady, emberrootSpent],
  "forkfern-bush": [forkfernReady, forkfernSpent],
  "magnolia-tree": [magnoliaReady, magnoliaSpent],
  "water-lily": [waterLilyReady, waterLilySpent],
  "new-grass-tuft": [newGrassReady, newGrassSpent],
  "flint-nodule": [flintReady, flintSpent],
  "amber-seam": [amberReady, amberSpent],
  "obsidian-flow": [obsidianReady, obsidianSpent],
  "stonewood-log": [stonewoodReady, stonewoodSpent],
  "ammolite-shale": [ammoliteReady, ammoliteSpent],
  "weeping-pine": [weepingPineReady, weepingPineSpent],
  "bone-bed": [boneBedReady, boneBedSpent],
  "shale-bank": [shaleBankReady, shaleBankSpent],
  "ash-bed": [ashBedReady, ashBedSpent],
  "dark-reef-stone": [darkReefStoneReady, darkReefStoneSpent],
  "page-stone-ledge": [pageStoneReady, pageStoneSpent],
  "swimmer-bones": [swimmerBonesReady, swimmerBonesSpent],
  "stone-clutch": [stoneClutchReady, stoneClutchSpent],
  "drowned-herd": [drownedHerdReady, drownedHerdSpent],
};

const isNodeId = (id: string): id is GatherNodeId => Object.hasOwn(SPOTS, id);

const GLINT = ["...X...", "...X...", "..XWX..", "XXWWWXX", "..XWX..", "...X...", "...X..."];

/** A small four-pointed star, so ready spots catch the eye among the plants around them. */
function glint(): PixelImage {
  const image = new PixelImage(S, S);
  image.pattern(S - 9, 2, GLINT, { ".": null, X: AMBER_LIGHT, W: WHITE });
  return image;
}

/** One column pair per kind of spot, in the order the game looks frames up, then the glint. */
export function drawGatherSpots(): PixelImage {
  const { nodes, glintFrame } = GATHER_SPOT_SHEET;
  const sheet = new PixelImage(S * (glintFrame + 1), S);
  sheet.blit(glint(), glintFrame * S, 0);
  nodes.forEach((id, index) => {
    if (!isNodeId(id)) throw new Error(`No drawing for gathering spot "${id}"`);
    const [ready, spent] = SPOTS[id];
    sheet.blit(spot(ready), index * 2 * S, 0);
    sheet.blit(spot(spent, 8), (index * 2 + 1) * S, 0);
  });
  return sheet;
}
