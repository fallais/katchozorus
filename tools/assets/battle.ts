import type { Theme } from "../../src/content/themes";
import { BATTLE_LAYOUT } from "../../src/presentation/game/battle/battleLayout";
import { MAX_VIEW_SCALE, SCREEN_HEIGHT, SCREEN_WIDTH } from "../../src/presentation/game/display";
import { noise, outline, Painter, shadeVolume, type Point } from "./painter";
import { INK, PALETTE, WHITE } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";

const HORIZON = 120;
const GROUND_TOP = HORIZON + 20;

/*
 * Backdrops cover the largest view the game can show, with the battle stage in the middle. They are
 * drawn in stage coordinates, so anything left of 0 or right of SCREEN_WIDTH only shows on wide views.
 */
const VIEW_WIDTH = SCREEN_WIDTH * MAX_VIEW_SCALE;
const VIEW_HEIGHT = SCREEN_HEIGHT * MAX_VIEW_SCALE;
const STAGE_ORIGIN: Point = [(VIEW_WIDTH - SCREEN_WIDTH) / 2, (VIEW_HEIGHT - SCREEN_HEIGHT) / 2];
const LEFT = -STAGE_ORIGIN[0];
const RIGHT = SCREEN_WIDTH + STAGE_ORIGIN[0];
const TOP = -STAGE_ORIGIN[1];
const BOTTOM = SCREEN_HEIGHT + STAGE_ORIGIN[1];

function stagePainter(image: PixelImage): Painter {
  return new Painter(image, { scale: 1, anchor: [0, 0], origin: STAGE_ORIGIN });
}

/** Calls `draw` for every `x = start + k × step` that falls within the view. */
function across(start: number, step: number, draw: (x: number) => void): void {
  for (let x = start - Math.ceil((start - LEFT) / step) * step; x < RIGHT; x += step) draw(x);
}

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
  for (let y = TOP; y < HORIZON; y += 1) {
    const band = Math.floor((Math.max(0, y) / HORIZON) * 6) / 6;
    image.fillRect(0, y + STAGE_ORIGIN[1], VIEW_WIDTH, 1, mix(top, bottom, band));
  }
}

function ground(image: PixelImage, from: number, colors: Ground, seed: number): void {
  for (let y = from; y < BOTTOM; y += 1) {
    for (let x = LEFT; x < RIGHT; x += 1) {
      const n = noise(x, y, seed);
      image.set(
        x + STAGE_ORIGIN[0],
        y + STAGE_ORIGIN[1],
        n < 0.05 ? colors.dark : n > 0.97 ? colors.light : colors.base,
      );
    }
  }
}

/** The two patches of ground the creatures stand on. */
function pads(image: PixelImage, colors: Pad, under: Rgba): void {
  const p = stagePainter(image);
  for (const pad of [BATTLE_LAYOUT.wild.pad, BATTLE_LAYOUT.player.pad]) {
    p.ellipse([pad.x, pad.y + 3], pad.rx, pad.ry, mix(under, INK, 0.25));
    p.ellipse([pad.x, pad.y], pad.rx, pad.ry, colors.base);
    p.ellipse([pad.x - 6, pad.y - 3], pad.rx - 16, pad.ry - 6, colors.light);
  }
}

/** A row of overlapping round crowns along the horizon. */
function canopy(image: PixelImage, baseY: number, size: number, color: Rgba, seed: number): void {
  const p = stagePainter(image);
  across(-size, size * 0.9, (x) => {
    const r = size * (0.7 + noise(x, baseY, seed) * 0.5);
    p.ellipse([x, baseY - r * 0.4], r, r * 0.8, color);
  });
  p.rect(LEFT, baseY, RIGHT - LEFT, GROUND_TOP - baseY, color);
}

function frondSilhouette(
  image: PixelImage,
  base: readonly [number, number],
  height: number,
  color: Rgba,
): void {
  const p = stagePainter(image);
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
  frondSilhouette(image, [-190, 250], 170, hex("#2c5a34"));
  frondSilhouette(image, [830, 240], 150, hex("#2c5a34"));
  pads(image, { base: PALETTE.path, light: PALETTE.pathLight }, PALETTE.grassDark);
}

function marsh(image: PixelImage): void {
  sky(image, hex("#b4c8bc"), hex("#e6ece0"));
  canopy(image, HORIZON - 4, 22, hex("#8aa290"), 7);
  const p = stagePainter(image);
  p.rect(LEFT, HORIZON + 4, RIGHT - LEFT, 22, hex("#6d8f8c"));
  for (let y = HORIZON + 8; y < HORIZON + 24; y += 5) {
    across((y * 7) % 40, 48, (x) => p.rect(x, y, 18, 1, hex("#a6c4be")));
  }
  ground(
    image,
    GROUND_TOP - 6,
    { base: hex("#6f8a46"), dark: PALETTE.mudDark, light: PALETTE.reedLight },
    101,
  );
  across(0, 5, (x) => {
    const h = 10 + noise(x, 0, 11) * 16;
    p.rect(x, GROUND_TOP - 6 - h, 2, h, PALETTE.reedDark);
    if (noise(x, 1, 13) < 0.25) p.rect(x, GROUND_TOP - 6 - h, 2, 4, PALETTE.cattail);
  });
  pads(image, { base: PALETTE.mud, light: PALETTE.mudLight }, PALETTE.mudDark);
}

function shore(image: PixelImage): void {
  sky(image, hex("#7ec0f0"), hex("#dff0fa"));
  const p = stagePainter(image);
  p.rect(LEFT, HORIZON - 14, RIGHT - LEFT, 34, PALETTE.water);
  for (let y = HORIZON - 10; y < HORIZON + 18; y += 6) {
    across((y * 11) % 50, 60, (x) => p.rect(x, y, 22, 1, PALETTE.waterLight));
  }
  p.ellipse([520, HORIZON - 14], 40, 8, hex("#6a9a6a"));
  p.ellipse([-150, HORIZON - 14], 26, 6, hex("#7aa67a"));
  p.rect(LEFT, HORIZON + 20, RIGHT - LEFT, 6, PALETTE.shallows);
  ground(
    image,
    GROUND_TOP - 14,
    { base: PALETTE.sand, dark: PALETTE.sandDark, light: PALETTE.sandLight },
    103,
  );
  frondSilhouette(image, [600, 230], 150, hex("#3a6a34"));
  frondSilhouette(image, [-120, 260], 180, hex("#3a6a34"));
  pads(image, { base: PALETTE.sandDark, light: PALETTE.sandLight }, PALETTE.sandDark);
}

function badlands(image: PixelImage): void {
  sky(image, hex("#f0a868"), hex("#fbe2b4"));
  const p = stagePainter(image);
  p.rect(LEFT, HORIZON - 4, RIGHT - LEFT, GROUND_TOP - HORIZON + 4, hex("#d89870"));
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
    [-300, -110, 80, mesaFar],
    [720, 900, 66, mesaFar],
    [-20, 150, 70, mesaFar],
    [200, 320, 84, mesaFar],
    [540, 680, 76, mesaFar],
    [60, 230, 98, mesaNear],
    [470, 600, 102, mesaNear],
    [-200, -40, 104, mesaNear],
    [780, 940, 96, mesaNear],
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

/** A long-neck seen side-on, far away: a hump of a body on four legs, neck and tail drawn out. */
function longNeck(image: PixelImage, at: Point, size: number, color: Rgba): void {
  const p = stagePainter(image);
  const [x, y] = at;
  p.ellipse([x, y - size * 0.5], size * 0.55, size * 0.3, color);
  for (const dx of [-0.35, -0.15, 0.2, 0.38]) {
    p.rect(x + dx * size, y - size * 0.4, size * 0.09, size * 0.4, color);
  }
  p.line([x - size * 0.4, y - size * 0.6], [x - size * 0.8, y - size * 1.4], size * 0.11, color);
  p.ellipse([x - size * 0.86, y - size * 1.42], size * 0.1, size * 0.06, color);
  p.line([x + size * 0.5, y - size * 0.55], [x + size * 1.2, y - size * 0.35], size * 0.08, color);
}

function plains(image: PixelImage): void {
  sky(image, hex("#8cc8e8"), hex("#f2ecc8"));
  const p = stagePainter(image);
  p.rect(LEFT, HORIZON - 8, RIGHT - LEFT, GROUND_TOP - HORIZON + 8, hex("#c8b870"));
  across(10, 70, (x) => {
    const h = 6 + noise(x, 3, 17) * 10;
    p.ellipse([x, HORIZON - 8], 30 + h, h, hex("#b4a862"));
  });
  for (const [x, size] of [
    [300, 40],
    [372, 30],
    [420, 24],
    [-150, 34],
    [760, 28],
  ] as const) {
    longNeck(image, [x, HORIZON + 8], size, hex("#8a8a6c"));
  }
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.brackenFloor, dark: PALETTE.brackenDark, light: PALETTE.brackenLight },
    109,
  );
  across(0, 7, (x) => {
    const h = 6 + noise(x, 5, 19) * 8;
    p.line([x, GROUND_TOP + 2], [x - 2, GROUND_TOP + 2 - h], 2, PALETTE.bracken);
  });
  frondSilhouette(image, [30, 210], 70, hex("#5a6a2e"));
  frondSilhouette(image, [600, 200], 60, hex("#5a6a2e"));
  frondSilhouette(image, [-200, 250], 90, hex("#5a6a2e"));
  frondSilhouette(image, [850, 240], 80, hex("#5a6a2e"));
  pads(image, { base: PALETTE.path, light: PALETTE.pathLight }, PALETTE.brackenDark);
}

function pineSilhouette(image: PixelImage, base: Point, height: number, color: Rgba): void {
  const p = stagePainter(image);
  const [x, y] = base;
  for (let i = 0; i < 6; i += 1) {
    const tierY = y - height + (i * height) / 7;
    const half = height * (0.08 + i * 0.045);
    p.polygon(
      [
        [x - half, tierY + height * 0.16],
        [x, tierY],
        [x + half, tierY + height * 0.16],
      ],
      color,
    );
  }
  p.rect(x - height * 0.025, y - height * 0.15, height * 0.05, height * 0.15, color);
}

function highland(image: PixelImage): void {
  sky(image, hex("#a8c4dc"), hex("#e8eef0"));
  const p = stagePainter(image);
  for (const [points, color] of [
    [
      [
        [-320, HORIZON],
        [-180, 30],
        [-60, 70],
        [60, 20],
        [200, 80],
        [300, 40],
        [430, 90],
        [560, 24],
        [720, 70],
        [960, 30],
        [960, HORIZON],
      ],
      hex("#8a9cb4"),
    ],
    [
      [
        [-320, HORIZON],
        [-240, 76],
        [-100, 96],
        [20, 64],
        [160, 100],
        [280, 72],
        [420, 104],
        [540, 66],
        [700, 98],
        [960, 70],
        [960, HORIZON],
      ],
      hex("#6e8296"),
    ],
  ] as const) {
    p.polygon(points, color);
  }
  for (const [x, y] of [
    [60, 20],
    [560, 24],
  ] as const) {
    p.polygon(
      [
        [x - 16, y + 12],
        [x, y],
        [x + 18, y + 12],
      ],
      hex("#eef2f4"),
    );
  }
  p.rect(LEFT, HORIZON, RIGHT - LEFT, GROUND_TOP - HORIZON, hex("#4e6a5a"));
  across(0, 22, (x) =>
    pineSilhouette(image, [x, HORIZON + 14], 40 + noise(x, 7, 23) * 24, hex("#3a5446")),
  );
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.needles, dark: PALETTE.needlesDark, light: PALETTE.needlesLight },
    113,
  );
  pineSilhouette(image, [20, 230], 190, hex("#24402e"));
  pineSilhouette(image, [626, 220], 170, hex("#24402e"));
  pineSilhouette(image, [-180, 270], 230, hex("#24402e"));
  pineSilhouette(image, [820, 260], 210, hex("#24402e"));
  pads(image, { base: PALETTE.granite, light: PALETTE.graniteLight }, PALETTE.needlesDark);
}

/** A sail-backed creature seen far off: a low, sprawling body under a tall fan of spines. */
function sailBack(image: PixelImage, at: Point, size: number, color: Rgba): void {
  const p = stagePainter(image);
  const [x, y] = at;
  p.ellipse([x, y - size * 0.42], size * 0.42, size * 0.42, color);
  const spine = mix(color, INK, 0.25);
  for (const dx of [-0.24, -0.08, 0.08, 0.24]) {
    const rim = Math.sqrt(0.42 ** 2 - dx ** 2);
    p.line(
      [x + dx * size, y - size * 0.2],
      [x + dx * size, y - size * (0.42 + rim * 0.9)],
      1,
      spine,
    );
  }
  p.ellipse([x, y - size * 0.16], size * 0.6, size * 0.14, color);
  for (const dx of [-0.42, -0.2, 0.18, 0.4]) {
    p.rect(x + dx * size, y - size * 0.1, size * 0.07, size * 0.1, color);
  }
  p.ellipse([x - size * 0.72, y - size * 0.2], size * 0.16, size * 0.1, color);
  p.line(
    [x + size * 0.55, y - size * 0.16],
    [x + size * 1.05, y - size * 0.06],
    size * 0.07,
    color,
  );
}

function desert(image: PixelImage): void {
  sky(image, hex("#94c0dc"), hex("#f4e2b8"));
  const p = stagePainter(image);
  const butte = hex("#d29a62");
  for (const [left, right, top] of [
    [470, 640, 54],
    [-330, -180, 70],
    [760, 860, 78],
  ] as const) {
    p.polygon(
      [
        [left, HORIZON],
        [left + 18, top],
        [right - 18, top],
        [right, HORIZON],
      ],
      butte,
    );
    for (let y = top + 7; y < HORIZON; y += 10) {
      p.rect(left + 12, y, right - left - 24, 2, mix(butte, INK, 0.12));
    }
  }
  p.rect(LEFT, HORIZON - 2, RIGHT - LEFT, GROUND_TOP - HORIZON + 2, hex("#e4c084"));
  across(0, 130, (x) => {
    const h = 12 + noise(x, 11, 29) * 16;
    p.ellipse([x, HORIZON], 96, h, hex("#e4c084"));
  });
  for (const [x, size] of [
    [120, 40],
    [196, 30],
    [-90, 34],
    [730, 30],
  ] as const) {
    sailBack(image, [x, HORIZON + 6], size, hex("#a98058"));
  }
  across(60, 170, (x) => {
    const h = 16 + noise(x, 13, 31) * 14;
    p.ellipse([x, GROUND_TOP + 8], 120, h, hex("#d4a862"));
  });
  for (let y = HORIZON + 6; y < GROUND_TOP; y += 7) {
    across((y * 13) % 70, 90, (x) => p.rect(x, y, 30, 1, hex("#f0d8a6")));
  }
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.dune, dark: PALETTE.duneDark, light: PALETTE.duneLight },
    127,
  );
  pads(image, { base: PALETTE.duneLight, light: PALETTE.sandstonePale }, PALETTE.duneDark);
}

/** A mammoth seen far off: a high domed head, a back that slopes away, tusks sweeping forward. */
function mammoth(image: PixelImage, at: Point, size: number, color: Rgba): void {
  const p = stagePainter(image);
  const [x, y] = at;
  p.ellipse([x + size * 0.1, y - size * 0.55], size * 0.55, size * 0.36, color);
  p.ellipse([x - size * 0.2, y - size * 0.75], size * 0.26, size * 0.24, color);
  p.ellipse([x - size * 0.5, y - size * 0.8], size * 0.2, size * 0.26, color);
  for (const dx of [-0.35, -0.1, 0.25, 0.48]) {
    p.rect(x + dx * size, y - size * 0.4, size * 0.13, size * 0.4, color);
  }
  p.line([x - size * 0.64, y - size * 0.7], [x - size * 0.7, y - size * 0.15], size * 0.09, color);
  const tusk = hex("#d8d2c4");
  p.line([x - size * 0.6, y - size * 0.55], [x - size * 0.86, y - size * 0.3], 2, tusk);
  p.line([x - size * 0.86, y - size * 0.3], [x - size * 1.02, y - size * 0.5], 2, tusk);
}

function tundra(image: PixelImage): void {
  sky(image, hex("#8fa8c8"), hex("#f2dcc8"));
  const p = stagePainter(image);
  // The front of the ice sheet, all along the horizon.
  across(-40, 90, (x) => {
    const top = 74 + noise(x, 3, 37) * 22;
    p.polygon(
      [
        [x - 4, HORIZON],
        [x + 6, top],
        [x + 80, top + 6],
        [x + 94, HORIZON],
      ],
      PALETTE.ice,
    );
    p.rect(x + 8, top + 2, 72, 3, PALETTE.iceLight);
    p.rect(x + 10, top + 18, 74, 2, PALETTE.iceDark);
  });
  p.rect(LEFT, HORIZON - 6, RIGHT - LEFT, GROUND_TOP - HORIZON + 6, hex("#cfd8e2"));
  for (const [x, size] of [
    [290, 34],
    [340, 26],
    [376, 20],
    [-140, 30],
    [770, 28],
  ] as const) {
    mammoth(image, [x, HORIZON + 8], size, hex("#6c6470"));
  }
  ground(
    image,
    GROUND_TOP,
    { base: PALETTE.snow, dark: PALETTE.snowDark, light: PALETTE.snowLight },
    131,
  );
  across(0, 9, (x) => {
    const h = 5 + noise(x, 5, 41) * 8;
    p.line([x, GROUND_TOP + 2], [x - 2, GROUND_TOP + 2 - h], 1, PALETTE.straw);
  });
  pineSilhouette(image, [16, 226], 150, hex("#2c4450"));
  pineSilhouette(image, [-190, 268], 200, hex("#2c4450"));
  pineSilhouette(image, [834, 256], 180, hex("#2c4450"));
  pads(image, { base: PALETTE.snowDark, light: PALETTE.snowLight }, PALETTE.iceDark);
}

const PAINTERS: Readonly<Record<Theme, (image: PixelImage) => void>> = {
  jungle,
  marsh,
  shore,
  badlands,
  plains,
  highland,
  desert,
  tundra,
};

export function drawBattleBackdrop(theme: Theme): PixelImage {
  const image = new PixelImage(VIEW_WIDTH, VIEW_HEIGHT);
  PAINTERS[theme](image);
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
