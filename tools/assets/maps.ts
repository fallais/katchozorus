import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { OVERHEAD_LAYER_PROPERTY } from "../../src/application/ports/WorldMapDecoder";
import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import {
  TILE_SIZE,
  TILES,
  TILESET_COLUMNS,
  ANIMATION_FRAME_MS,
  tileIndex,
  type TileName,
} from "./tileset";
import { BLOOM_TREE_SIZE, GREAT_TREE_SIZE } from "./tiles/trees";
import { ZONES } from "./zones";
import type { ZoneBlueprint } from "./zones/zone";

const EMPTY_GID = 0;

const ROOF_TILES: ReadonlySet<TileName> = new Set(["thatch-left", "thatch", "thatch-right"]);

/** Drawn whole on the overhead layer, over the zone's ground: the great trees above their roots. */
const OVERHEAD_TILES: ReadonlySet<TileName> = new Set(
  TILES.map((tile): TileName => tile.name).filter(
    (name) =>
      (name.startsWith("great-tree-") &&
        !name.startsWith(`great-tree-${GREAT_TREE_SIZE.rows - 1}-`)) ||
      (name.startsWith("bloom-tree-") &&
        !name.startsWith(`bloom-tree-${BLOOM_TREE_SIZE.rows - 1}-`)),
  ),
);

/** Plants two tiles tall: the base blocks on the ground, the top is drawn overhead on the tile above. */
const TALL_PLANT_TOPS: Readonly<Partial<Record<TileName, TileName>>> = {
  "tree-base": "tree-top",
  "palm-base": "palm-top",
  "tree-fern-base": "tree-fern-top",
  "conifer-base": "conifer-top",
  "pine-base": "pine-top",
  "dead-tree-base": "dead-tree-top",
  "ashen-pine-base": "ashen-pine-top",
  "snow-pine-base": "snow-pine-top",
  "first-tree-base": "first-tree-top",
  "scale-tree-base": "scale-tree-top",
};

const property = (name: string, value: string | boolean) => ({
  name,
  type: typeof value === "boolean" ? "bool" : "string",
  value,
});

const gid = (name: string): number => tileIndex(name) + 1;

/**
 * Tall plants put their top on the overhead layer above their base. The top row of each roof and the
 * great tree above its roots also move overhead, over the zone's ground, so the player can walk
 * behind them.
 */
export function buildLayers(zone: Pick<ZoneBlueprint, "id" | "ground" | "tiles">, width: number) {
  const { tiles } = zone;
  const ground: number[] = [];
  const overhead = new Array<number>(width * tiles.length).fill(EMPTY_GID);

  tiles.forEach((row, y) => {
    if (row.length !== width) {
      throw new Error(`${zone.id}: row ${y} is ${row.length} wide, expected ${width}`);
    }
    row.forEach((name, x) => {
      const index = y * width + x;
      const above = tiles[y - 1]?.[x];
      if (OVERHEAD_TILES.has(name)) {
        ground.push(gid(zone.ground));
        overhead[index] = gid(name);
        return;
      }
      if (ROOF_TILES.has(name) && (above === undefined || !ROOF_TILES.has(above))) {
        ground.push(gid(zone.ground));
        overhead[index] = gid(name);
        return;
      }
      ground.push(gid(name));
      const top = TALL_PLANT_TOPS[name];
      // On the top row the top would sit above the map, where the camera never looks.
      if (top && y > 0) overhead[index - width] = gid(top);
    });
  });
  return { ground, overhead };
}

function buildObjects(zone: ZoneBlueprint) {
  let nextObjectId = 1;
  const tileCenter = (value: number) => value * TILE_SIZE + TILE_SIZE / 2;
  const point = (name: string, type: string, x: number, y: number, properties: object[]) => ({
    id: nextObjectId++,
    name,
    type,
    point: true,
    x: tileCenter(x),
    y: tileCenter(y),
    width: 0,
    height: 0,
    rotation: 0,
    visible: true,
    properties,
  });

  const rectangle = (x: number, y: number, width: number, height: number) => ({
    id: nextObjectId++,
    x: x * TILE_SIZE,
    y: y * TILE_SIZE,
    width: width * TILE_SIZE,
    height: height * TILE_SIZE,
    rotation: 0,
    visible: true,
  });

  const objects = [
    ...zone.spawns.map((s) => point(s.name, "spawn", s.x, s.y, [property("facing", s.facing)])),
    ...zone.signs.map((s) => point("", "sign", s.x, s.y, [property("textKey", s.textKey)])),
    ...zone.rests.map((r) => point("", "rest", r.x, r.y, [property("textKey", r.textKey)])),
    ...zone.characters.map((c) =>
      point("", "character", c.x, c.y, [
        property("character", c.character),
        property("facing", c.facing),
        ...(c.appearsAfter === undefined ? [] : [property("appearsAfter", c.appearsAfter)]),
        ...(c.leavesAfter === undefined ? [] : [property("leavesAfter", c.leavesAfter)]),
      ]),
    ),
    ...(zone.setBattles ?? []).map((b) => ({
      ...rectangle(b.x, b.y, b.width, b.height),
      name: "",
      type: "setBattle",
      properties: [property("setBattle", b.setBattle), property("facing", b.facing)],
    })),
    ...(zone.gatherSpots ?? []).map((g) =>
      point(g.id, "gather", g.x, g.y, [property("node", g.node)]),
    ),
    ...zone.areas.map((a) => ({
      ...rectangle(a.x, a.y, a.width, a.height),
      name: a.name,
      type: "area",
      properties: [],
    })),
    ...zone.warps.map((w) => ({
      ...rectangle(w.x, w.y, w.width, w.height),
      name: "",
      type: "warp",
      properties: [property("targetMap", w.targetMap), property("targetSpawn", w.targetSpawn)],
    })),
  ];
  return { objects, nextObjectId };
}

export function buildTileset() {
  const rows = Math.ceil(TILES.length / TILESET_COLUMNS);
  return {
    firstgid: 1,
    name: TILESET.name,
    image: "../tilesets/overworld.png",
    imagewidth: TILESET_COLUMNS * TILE_SIZE,
    imageheight: rows * TILE_SIZE,
    tilewidth: TILE_SIZE,
    tileheight: TILE_SIZE,
    tilecount: TILES.length,
    columns: TILESET_COLUMNS,
    margin: 0,
    spacing: 0,
    tiles: TILES.flatMap((tile, id) => {
      const properties = [
        ...("collides" in tile ? [property("collides", true)] : []),
        ...("encounter" in tile ? [property("encounter", true)] : []),
      ];
      const frames = "animation" in tile ? tile.animation : undefined;
      const animation =
        frames?.map((frame) => ({ tileid: tileIndex(frame), duration: ANIMATION_FRAME_MS })) ??
        null;
      if (properties.length === 0 && !animation) return [];
      return [
        {
          id,
          ...(properties.length > 0 ? { properties } : {}),
          ...(animation ? { animation } : {}),
        },
      ];
    }),
  };
}

function toTiledMap(zone: ZoneBlueprint): object {
  const width = zone.tiles[0]?.length ?? 0;
  const height = zone.tiles.length;
  const { ground, overhead } = buildLayers(zone, width);
  const { objects, nextObjectId } = buildObjects(zone);
  const tileLayer = (id: number, name: string, data: number[], properties: object[] = []) => ({
    id,
    name,
    type: "tilelayer",
    x: 0,
    y: 0,
    width,
    height,
    opacity: 1,
    visible: true,
    ...(properties.length > 0 ? { properties } : {}),
    data,
  });

  return {
    type: "map",
    version: "1.10",
    tiledversion: "1.11.2",
    orientation: "orthogonal",
    renderorder: "right-down",
    infinite: false,
    width,
    height,
    tilewidth: TILE_SIZE,
    tileheight: TILE_SIZE,
    compressionlevel: -1,
    nextlayerid: 4,
    nextobjectid: nextObjectId,
    properties: [
      property("name", zone.name),
      ...(zone.encounterTable ? [property("encounterTable", zone.encounterTable)] : []),
      ...(zone.dark ? [property("dark", true)] : []),
    ],
    layers: [
      tileLayer(1, "ground", ground),
      {
        id: 2,
        name: "objects",
        type: "objectgroup",
        draworder: "topdown",
        x: 0,
        y: 0,
        opacity: 1,
        visible: true,
        objects,
      },
      tileLayer(3, "overhead", overhead, [property(OVERHEAD_LAYER_PROPERTY, true)]),
    ],
    tilesets: [buildTileset()],
  };
}

/** Maps are only written when missing unless `overwrite` is set, so edits made in Tiled survive. */
export function writeMaps(directory: string, overwrite: boolean): readonly string[] {
  mkdirSync(directory, { recursive: true });
  const written: string[] = [];
  for (const zone of ZONES) {
    const path = join(directory, `${zone.id}.tmj`);
    if (existsSync(path) && !overwrite) continue;
    writeFileSync(path, `${JSON.stringify(toTiledMap(zone), null, 2)}\n`);
    written.push(path);
  }
  return written;
}
