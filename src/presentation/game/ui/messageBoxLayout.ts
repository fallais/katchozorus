import { FONT_LAYOUT } from "../text/fontLayout";

export const MESSAGE_BOX_PADDING_X = 18;
export const MESSAGE_BOX_LINES = 3;

/** How many characters fit on one line of a message box this wide. */
export const messageBoxChars = (width: number): number =>
  Math.floor((width - 2 * MESSAGE_BOX_PADDING_X) / FONT_LAYOUT.cellWidth);
