import type { TilePosition } from "@/domain/world/worldMap";

export interface Size {
  readonly width: number;
  readonly height: number;
}

/** The window onto the continent: how big a tile is drawn and how many tiles fit, in screen pixels. */
export interface WorldMapViewport extends TilePosition {
  /** Screen pixels per tile, whole so the map stays crisp. */
  readonly scale: number;
  /** Tiles shown across and down; less than the continent's when the map pans. */
  readonly columns: number;
  readonly rows: number;
}

/**
 * Fits the continent's height into `area` at the largest whole zoom (at least ×1), so it reads
 * well; a continent too wide for the area at that zoom is shown in part and pans. The viewport is
 * centred in the area.
 */
export function worldMapViewport(
  continent: Size,
  area: TilePosition & Size,
  maxScale: number,
): WorldMapViewport {
  const scale = Math.max(1, Math.min(maxScale, Math.floor(area.height / continent.height)));
  const columns = Math.min(continent.width, Math.floor(area.width / scale));
  const rows = Math.min(continent.height, Math.floor(area.height / scale));
  return {
    scale,
    columns,
    rows,
    x: area.x + Math.floor((area.width - columns * scale) / 2),
    y: area.y + Math.floor((area.height - rows * scale) / 2),
  };
}

/** Keeps the viewport's top-left tile inside the continent. */
export function clampScroll(
  scroll: TilePosition,
  viewport: WorldMapViewport,
  continent: Size,
): TilePosition {
  const clamp = (value: number, max: number) => Math.min(Math.max(Math.round(value), 0), max);
  return {
    x: clamp(scroll.x, continent.width - viewport.columns),
    y: clamp(scroll.y, continent.height - viewport.rows),
  };
}

/** The scroll that puts `spot` in the middle of the viewport, as near as the edges allow. */
export function scrollToShow(
  spot: TilePosition,
  viewport: WorldMapViewport,
  continent: Size,
): TilePosition {
  return clampScroll(
    {
      x: spot.x - Math.floor(viewport.columns / 2),
      y: spot.y - Math.floor(viewport.rows / 2),
    },
    viewport,
    continent,
  );
}
