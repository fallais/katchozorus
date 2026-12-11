import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ENCOUNTER_TABLES } from "../../src/content/encounters";
import type { Continent } from "../../src/domain/world/continent";
import { levelRange } from "../../src/domain/world/encounter";
import type { WorldMap } from "../../src/domain/world/worldMap";
import { tiledMapDecoder } from "../../src/infrastructure/maps/tiledMapDecoder";
import type { Rgba } from "./pixelImage";
import { continentColors } from "./worldMap";

/** SVG units per tile; text is sized in tiles, so this only sets the default display size. */
const PIXELS_PER_TILE = 8;
/** Room above the continent for its title, in tiles. */
const HEADER = 6;
const MARGIN = 2;

const PARCHMENT = "#d8ceb0";
const HATCH = "#c4b996";
const INK = "#2a2418";
const HALO = "#f4ecd4";

const hexOf = ([r, g, b]: Rgba): string =>
  `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;

const escape = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const round = (value: number): string => String(Math.round(value * 10) / 10);

function decodeMap(mapsDirectory: string, mapId: string): WorldMap {
  const raw: unknown = JSON.parse(readFileSync(join(mapsDirectory, `${mapId}.tmj`), "utf8"));
  const decoded = tiledMapDecoder.decode(mapId, raw);
  if (!decoded.ok) throw new Error(`Cannot read map "${mapId}":\n${decoded.error.join("\n")}`);
  return decoded.value;
}

/**
 * One path per colour, made of the horizontal runs of tiles sharing it. Thousands of tiles collapse
 * into a few dozen elements, which keeps the file small and its diffs readable.
 */
function terrainPaths(grid: readonly (Rgba | null)[], width: number): string[] {
  const runs = new Map<string, string[]>();
  for (let start = 0; start < grid.length;) {
    const color = grid[start] ?? null;
    let end = start + 1;
    const rowEnd = (Math.floor(start / width) + 1) * width;
    while (end < rowEnd && color !== null && hexOf(grid[end] ?? [0, 0, 0, 0]) === hexOf(color)) {
      end += 1;
    }
    if (color !== null) {
      const key = hexOf(color);
      const x = start % width;
      const y = Math.floor(start / width) + HEADER;
      const list = runs.get(key) ?? [];
      list.push(`M${x} ${y}h${end - start}v1h-${end - start}z`);
      runs.set(key, list);
    }
    start = end;
  }
  return [...runs.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([color, parts]) => `<path fill="${color}" d="${parts.join("")}"/>`);
}

/** Near the top or the bottom of the region, whichever keeps the name clear of its places. */
function nameRow(
  marks: readonly (readonly [number, number])[],
  centerX: number,
  top: number,
  height: number,
): number {
  const rows = [top + 5, top + height - 6];
  const clearance = (row: number): number =>
    Math.min(Infinity, ...marks.map(([x, y]) => Math.hypot((x - centerX) / 4, y - (row + 1.75))));
  return rows.reduce((best, row) => (clearance(row) > clearance(best) ? row : best));
}

function label(x: number, y: number, size: number, text: string, extra = ""): string {
  return `<text x="${round(x)}" y="${round(y)}" font-size="${size}"${extra}>${escape(text)}</text>`;
}

/**
 * The continent as a vector map: terrain painted from the shipped maps, region borders, names and
 * wild levels, named places and cave entrances. Regenerated with the assets, so it never drifts.
 */
export function drawWorldMapSvg(mapsDirectory: string, continent: Continent): string {
  const { width } = continent;
  const height = continent.height + HEADER;
  const grid = continentColors(mapsDirectory, continent);
  const regionLabels: string[] = [];
  const places: string[] = [];
  const borders: string[] = [];

  for (const region of continent.regions) {
    const map = decodeMap(mapsDirectory, region.mapId);
    const top = region.y + HEADER;
    borders.push(
      `<rect x="${region.x}" y="${top}" width="${region.width}" height="${region.height}"/>`,
    );
    const table =
      map.encounterTableId !== null && Object.hasOwn(ENCOUNTER_TABLES, map.encounterTableId)
        ? ENCOUNTER_TABLES[map.encounterTableId as keyof typeof ENCOUNTER_TABLES]
        : undefined;
    const levels = table === undefined ? null : levelRange(table);
    const marks: (readonly [number, number])[] = [];
    for (const area of map.areas) {
      const x = region.x + area.x + area.width / 2;
      const y = top + area.y + area.height / 2;
      marks.push([x, y]);
      places.push(`<circle cx="${round(x)}" cy="${round(y)}" r="0.8"/>`);
      places.push(label(x, y - 1.4, 1.9, area.name, ' font-style="italic"'));
    }
    for (const interior of region.interiors) {
      const inner = decodeMap(mapsDirectory, interior.mapId);
      const x = region.x + interior.entrance.x + 0.5;
      const y = top + interior.entrance.y + 0.5;
      marks.push([x, y]);
      places.push(
        `<path d="M${round(x - 1)} ${round(y + 0.8)}l1 -1.8l1 1.8z" fill="${INK}"/>`,
        label(x, y + 3, 1.9, inner.name, ' font-style="italic"'),
      );
    }

    const centerX = region.x + region.width / 2;
    const nameY = nameRow(marks, centerX, top, region.height);
    regionLabels.push(label(centerX, nameY, 3.2, region.name, ' font-weight="bold"'));
    if (levels !== null) {
      regionLabels.push(label(centerX, nameY + 3.5, 2.4, `Lv ${levels.min}–${levels.max}`));
    }
  }

  const periods = new Intl.ListFormat("en").format(
    continent.periods.map((period) => period.charAt(0).toUpperCase() + period.slice(1)),
  );
  const viewBox = `${-MARGIN} 0 ${width + 2 * MARGIN} ${height + MARGIN}`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${(width + 2 * MARGIN) * PIXELS_PER_TILE}" height="${(height + MARGIN) * PIXELS_PER_TILE}" shape-rendering="crispEdges">`,
    `<title>${escape(`${continent.name} – ${periods}`)}</title>`,
    "<defs>",
    `<pattern id="uncharted" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="${PARCHMENT}"/><path d="M0 2L2 0" stroke="${HATCH}" stroke-width="0.3"/></pattern>`,
    "</defs>",
    `<rect x="${-MARGIN}" y="0" width="${width + 2 * MARGIN}" height="${height + MARGIN}" fill="url(#uncharted)"/>`,
    ...terrainPaths(grid, width),
    `<g fill="none" stroke="${INK}" stroke-width="0.35" stroke-dasharray="1.2 0.8">`,
    ...borders,
    "</g>",
    `<g font-family="Georgia, 'Times New Roman', serif" text-anchor="middle" fill="${INK}" stroke="${HALO}" stroke-width="0.5" paint-order="stroke" shape-rendering="geometricPrecision">`,
    label(width / 2, 4, 3.6, `${continent.name} – ${periods}`, ' font-weight="bold"'),
    ...regionLabels,
    ...places,
    "</g>",
    "</svg>",
    "",
  ].join("\n");
}
