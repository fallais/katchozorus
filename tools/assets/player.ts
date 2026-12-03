import type { Direction } from "../../src/domain/world/direction";
import { LIGHT_SPRITE, PLAYER_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { outline, Painter, shadeVolume } from "./painter";
import { INK, WHITE } from "./palette";
import { hex, mix, PixelImage } from "./pixelImage";

const W = PLAYER_SHEET.frameWidth;
const H = PLAYER_SHEET.frameHeight;

type Color = ReturnType<typeof hex>;

export type Headwear =
  | { readonly kind: "hat"; readonly crown: Color; readonly band: Color; readonly brim: Color }
  | { readonly kind: "headband"; readonly color: Color }
  | { readonly kind: "hood"; readonly color: Color }
  | { readonly kind: "bun" };

/** How a person is dressed; everyone shares the same body and walk cycle. */
export interface Outfit {
  readonly skin: Color;
  readonly skinShade: Color;
  readonly hair: Color;
  readonly headwear: Headwear;
  readonly top: Color;
  readonly topDark: Color;
  /** The strip down the front of the top: a shirt, bare chest or a necklace. */
  readonly front: Color;
  readonly belt: Color;
  readonly legs: Color;
  readonly legsDark: Color;
  readonly boots: Color;
  /** Worn on the back, seen from behind and from the side. */
  readonly pack: { readonly color: Color; readonly flap: Color; readonly buckle: Color } | null;
  /** A robe or cloak hangs down to the ankles and hides the legs. */
  readonly robe: boolean;
}

export const PLAYER_OUTFIT: Outfit = {
  skin: hex("#f0c8a0"),
  skinShade: hex("#d9a47c"),
  hair: hex("#5a3a1e"),
  headwear: { kind: "hat", crown: hex("#c8a860"), band: hex("#7a5a30"), brim: hex("#a8884a") },
  top: hex("#3aa0a0"),
  topDark: hex("#22706f"),
  front: hex("#efe3c8"),
  belt: hex("#6b4426"),
  legs: hex("#3a4a8a"),
  legsDark: hex("#2a3566"),
  boots: hex("#4a2c18"),
  pack: { color: hex("#8a6a3a"), flap: hex("#6b4c26"), buckle: hex("#c8a860") },
  robe: false,
};

/** 0 = standing, 1 and 2 = opposite strides. */
type Phase = 0 | 1 | 2;

const ROBE_HEM = 43;

function frontLegs(p: Painter, o: Outfit, phase: Phase): void {
  const lift = (leg: 1 | 2) => (phase === leg ? 2 : 0);
  if (!o.robe) {
    p.rect(11, 35, 4, 8 - lift(1), o.legs);
    p.rect(17, 35, 4, 8 - lift(2), o.legs);
  }
  p.rect(10, 42 - lift(1), 5, 4, o.boots);
  p.rect(17, 42 - lift(2), 5, 4, o.boots);
}

function frontArms(p: Painter, o: Outfit, phase: Phase): void {
  const swing = (side: 1 | 2) => (phase === 0 ? 0 : phase === side ? 1 : -1);
  p.rect(6, 24 + swing(2), 4, 10, o.top);
  p.rect(22, 24 + swing(1), 4, 10, o.top);
  p.rect(6, 33 + swing(2), 4, 3, o.skin);
  p.rect(22, 33 + swing(1), 4, 3, o.skin);
}

function frontTorso(p: Painter, o: Outfit): void {
  const hem = o.robe ? ROBE_HEM : 37;
  const flare = o.robe ? 2 : 0;
  p.polygon(
    [
      [9, 23],
      [23, 23],
      [22 + flare, hem],
      [10 - flare, hem],
    ],
    o.top,
  );
}

function hat(p: Painter, centerX: number, crown: Color, band: Color, brim: Color): void {
  p.ellipse([centerX, 10], 11, 3, brim);
  p.ellipse([centerX, 6.5], 7, 5, crown);
  p.rect(centerX - 7, 8, 14, 2, band);
}

/** Hair over the top of the head, for anyone not wearing a hat. */
function hairCap(p: Painter, o: Outfit, centerX: number): void {
  p.ellipse([centerX, 10.5], 8, 4, o.hair);
}

function headwear(p: Painter, o: Outfit, centerX: number, view: "front" | "back" | "side"): void {
  const wear = o.headwear;
  switch (wear.kind) {
    case "hat":
      hat(p, centerX, wear.crown, wear.band, wear.brim);
      return;
    case "headband":
      hairCap(p, o, centerX);
      p.rect(centerX - 8, 9, 16, 2, wear.color);
      if (view !== "front") p.rect(centerX + (view === "side" ? 6 : -1), 10, 2, 5, wear.color);
      return;
    case "bun":
      hairCap(p, o, centerX);
      p.ellipse([centerX + (view === "side" ? 5 : 0), 5.5], 3.5, 3, o.hair);
      return;
    case "hood":
      p.ellipse([centerX, 9.5], 9, 5, wear.color);
      return;
  }
}

/** A hood frames the face, so it is drawn behind the head as well as over it. */
function hoodBack(p: Painter, o: Outfit, center: readonly [number, number]): void {
  if (o.headwear.kind === "hood") p.ellipse(center, 9.5, 9.5, o.headwear.color);
}

function drawDown(p: Painter, o: Outfit, phase: Phase): void {
  frontLegs(p, o, phase);
  frontArms(p, o, phase);
  frontTorso(p, o);
  p.rect(14, 24, 4, 11, o.front);
  p.rect(10, 33, 12, 2, o.belt);
  hoodBack(p, o, [16, 15]);
  p.ellipse([16, 15], 7.5, 7.5, o.skin);
  if (o.headwear.kind !== "hood") {
    p.polygon(
      [
        [8.5, 9],
        [23.5, 9],
        [23.5, 17],
        [21, 13],
        [11, 13],
        [8.5, 17],
      ],
      o.hair,
    );
  }
  headwear(p, o, 16, "front");
  p.rect(12, 15, 2, 3, INK);
  p.rect(18, 15, 2, 3, INK);
  p.rect(12, 15, 1, 1, WHITE);
  p.rect(18, 15, 1, 1, WHITE);
  p.rect(15, 20, 2, 1, o.skinShade);
}

function drawUp(p: Painter, o: Outfit, phase: Phase): void {
  frontLegs(p, o, phase);
  frontArms(p, o, phase);
  frontTorso(p, o);
  if (o.pack !== null) {
    p.rect(10, 24, 12, 11, o.pack.color);
    p.rect(10, 24, 12, 4, o.pack.flap);
    p.rect(15, 27, 2, 2, o.pack.buckle);
  } else {
    p.rect(10, 33, 12, 2, o.belt);
  }
  p.ellipse([16, 15], 7.5, 7.5, o.hair);
  hoodBack(p, o, [16, 15]);
  headwear(p, o, 16, "back");
}

function drawLeft(p: Painter, o: Outfit, phase: Phase): void {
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
    if (!o.robe) p.line([back[0] + 2, 36], [back[1] + 2, 43], 4, o.legsDark);
    p.rect(back[1], 42, 6, 4, mix(o.boots, INK, 0.3));
  }
  if (front !== undefined) {
    if (!o.robe) p.line([front[0] + 2, 36], [front[1] + 2, 43], 4, o.legs);
    p.rect(front[1] - 1, 42, 6, 4, o.boots);
  }
  if (o.pack !== null) {
    p.rect(19, 24, 6, 11, o.pack.color);
    p.rect(19, 24, 6, 3, o.pack.flap);
  }
  const hem = o.robe ? ROBE_HEM : 37;
  const flare = o.robe ? 2 : 0;
  p.polygon(
    [
      [11, 23],
      [21, 23],
      [21 + flare, hem],
      [11 - flare, hem],
    ],
    o.top,
  );
  p.rect(11, 33, 10, 2, o.belt);
  const swing = phase === 0 ? 0 : phase === 1 ? -3 : 3;
  p.line([16, 25], [16 + swing, 33], 4, o.topDark);
  p.rect(14 + swing, 33, 4, 3, o.skin);
  hoodBack(p, o, [16, 15]);
  p.ellipse([15, 15], 7.5, 7.5, o.skin);
  if (o.headwear.kind !== "hood") {
    p.polygon(
      [
        [13, 9],
        [23, 9],
        [23, 20],
        [19, 20],
        [17, 13],
        [13, 12],
      ],
      o.hair,
    );
  }
  p.rect(6.5, 16, 2, 2, o.skin);
  headwear(p, o, o.headwear.kind === "hat" ? 14 : 15, "side");
  p.rect(10, 15, 2, 3, INK);
  p.rect(10, 15, 1, 1, WHITE);
}

const DRAWERS: Readonly<
  Record<Exclude<Direction, "right">, (p: Painter, o: Outfit, phase: Phase) => void>
> = {
  down: drawDown,
  up: drawUp,
  left: drawLeft,
};

function drawFrame(o: Outfit, direction: Exclude<Direction, "right">, phase: Phase): PixelImage {
  const image = new PixelImage(W, H);
  DRAWERS[direction](new Painter(image), o, phase);
  shadeVolume(image, { highlightDepth: 1, shadowDepth: 1, highlight: 0.2, shadow: 0.22 });
  outline(image);
  return image;
}

const PHASES: readonly Phase[] = [0, 1, 2];

/** A walk cycle in every direction, laid out like the player's sheet. */
export function drawPersonSheet(outfit: Outfit): PixelImage {
  const left = PHASES.map((phase) => drawFrame(outfit, "left", phase));
  const rows: Readonly<Record<Direction, readonly PixelImage[]>> = {
    down: PHASES.map((phase) => drawFrame(outfit, "down", phase)),
    up: PHASES.map((phase) => drawFrame(outfit, "up", phase)),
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

export const drawPlayerSheet = (): PixelImage => drawPersonSheet(PLAYER_OUTFIT);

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
