export const SCREEN_WIDTH = 240;
export const SCREEN_HEIGHT = 160;
export const TILE_SIZE = 16;

/**
 * Largest CSS zoom that maps each game pixel to a whole number of *device* pixels,
 * so pixel art stays crisp on fractional devicePixelRatio screens.
 */
export function integerZoom(
  availableWidth: number,
  availableHeight: number,
  devicePixelRatio: number,
): number {
  const ratio = devicePixelRatio > 0 ? devicePixelRatio : 1;
  const factor = Math.floor(
    Math.min((availableWidth * ratio) / SCREEN_WIDTH, (availableHeight * ratio) / SCREEN_HEIGHT),
  );
  return Math.max(1, factor) / ratio;
}
