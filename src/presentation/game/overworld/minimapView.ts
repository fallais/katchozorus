import type { TilePosition } from "@/domain/world/worldMap";

export interface TileRect extends TilePosition {
  readonly width: number;
  readonly height: number;
}

/** How many tiles the minimap shows across and down. */
export const MINIMAP_TILES = { width: 36, height: 24 } as const;

/**
 * The continent tile at the minimap's top-left corner. The view follows the player but stops at
 * the region's edges; a region narrower than the view is centred in it instead.
 */
export function minimapOrigin(
  region: TileRect,
  player: TilePosition,
  view: { readonly width: number; readonly height: number } = MINIMAP_TILES,
): TilePosition {
  const axis = (start: number, size: number, at: number, span: number): number =>
    size <= span
      ? start - Math.floor((span - size) / 2)
      : Math.min(Math.max(start + at - Math.floor(span / 2), start), start + size - span);
  return {
    x: axis(region.x, region.width, player.x, view.width),
    y: axis(region.y, region.height, player.y, view.height),
  };
}
