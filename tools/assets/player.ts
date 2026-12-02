import { PLAYER_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { INK } from "./palette";
import { hex, PixelImage } from "./pixelImage";

const PLAYER_FRAME_SIZE = PLAYER_SHEET.frameSize;
const PLAYER_DIRECTIONS = PLAYER_SHEET.directions;

const LEGEND = {
  ".": null,
  k: INK,
  e: INK,
  c: hex("#c8a860"),
  C: hex("#8a7040"),
  j: hex("#3aa0a0"),
  J: hex("#22706f"),
  h: hex("#5a3a1e"),
  s: hex("#f0c8a0"),
  p: hex("#3a4a8a"),
} as const;

const HEAD_DOWN = [
  "................",
  ".....kkkkkk.....",
  "....kcccccck....",
  "...kcccccccck...",
  "...kCCCCCCCCk...",
  "...khhhhhhhhk...",
  "...khsssssshk...",
  "...khsesseshk...",
  "...kssssssssk...",
  "....kksssskk....",
];

const BODY_DOWN = ["...kjJjjjjJjk...", "..ksjJjjjjJjsk..", "..kskjjjjjjksk..", "...kkppppppkk..."];

const HEAD_UP = [
  "................",
  ".....kkkkkk.....",
  "....kcccccck....",
  "...kcccccccck...",
  "...kcccccccck...",
  "...khhhhhhhhk...",
  "...khhhhhhhhk...",
  "...khhhhhhhhk...",
  "...kshhhhhhsk...",
  "....kkhhhhkk....",
];

const BODY_UP = ["...kjJJJJJJjk...", "..ksjJJJJJJjsk..", "..kskjJJJJjksk..", "...kkppppppkk..."];

const HEAD_LEFT = [
  "................",
  "......kkkkk.....",
  ".....kccccck....",
  "....kccccccck...",
  "..kkCCCcccccck..",
  "....kshhhhhhk...",
  "...ksshhhhhhk...",
  "...kseshhhhhk...",
  "...ksssshhhhk...",
  "....kkssshkk....",
];

const BODY_LEFT = [".....kjjjjk.....", ".....kjsjJk.....", ".....kjsjJk.....", ".....kppppk....."];

const FRONT_LEGS = {
  stand: ["....kppkkppk....", "....kkk..kkk...."],
  step: ["...kppk...kpk...", "...kkkk...kk...."],
};

const SIDE_LEGS = {
  stand: [".....kppppk.....", "....kkkkkk......"],
  stepA: ["....kpk..kpk....", "...kkk....kkk..."],
  stepB: ["......kppk......", ".....kkkk......."],
};

function frame(rows: readonly string[]): PixelImage {
  const image = new PixelImage(PLAYER_FRAME_SIZE, PLAYER_FRAME_SIZE);
  image.pattern(0, 0, rows, LEGEND);
  return image;
}

export function drawPlayerSheet(): PixelImage {
  const down = [HEAD_DOWN, BODY_DOWN] as const;
  const up = [HEAD_UP, BODY_UP] as const;
  const left = [HEAD_LEFT, BODY_LEFT] as const;

  const downStep = frame([...down[0], ...down[1], ...FRONT_LEGS.step]);
  const upStep = frame([...up[0], ...up[1], ...FRONT_LEGS.step]);
  const leftFrames = [
    frame([...left[0], ...left[1], ...SIDE_LEGS.stand]),
    frame([...left[0], ...left[1], ...SIDE_LEGS.stepA]),
    frame([...left[0], ...left[1], ...SIDE_LEGS.stepB]),
  ];

  const rows: Record<(typeof PLAYER_DIRECTIONS)[number], readonly PixelImage[]> = {
    down: [
      frame([...down[0], ...down[1], ...FRONT_LEGS.stand]),
      downStep,
      downStep.flippedHorizontally(),
    ],
    up: [frame([...up[0], ...up[1], ...FRONT_LEGS.stand]), upStep, upStep.flippedHorizontally()],
    left: leftFrames,
    right: leftFrames.map((image) => image.flippedHorizontally()),
  };

  const sheet = new PixelImage(
    PLAYER_FRAME_SIZE * PLAYER_SHEET.framesPerDirection,
    PLAYER_FRAME_SIZE * PLAYER_DIRECTIONS.length,
  );
  PLAYER_DIRECTIONS.forEach((direction, row) => {
    rows[direction].forEach((image, column) => {
      sheet.blit(image, column * PLAYER_FRAME_SIZE, row * PLAYER_FRAME_SIZE);
    });
  });
  return sheet;
}

const SHADOW_WIDTH = 12;
const SHADOW_HEIGHT = 4;
const SHADOW_ALPHA = 90;

/** Soft ellipse drawn under actors to ground them in the 3/4 view. */
export function drawShadow(): PixelImage {
  const image = new PixelImage(SHADOW_WIDTH, SHADOW_HEIGHT);
  const rx = SHADOW_WIDTH / 2;
  const ry = SHADOW_HEIGHT / 2;
  for (let y = 0; y < SHADOW_HEIGHT; y += 1) {
    for (let x = 0; x < SHADOW_WIDTH; x += 1) {
      if (((x + 0.5 - rx) / rx) ** 2 + ((y + 0.5 - ry) / ry) ** 2 <= 1)
        image.set(x, y, [INK[0], INK[1], INK[2], SHADOW_ALPHA]);
    }
  }
  return image;
}
