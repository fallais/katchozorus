import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import { TILE_SIZE, TILES, TILESET_COLUMNS, tileIndex, type TileName } from "./tileset";

const LEGEND: Readonly<Record<string, TileName>> = {
  ".": "grass",
  "*": "flowers",
  g: "tall-grass",
  "=": "path",
  T: "tree",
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

type Facing = "up" | "down" | "left" | "right";

interface MapBlueprint {
  readonly id: string;
  readonly name: string;
  readonly encounterTable?: string;
  readonly layout: readonly string[];
  readonly spawns: readonly { name: string; x: number; y: number; facing: Facing }[];
  readonly warps: readonly {
    x: number;
    y: number;
    width: number;
    height: number;
    targetMap: string;
    targetSpawn: string;
  }[];
  readonly signs: readonly { x: number; y: number; text: string }[];
}

const BLUEPRINTS: readonly MapBlueprint[] = [
  {
    id: "fernhollow",
    name: "Fernhollow",
    layout: [
      "TTTTTTTTT==TTTTTTTTT",
      "T........==........T",
      "T.<^^>...==..<^^^>.T",
      "T.<^^>...==..<^^^>.T",
      "T.WoDW...==..WoDoW.T",
      "T...=....==....=...T",
      "T...============...T",
      "T*.......==.......*T",
      "T**......==S.....**T",
      "T........==........T",
      "T.#####..==..#####.T",
      "T.#***#..==..#~~~#.T",
      "T.#***#..==..#~~~#.T",
      "T.#####..==..#####.T",
      "T........==........T",
      "T*.......==.......*T",
      "T........==........T",
      "TTTTTTTTTTTTTTTTTTTT",
    ],
    spawns: [
      { name: "start", x: 4, y: 5, facing: "down" },
      { name: "from-route-1", x: 9, y: 1, facing: "down" },
    ],
    warps: [
      { x: 9, y: 0, width: 2, height: 1, targetMap: "route-1", targetSpawn: "from-fernhollow" },
    ],
    signs: [
      { x: 11, y: 8, text: "FERNHOLLOW\nA quiet town where fossils sleep under every fern." },
    ],
  },
  {
    id: "route-1",
    name: "Route 1",
    encounterTable: "route-1",
    layout: [
      "TTTTTTTTTTTTTTTTTTTT",
      "TTTTTTTTT==TTTTTTTTT",
      "T.......S==.......TT",
      "T..gggg..==..gggg..T",
      "T..gggg..==..gggg..T",
      "T..gggg..==..gggg..T",
      "T........==........T",
      "TTTT.....==.....TTTT",
      "T~~~T....=======..TT",
      "T~~~T.........==..TT",
      "T~~~...gggggg.==...T",
      "TT~....gggggg.==...T",
      "T......gggggg.==..*T",
      "T......gggggg.==.**T",
      "T.............==...T",
      "T##########...==...T",
      "T........======....T",
      "T........==........T",
      "Tgggggg..==..ggggggT",
      "Tgggggg..==..ggggggT",
      "Tgggggg..==..ggggggT",
      "T........==........T",
      "T*.......==.......*T",
      "TTTTTTTTT==TTTTTTTTT",
    ],
    spawns: [{ name: "from-fernhollow", x: 9, y: 22, facing: "up" }],
    warps: [
      { x: 9, y: 23, width: 2, height: 1, targetMap: "fernhollow", targetSpawn: "from-route-1" },
    ],
    signs: [{ x: 8, y: 2, text: "ROUTE 1\nNorth: the trail is blocked by a rockslide." }],
  },
];

const property = (name: string, value: string | boolean) => ({
  name,
  type: typeof value === "boolean" ? "bool" : "string",
  value,
});

function toTiledMap(blueprint: MapBlueprint): object {
  const width = blueprint.layout[0]?.length ?? 0;
  const height = blueprint.layout.length;
  const data = blueprint.layout.flatMap((row, y) => {
    if (row.length !== width)
      throw new Error(`${blueprint.id}: row ${y} is ${row.length} wide, expected ${width}`);
    return [...row].map((char) => {
      const name = LEGEND[char];
      if (!name) throw new Error(`${blueprint.id}: unknown map character "${char}"`);
      return tileIndex(name) + 1;
    });
  });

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

  const rows = Math.ceil(TILES.length / TILESET_COLUMNS);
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
    nextlayerid: 3,
    nextobjectid: nextObjectId,
    properties: [
      property("name", blueprint.name),
      ...(blueprint.encounterTable ? [property("encounterTable", blueprint.encounterTable)] : []),
    ],
    layers: [
      {
        id: 1,
        name: "ground",
        type: "tilelayer",
        x: 0,
        y: 0,
        width,
        height,
        opacity: 1,
        visible: true,
        data,
      },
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
    ],
    tilesets: [
      {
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
          return properties.length > 0 ? [{ id, properties }] : [];
        }),
      },
    ],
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
