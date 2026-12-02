import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../display";

const MARGIN = 6;
const BOX_HEIGHT = 84;

/** Shared by the asset generator (backdrop pads) and the battle scene, so sprites stand on their pads. */
export const BATTLE_LAYOUT = {
  wild: { pad: { x: 480, y: 136, rx: 96, ry: 20 }, hud: { x: 24, y: 24 } },
  player: { pad: { x: 170, y: 246, rx: 110, ry: 22 }, hud: { x: 392, y: 164 } },
  box: {
    x: MARGIN,
    y: SCREEN_HEIGHT - BOX_HEIGHT - MARGIN,
    width: SCREEN_WIDTH - MARGIN * 2,
    height: BOX_HEIGHT,
  },
  commands: { width: 236 },
} as const;
