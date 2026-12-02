import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../../src/presentation/game/display";
import { BATTLE_LAYOUT } from "../../src/presentation/game/battle/battleLayout";
import { noise, outline, Painter, shadeVolume } from "./painter";
import { INK, PALETTE, WHITE } from "./palette";
import { hex, mix, PixelImage } from "./pixelImage";

const SKY_TOP = hex("#8ec8f0");
const SKY_BOTTOM = hex("#d8eef8");
const HILLS_FAR = hex("#8cbf7a");
const HILLS_NEAR = hex("#6aa85a");

/** Meadow backdrop with the two ground pads the creatures stand on. */
export function drawBattleMeadow(): PixelImage {
  const image = new PixelImage(SCREEN_WIDTH, SCREEN_HEIGHT);
  const horizon = 120;
  for (let y = 0; y < horizon; y += 1) {
    // Banded rather than smooth: a few flat steps keep the gradient pixel-art.
    const band = Math.floor((y / horizon) * 6) / 6;
    image.fillRect(0, y, SCREEN_WIDTH, 1, mix(SKY_TOP, SKY_BOTTOM, band));
  }
  const p = new Painter(image);
  for (const [x, y, rx, ry] of [
    [60, 132, 110, 34],
    [250, 138, 140, 30],
    [470, 130, 120, 38],
    [620, 136, 90, 30],
  ] as const) {
    p.ellipse([x, y], rx, ry, HILLS_FAR);
  }
  for (const [x, y, rx, ry] of [
    [150, 150, 160, 30],
    [420, 152, 180, 28],
  ] as const) {
    p.ellipse([x, y], rx, ry, HILLS_NEAR);
  }
  for (let y = horizon + 20; y < SCREEN_HEIGHT; y += 1) {
    for (let x = 0; x < SCREEN_WIDTH; x += 1) {
      const n = noise(x, y, 97);
      image.set(x, y, n < 0.05 ? PALETTE.grassDark : n > 0.97 ? PALETTE.grassLight : PALETTE.grass);
    }
  }
  for (const pad of [BATTLE_LAYOUT.wild.pad, BATTLE_LAYOUT.player.pad]) {
    p.ellipse([pad.x, pad.y + 3], pad.rx, pad.ry, mix(PALETTE.grassDark, INK, 0.25));
    p.ellipse([pad.x, pad.y], pad.rx, pad.ry, PALETTE.path);
    p.ellipse([pad.x - 6, pad.y - 3], pad.rx - 16, pad.ry - 6, PALETTE.pathLight);
  }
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
