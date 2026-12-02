import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { OVERHEAD_LAYER_PROPERTY } from "../../src/application/ports/WorldMapDecoder";
import type { Direction } from "../../src/domain/world/direction";
import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import {
  TILE_SIZE,
  TILES,
  TILESET_COLUMNS,
  WATER_FRAME_MS,
  tileIndex,
  type TileName,
} from "./tileset";

const LEGEND: Readonly<Record<string, TileName>> = {
  ".": "grass",
  "*": "flowers",
  g: "tall-grass",
  "=": "path",
  T: "tree-base",
  "~": "water",
  "#": "fence",
  S: "sign",
  "<": "roof-left",
  "^": "roof",
  ">": "roof-right",
  W: "wall",
  o: "window",
  D: "door",
};

const ROOF_CHARS = new Set(["<", "^", ">"]);
const EMPTY_GID = 0;

interface MapBlueprint {
  readonly id: string;
  readonly name: string;
  readonly encounterTable?: string;
  readonly layout: readonly string[];
  readonly spawns: readonly { name: string; x: number; y: number; facing: Direction }[];
  readonly warps: readonly {
    x: number;
    y: number;
    width: number;
    height: number;
    targetMap: string;
    targetSpawn: string;
  }[];
  readonly signs: readonly { x: number; y: number; text: string }[];
  readonly rests?: readonly { x: number; y: number; text: string }[];
}

const BLUEPRINTS: readonly MapBlueprint[] = [
  {
    id: "fernhollow",
    name: "Fernhollow",
    layout: [
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
      "TTTT........==........TTTT",
      "TTTT.<^^>...==..<^^^>.TTTT",
      "TTTT.<^^>...==..<^^^>.TTTT",
      "TTTT.WoDW...==..WoDoW.TTTT",
      "TTTT...=....==....=...TTTT",
      "TTTT...============...TTTT",
      "TTTT*.......==.......*TTTT",
      "TTTT**......==S.....**TTTT",
      "TTTT........==........TTTT",
      "TTTT.#####..==..#####.TTTT",
      "TTTT.#***#..==..#~~~#.TTTT",
      "TTTT.#***#..==..#~~~#.TTTT",
      "TTTT.#####..==..#####.TTTT",
      "TTTT........==........TTTT",
      "TTTT*.......==.......*TTTT",
      "TTTT........==........TTTT",
      "TTTTTTTTTTTTTTTTTTTTTTTTTT",
    ],
    spawns: [
      { name: "start", x: 7, y: 5, facing: "down" },
      { name: "from-route-1", x: 12, y: 1, facing: "down" },
    ],
    warps: [
      { x: 12, y: 0, width: 2, height: 1, targetMap: "route-1", targetSpawn: "from-fernhollow" },
    ],
    signs: [
      { x: 14, y: 8, text: "FERNHOLLOW\nA quiet town where fossils sleep under every fern." },
    ],
    rests: [{ x: 7, y: 4, text: "Home sweet home. Your team curls up for a nap..." }],
  },
  {
    id: "route-1",
    name: "Route 1",
    encounterTable: "route-1",
    layout: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTT",
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
      "TTTT.......S==.......TTTTT",
      "TTTT..gggg..==..gggg..TTTT",
      "TTTT..gggg..==..gggg..TTTT",
      "TTTT..gggg..==..gggg..TTTT",
      "TTTT........==........TTTT",
      "TTTTTTT.....==.....TTTTTTT",
      "TTTT~~~T....=======..TTTTT",
      "TTTT~~~T.........==..TTTTT",
      "TTTT~~~...gggggg.==...TTTT",
      "TTTTT~....gggggg.==...TTTT",
      "TTTT......gggggg.==..*TTTT",
      "TTTT......gggggg.==.**TTTT",
      "TTTT.............==...TTTT",
      "TTTT##########...==...TTTT",
      "TTTT........======....TTTT",
      "TTTT........==........TTTT",
      "TTTTgggggg..==..ggggggTTTT",
      "TTTTgggggg..==..ggggggTTTT",
      "TTTTgggggg..==..ggggggTTTT",
      "TTTT........==........TTTT",
      "TTTT*.......==.......*TTTT",
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
    ],
    spawns: [{ name: "from-fernhollow", x: 12, y: 22, facing: "up" }],
    warps: [
      { x: 12, y: 23, width: 2, height: 1, targetMap: "fernhollow", targetSpawn: "from-route-1" },
    ],
    signs: [{ x: 11, y: 2, text: "ROUTE 1\nNorth: the trail is blocked by a rockslide." }],
  },
];

const property = (name: string, value: string | boolean) => ({
  name,
  type: typeof value === "boolean" ? "bool" : "string",
  value,
});

const gid = (name: string): number => tileIndex(name) + 1;

/**
 * Trees span two tiles: the solid base on the ground and the canopy on the overhead layer above it.
 * The top row of each roof also moves to the overhead layer, so the player can walk behind houses.
 */
function buildLayers(blueprint: MapBlueprint, width: number) {
  const { layout } = blueprint;
  const ground: number[] = [];
  const overhead = new Array<number>(width * layout.length).fill(EMPTY_GID);

  layout.forEach((row, y) => {
    if (row.length !== width) {
      throw new Error(`${blueprint.id}: row ${y} is ${row.length} wide, expected ${width}`);
    }
    [...row].forEach((char, x) => {
      const name = LEGEND[char];
      if (!name) throw new Error(`${blueprint.id}: unknown map character "${char}"`);
      const index = y * width + x;
      const isTopRoofRow = ROOF_CHARS.has(char) && !ROOF_CHARS.has(layout[y - 1]?.[x] ?? "");
      if (isTopRoofRow) {
        ground.push(gid("grass"));
        overhead[index] = gid(name);
        return;
      }
      ground.push(gid(name));
      // On the top row the canopy would sit above the map, where the camera never looks.
      if (name === "tree-base" && y > 0) overhead[index - width] = gid("tree-top");
    });
  });
  return { ground, overhead };
}

function buildObjects(blueprint: MapBlueprint) {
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

  const objects = [
    ...blueprint.spawns.map((s) =>
      point(s.name, "spawn", s.x, s.y, [property("facing", s.facing)]),
    ),
    ...blueprint.signs.map((s) => point("", "sign", s.x, s.y, [property("text", s.text)])),
    ...(blueprint.rests ?? []).map((r) => point("", "rest", r.x, r.y, [property("text", r.text)])),
    ...blueprint.warps.map((w) => ({
      id: nextObjectId++,
      name: "",
      type: "warp",
      x: w.x * TILE_SIZE,
      y: w.y * TILE_SIZE,
      width: w.width * TILE_SIZE,
      height: w.height * TILE_SIZE,
      rotation: 0,
      visible: true,
      properties: [property("targetMap", w.targetMap), property("targetSpawn", w.targetSpawn)],
    })),
  ];
  return { objects, nextObjectId };
}

function buildTileset() {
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
      const animation =
        "animation" in tile
          ? tile.animation.map((frame) => ({ tileid: tileIndex(frame), duration: WATER_FRAME_MS }))
          : null;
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

function toTiledMap(blueprint: MapBlueprint): object {
  const width = blueprint.layout[0]?.length ?? 0;
  const height = blueprint.layout.length;
  const { ground, overhead } = buildLayers(blueprint, width);
  const { objects, nextObjectId } = buildObjects(blueprint);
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
      property("name", blueprint.name),
      ...(blueprint.encounterTable ? [property("encounterTable", blueprint.encounterTable)] : []),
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

/** Maps are only scaffolded once; afterwards Tiled is the source of truth. */
export function writeMaps(directory: string, overwrite: boolean): readonly string[] {
  mkdirSync(directory, { recursive: true });
  const written: string[] = [];
  for (const blueprint of BLUEPRINTS) {
    const path = join(directory, `${blueprint.id}.tmj`);
    if (existsSync(path) && !overwrite) continue;
    writeFileSync(path, `${JSON.stringify(toTiledMap(blueprint), null, 2)}\n`);
    written.push(path);
  }
  return written;
}
