import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../../display";

const MARGIN = 6;
const MESSAGE_HEIGHT = 84;

export const MENU_LAYOUT = {
  /** Full-width area above the message box, where list screens go. */
  main: {
    x: MARGIN,
    y: MARGIN,
    width: SCREEN_WIDTH - 2 * MARGIN,
    height: SCREEN_HEIGHT - MESSAGE_HEIGHT - 3 * MARGIN,
  },
  message: {
    x: MARGIN,
    y: SCREEN_HEIGHT - MESSAGE_HEIGHT - MARGIN,
    width: SCREEN_WIDTH - 2 * MARGIN,
    height: MESSAGE_HEIGHT,
  },
  /** The whole screen, for pages that need no message box. */
  page: {
    x: MARGIN,
    y: MARGIN,
    width: SCREEN_WIDTH - 2 * MARGIN,
    height: SCREEN_HEIGHT - 2 * MARGIN,
  },
} as const;

export const MENU_DEPTH = { screens: 10, message: 20, pages: 30, popups: 40 } as const;
