/** Shared by the asset generator and the game, so the PNG grid and the parser always agree. */
export const FONT_LAYOUT = {
  cellWidth: 6,
  cellHeight: 8,
  charsPerRow: 16,
  lineHeight: 10,
  chars:
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~▶▼",
} as const;

export const CURSOR_GLYPH = "▶";
export const CONTINUE_GLYPH = "▼";
