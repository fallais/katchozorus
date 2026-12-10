/** Shared by the asset generator and the game, so the PNG grid and the parser always agree. */
export const FONT_LAYOUT = {
  cellWidth: 7,
  cellHeight: 13,
  charsPerRow: 16,
  lineHeight: 16,
  chars:
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~▶▼▲–◀«»°’…àâäéèêëîïôöùûüçœÀÂÉÈÊËÎÏÔÙÛÜÇŒã",
} as const;

export const CURSOR_GLYPH = "▶";
export const CONTINUE_GLYPH = "▼";
export const MORE_ABOVE_GLYPH = "▲";
export const MORE_BELOW_GLYPH = "▼";

/** Shown on the world map's frame while it can pan that way. */
export const MAP_ARROWS = { left: "◀", right: "▶", up: "▲", down: "▼" } as const;
