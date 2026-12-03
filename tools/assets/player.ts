import type { Direction } from "../../src/domain/world/direction";
import { LIGHT_SPRITE, PLAYER_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { outline, Painter, shadeVolume } from "./painter";
import { INK, WHITE } from "./palette";
import { hex, mix, PixelImage } from "./pixelImage";

const W = PLAYER_SHEET.frameWidth;
const H = PLAYER_SHEET.frameHeight;

const C = {
  skin: hex("#f0c8a0"),
  skinShade: hex("#d9a47c"),
  hair: hex("#5a3a1e"),
  hat: hex("#c8a860"),
  hatBand: hex("#7a5a30"),
  hatBrim: hex("#a8884a"),
  jacket: hex("#3aa0a0"),
  jacketDark: hex("#22706f"),
  shirt: hex("#efe3c8"),
  belt: hex("#6b4426"),
  pants: hex("#3a4a8a"),
  pantsDark: hex("#2a3566"),
  boots: hex("#4a2c18"),
  pack: hex("#8a6a3a"),
  packDark: hex("#6b4c26"),
} as const;

/** 0 = standing, 1 and 2 = opposite strides. */
type Phase = 0 | 1 | 2;

function frontLegs(p: Painter, phase: Phase): void {
  const lift = (leg: 1 | 2) => (phase === leg ? 2 : 0);
  p.rect(11, 35, 4, 8 - lift(1), C.pants);
  p.rect(17, 35, 4, 8 - lift(2), C.pants);
  p.rect(10, 42 - lift(1), 5, 4, C.boots);
  p.rect(17, 42 - lift(2), 5, 4, C.boots);
}

function frontArms(p: Painter, phase: Phase, sleeve: typeof C.jacket): void {
  const swing = (side: 1 | 2) => (phase === 0 ? 0 : phase === side ? 1 : -1);
  p.rect(6, 24 + swing(2), 4, 10, sleeve);
  p.rect(22, 24 + swing(1), 4, 10, sleeve);
  p.rect(6, 33 + swing(2), 4, 3, C.skin);
  p.rect(22, 33 + swing(1), 4, 3, C.skin);
}

function hat(p: Painter, centerX: number): void {
  p.ellipse([centerX, 10], 11, 3, C.hatBrim);
  p.ellipse([centerX, 6.5], 7, 5, C.hat);
  p.rect(centerX - 7, 8, 14, 2, C.hatBand);
}

function drawDown(p: Painter, phase: Phase): void {
  frontLegs(p, phase);
  frontArms(p, phase, C.jacket);
  p.polygon(
    [
      [9, 23],
      [23, 23],
      [22, 37],
      [10, 37],
    ],
    C.jacket,
  );
  p.rect(14, 24, 4, 11, C.shirt);
  p.rect(10, 33, 12, 2, C.belt);
  p.ellipse([16, 15], 7.5, 7.5, C.skin);
  p.polygon(
    [
      [8.5, 9],
      [23.5, 9],
      [23.5, 17],
      [21, 13],
      [11, 13],
      [8.5, 17],
    ],
    C.hair,
  );
  hat(p, 16);
  p.rect(12, 15, 2, 3, INK);
  p.rect(18, 15, 2, 3, INK);
  p.rect(12, 15, 1, 1, WHITE);
  p.rect(18, 15, 1, 1, WHITE);
  p.rect(15, 20, 2, 1, C.skinShade);
}

function drawUp(p: Painter, phase: Phase): void {
  frontLegs(p, phase);
  frontArms(p, phase, C.jacket);
  p.polygon(
    [
      [9, 23],
      [23, 23],
      [22, 37],
      [10, 37],
    ],
    C.jacket,
  );
  p.rect(10, 24, 12, 11, C.pack);
  p.rect(10, 24, 12, 4, C.packDark);
  p.rect(15, 27, 2, 2, C.hat);
  p.ellipse([16, 15], 7.5, 7.5, C.hair);
  hat(p, 16);
}

function drawLeft(p: Painter, phase: Phase): void {
  const legs: readonly (readonly [number, number])[] =
    phase === 0
      ? [[14, 14]]
      : phase === 1
        ? [
            [17, 11],
            [11, 17],
          ]
        : [
            [11, 17],
            [17, 11],
          ];
  const [back, front] = [legs[0], legs[1] ?? legs[0]];
  if (back !== undefined) {
    p.line([back[0] + 2, 36], [back[1] + 2, 43], 4, C.pantsDark);
    p.rect(back[1], 42, 6, 4, mix(C.boots, INK, 0.3));
  }
  if (front !== undefined) {
    p.line([front[0] + 2, 36], [front[1] + 2, 43], 4, C.pants);
    p.rect(front[1] - 1, 42, 6, 4, C.boots);
  }
  p.rect(19, 24, 6, 11, C.pack);
  p.rect(19, 24, 6, 3, C.packDark);
  p.polygon(
    [
      [11, 23],
      [21, 23],
      [21, 37],
      [11, 37],
    ],
    C.jacket,
  );
  p.rect(11, 33, 10, 2, C.belt);
  const swing = phase === 0 ? 0 : phase === 1 ? -3 : 3;
  p.line([16, 25], [16 + swing, 33], 4, C.jacketDark);
  p.rect(14 + swing, 33, 4, 3, C.skin);
  p.ellipse([15, 15], 7.5, 7.5, C.skin);
  p.polygon(
    [
      [13, 9],
      [23, 9],
      [23, 20],
      [19, 20],
      [17, 13],
      [13, 12],
    ],
    C.hair,
  );
  p.rect(6.5, 16, 2, 2, C.skin);
  hat(p, 14);
  p.rect(10, 15, 2, 3, INK);
  p.rect(10, 15, 1, 1, WHITE);
}

const DRAWERS: Readonly<Record<Exclude<Direction, "right">, (p: Painter, phase: Phase) => void>> = {
  down: drawDown,
  up: drawUp,
  left: drawLeft,
};

function drawFrame(direction: Exclude<Direction, "right">, phase: Phase): PixelImage {
  const image = new PixelImage(W, H);
  DRAWERS[direction](new Painter(image), phase);
  shadeVolume(image, { highlightDepth: 1, shadowDepth: 1, highlight: 0.2, shadow: 0.22 });
  outline(image);
  return image;
}

const PHASES: readonly Phase[] = [0, 1, 2];

export function drawPlayerSheet(): PixelImage {
  const left = PHASES.map((phase) => drawFrame("left", phase));
  const rows: Readonly<Record<Direction, readonly PixelImage[]>> = {
    down: PHASES.map((phase) => drawFrame("down", phase)),
    up: PHASES.map((phase) => drawFrame("up", phase)),
    left,
    right: left.map((image) => image.flippedHorizontally()),
  };

  const sheet = new PixelImage(
    W * PLAYER_SHEET.framesPerDirection,
    H * PLAYER_SHEET.directions.length,
  );
  PLAYER_SHEET.directions.forEach((direction, row) => {
    rows[direction].forEach((image, column) => sheet.blit(image, column * W, row * H));
  });
  return sheet;
}

const SHADOW_WIDTH = 22;
const SHADOW_HEIGHT = 7;
const SHADOW_ALPHA = 90;

/** Soft ellipse drawn under actors to ground them in the 3/4 view. */
/** Opacity of each ring of light, centre first; banded rather than smooth, like pixel art. */
const LIGHT_BANDS = [
  { until: 0.45, alpha: 255 },
  { until: 0.65, alpha: 205 },
  { until: 0.82, alpha: 135 },
  { until: 1, alpha: 60 },
] as const;

/** A white disc whose alpha fades in rings; only its alpha matters, as it erases darkness. */
export function drawLight(): PixelImage {
  const { radius } = LIGHT_SPRITE;
  const image = new PixelImage(radius * 2, radius * 2);
  for (let y = 0; y < radius * 2; y += 1) {
    for (let x = 0; x < radius * 2; x += 1) {
      const distance = Math.hypot(x + 0.5 - radius, y + 0.5 - radius) / radius;
      const band = LIGHT_BANDS.find((candidate) => distance < candidate.until);
      if (band !== undefined) image.set(x, y, [255, 255, 255, band.alpha]);
    }
  }
  return image;
}

export function drawShadow(): PixelImage {
  const image = new PixelImage(SHADOW_WIDTH, SHADOW_HEIGHT);
  new Painter(image).ellipse(
    [SHADOW_WIDTH / 2, SHADOW_HEIGHT / 2],
    SHADOW_WIDTH / 2,
    SHADOW_HEIGHT / 2,
    [INK[0], INK[1], INK[2], SHADOW_ALPHA],
  );
  return image;
}
