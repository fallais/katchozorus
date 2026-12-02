import type { Backdrop } from "../../src/presentation/game/battle/backdrops";
import { BATTLE_LAYOUT } from "../../src/presentation/game/battle/battleLayout";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../../src/presentation/game/display";
import { noise, outline, Painter, shadeVolume } from "./painter";
import { INK, PALETTE, WHITE } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";

const HORIZON = 120;
const GROUND_TOP = HORIZON + 20;

interface Ground {
  readonly base: Rgba;
  readonly dark: Rgba;
  readonly light: Rgba;
}

interface Pad {
  readonly base: Rgba;
  readonly light: Rgba;
}

/** Banded rather than smooth: a few flat steps keep the gradient pixel-art. */
function sky(image: PixelImage, top: Rgba, bottom: Rgba): void {
  for (let y = 0; y < HORIZON; y += 1) {
    const band = Math.floor((y / HORIZON) * 6) / 6;
    image.fillRect(0, y, SCREEN_WIDTH, 1, mix(top, bottom, band));
  }
}

function ground(image: PixelImage, from: number, colors: Ground, seed: number): void {
  for (let y = from; y < SCREEN_HEIGHT; y += 1) {
    for (let x = 0; x < SCREEN_WIDTH; x += 1) {
      const n = noise(x, y, seed);
      image.set(x, y, n < 0.05 ? colors.dark : n > 0.97 ? colors.light : colors.base);
    }
  }
}

/** The two patches of ground the creatures stand on. */
function pads(image: PixelImage, colors: Pad, under: Rgba): void {
  const p = new Painter(image);
  for (const pad of [BATTLE_LAYOUT.wild.pad, BATTLE_LAYOUT.player.pad]) {
    p.ellipse([pad.x, pad.y + 3], pad.rx, pad.ry, mix(under, INK, 0.25));
    p.ellipse([pad.x, pad.y], pad.rx, pad.ry, colors.base);
    p.ellipse([pad.x - 6, pad.y - 3], pad.rx - 16, pad.ry - 6, colors.light);
  }
}

/** A row of overlapping round crowns along the horizon. */
function canopy(image: PixelImage, baseY: number, size: number, color: Rgba, seed: number): void {
  const p = new Painter(image);
  for (let x = -size; x < SCREEN_WIDTH + size; x += size * 0.9) {
    const r = size * (0.7 + noise(x, baseY, seed) * 0.5);
    p.ellipse([x, baseY - r * 0.4], r, r * 0.8, color);
  }
  p.rect(0, baseY, SCREEN_WIDTH, GROUND_TOP - baseY, color);
}

function frondSilhouette(
  image: PixelImage,
  base: readonly [number, number],
  height: number,
  color: Rgba,
): void {
  const p = new Painter(image);
  const [x, y] = base;
  const crown: readonly [number, number] = [x + height * 0.1, y - height];
  p.line(base, crown, Math.max(3, height / 18), color);
  for (const [dx, dy] of [
    [-1, 0.15],
    [-0.8, -0.35],
    [-0.25, -0.6],
    [0.3, -0.55],
    [0.85, -0.3],
    [1, 0.2],
  ] as const) {
    const tip: readonly [number, number] = [
      crown[0] + dx * height * 0.45,
      crown[1] + dy * height * 0.4,
    ];
    p.line(crown, tip, Math.max(3, height / 14), color);
  }
}

function jungle(image: PixelImage): void {
  sky(image, hex("#9fd4c8"), hex("#e2f2d8"));
  canopy(image, HORIZON + 4, 26, hex("#5f9a68"), 3);
  canopy(image, HORIZON + 16, 20, hex("#3f7a4a"), 5);
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.grass, dark: PALETTE.grassDark, light: PALETTE.grassLight },
    97,
  );
  frondSilhouette(image, [24, 200], 120, hex("#2c5a34"));
  frondSilhouette(image, [612, 190], 100, hex("#2c5a34"));
  pads(image, { base: PALETTE.path, light: PALETTE.pathLight }, PALETTE.grassDark);
}

function marsh(image: PixelImage): void {
  sky(image, hex("#b4c8bc"), hex("#e6ece0"));
  canopy(image, HORIZON - 4, 22, hex("#8aa290"), 7);
  const p = new Painter(image);
  p.rect(0, HORIZON + 4, SCREEN_WIDTH, 22, hex("#6d8f8c"));
  for (let y = HORIZON + 8; y < HORIZON + 24; y += 5) {
    for (let x = (y * 7) % 40; x < SCREEN_WIDTH; x += 48) p.rect(x, y, 18, 1, hex("#a6c4be"));
  }
  ground(
    image,
    GROUND_TOP - 6,
    { base: hex("#6f8a46"), dark: PALETTE.mudDark, light: PALETTE.reedLight },
    101,
  );
  for (let x = 0; x < SCREEN_WIDTH; x += 5) {
    const h = 10 + noise(x, 0, 11) * 16;
    p.rect(x, GROUND_TOP - 6 - h, 2, h, PALETTE.reedDark);
    if (noise(x, 1, 13) < 0.25) p.rect(x, GROUND_TOP - 6 - h, 2, 4, PALETTE.cattail);
  }
  pads(image, { base: PALETTE.mud, light: PALETTE.mudLight }, PALETTE.mudDark);
}

function shore(image: PixelImage): void {
  sky(image, hex("#7ec0f0"), hex("#dff0fa"));
  const p = new Painter(image);
  p.rect(0, HORIZON - 14, SCREEN_WIDTH, 34, PALETTE.water);
  for (let y = HORIZON - 10; y < HORIZON + 18; y += 6) {
    for (let x = (y * 11) % 50; x < SCREEN_WIDTH; x += 60) p.rect(x, y, 22, 1, PALETTE.waterLight);
  }
  p.ellipse([520, HORIZON - 14], 40, 8, hex("#6a9a6a"));
  p.rect(0, HORIZON + 20, SCREEN_WIDTH, 6, PALETTE.shallows);
  ground(
    image,
    GROUND_TOP - 14,
    { base: PALETTE.sand, dark: PALETTE.sandDark, light: PALETTE.sandLight },
    103,
  );
  frondSilhouette(image, [600, 230], 150, hex("#3a6a34"));
  pads(image, { base: PALETTE.sandDark, light: PALETTE.sandLight }, PALETTE.sandDark);
}

function badlands(image: PixelImage): void {
  sky(image, hex("#f0a868"), hex("#fbe2b4"));
  const p = new Painter(image);
  p.rect(0, HORIZON - 4, SCREEN_WIDTH, GROUND_TOP - HORIZON + 4, hex("#d89870"));
  p.polygon(
    [
      [380, HORIZON],
      [440, 50],
      [462, 46],
      [520, HORIZON],
    ],
    hex("#a8705a"),
  );
  for (const [x, y, r] of [
    [452, 40, 10],
    [462, 28, 13],
    [476, 14, 15],
  ] as const) {
    p.ellipse([x, y], r, r * 0.7, hex("#d8c0b0"));
  }
  const mesaFar = hex("#c87a52");
  const mesaNear = hex("#a85a3a");
  for (const [left, right, top, color] of [
    [-20, 150, 70, mesaFar],
    [200, 320, 84, mesaFar],
    [540, 680, 76, mesaFar],
    [60, 230, 98, mesaNear],
    [470, 600, 102, mesaNear],
  ] as const) {
    p.polygon(
      [
        [left, GROUND_TOP],
        [left + 14, top],
        [right - 14, top],
        [right, GROUND_TOP],
      ],
      color,
    );
    for (let y = top + 6; y < GROUND_TOP; y += 9) {
      p.rect(left + 10, y, right - left - 20, 2, mix(color, INK, 0.15));
    }
  }
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.redEarth, dark: PALETTE.redEarthDark, light: PALETTE.redEarthLight },
    107,
  );
  pads(image, { base: PALETTE.mesaPale, light: PALETTE.sandLight }, PALETTE.redEarthDark);
}

const PAINTERS: Readonly<Record<Backdrop, (image: PixelImage) => void>> = {
  jungle,
  marsh,
  shore,
  badlands,
};

export function drawBattleBackdrop(backdrop: Backdrop): PixelImage {
  const image = new PixelImage(SCREEN_WIDTH, SCREEN_HEIGHT);
  PAINTERS[backdrop](image);
  return image;
}

export const LURE_SIZE = 16;

/** A rounded chunk of amber with an insect trapped inside. */
export function drawLure(): PixelImage {
  const image = new PixelImage(LURE_SIZE, LURE_SIZE);
  const p = new Painter(image);
  p.ellipse([8, 8.5], 6, 6.5, hex("#e0902a"));
  p.ellipse([7, 7], 4, 4, hex("#f2b44a"));
  p.ellipse([9, 10], 1.5, 1, hex("#5a3a1e"));
  shadeVolume(image, { highlightDepth: 1, shadowDepth: 2 });
  image.set(5, 5, WHITE);
  image.set(6, 4, WHITE);
  outline(image);
  return image;
}
