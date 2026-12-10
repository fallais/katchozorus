/**
 * The stage: the 640×360 area every fixed layout (title, battle, menus) is designed for. The view
 * around it can be larger, so the game fills the browser window instead of leaving black bars.
 */
export const SCREEN_WIDTH = 640;
export const SCREEN_HEIGHT = 360;

/** The view grows up to this many stages on each axis; past that, very tall or wide windows get bars. */
export const MAX_VIEW_SCALE = 2;

/** From this many device pixels per game pixel up, zoom only by whole numbers so pixels stay even. */
export const MIN_CRISP_ZOOM = 2;

export interface Viewport {
  /** Size of the game's view in game pixels; never smaller than the stage. */
  readonly width: number;
  readonly height: number;
  /** CSS zoom; never below one device pixel per game pixel. */
  readonly zoom: number;
}

/**
 * Zooms the stage as large as it fits, then widens the view to use the rest of the space, so the
 * canvas fills the window. Large windows zoom by whole device pixels so pixel art stays crisp; small
 * ones scale by a fraction instead, since a 1:1 font is too small to read on modern screens.
 */
export function fitViewport(
  availableWidth: number,
  availableHeight: number,
  devicePixelRatio: number,
): Viewport {
  const ratio = devicePixelRatio > 0 ? devicePixelRatio : 1;
  const deviceWidth = Math.max(0, availableWidth * ratio);
  const deviceHeight = Math.max(0, availableHeight * ratio);
  const fit = Math.min(deviceWidth / SCREEN_WIDTH, deviceHeight / SCREEN_HEIGHT);
  const factor = fit >= MIN_CRISP_ZOOM ? Math.floor(fit) : Math.max(1, fit);
  const span = (device: number, stage: number) =>
    Math.min(stage * MAX_VIEW_SCALE, Math.max(stage, Math.floor(device / factor)));
  return {
    width: span(deviceWidth, SCREEN_WIDTH),
    height: span(deviceHeight, SCREEN_HEIGHT),
    zoom: factor / ratio,
  };
}

/**
 * Where the stage's top-left corner sits in a view of the given size, on whole pixels. A half-pixel
 * offset makes every sprite sample between texels, cropping glyphs and bleeding in their neighbours.
 */
export function stageOrigin(viewWidth: number, viewHeight: number): { x: number; y: number } {
  return {
    x: Math.floor((viewWidth - SCREEN_WIDTH) / 2),
    y: Math.floor((viewHeight - SCREEN_HEIGHT) / 2),
  };
}
