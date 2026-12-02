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
  s: "sand",
  w: "shallows",
  m: "mud",
  r: "reeds",
  f: "ferns",
  a: "ash",
  x: "ash-scrub",
  L: "lava",
  R: "rock-wall",
  B: "boulder",
  Q: "ash-boulder",
  q: "sand-boulder",
  c: "cinder",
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
  readonly signs: readonly { x: number; y: number; textKey: string }[];
  readonly rests?: readonly { x: number; y: number; textKey: string }[];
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
    signs: [{ x: 14, y: 8, textKey: "fernhollow.town" }],
    rests: [{ x: 7, y: 4, textKey: "fernhollow.home" }],
  },
  {
    id: "route-1",
    name: "Route 1",
    encounterTable: "route-1",
    layout: [
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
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
    spawns: [
      { name: "from-fernhollow", x: 12, y: 22, facing: "up" },
      { name: "from-route-2", x: 12, y: 1, facing: "down" },
    ],
    warps: [
      { x: 12, y: 23, width: 2, height: 1, targetMap: "fernhollow", targetSpawn: "from-route-1" },
      { x: 12, y: 0, width: 2, height: 1, targetMap: "route-2", targetSpawn: "from-route-1" },
    ],
    signs: [{ x: 11, y: 2, textKey: "route-1.north" }],
  },
  {
    id: "route-2",
    name: "Route 2",
    encounterTable: "route-2",
    layout: [
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
      "TTTTf.......==.....f..TTTT",
      "TTTT.rrrr..S==..rrrrr.TTTT",
      "TTTT.rrrr...==..rrrrr.TTTT",
      "TTTT.mmmm...==..mmmmm.TTTT",
      "TTTTf.......==........TTTT",
      "TTTTTTTTT...==...TTTTTTTTT",
      "TTTT~~~~T...==...T~~~~TTTT",
      "TTTT~~~~rr..==..rr~~~~TTTT",
      "TTTT~~~rrr..==..rrr~~~TTTT",
      "TTTT~~rrrr..==..rrrr~~TTTT",
      "TTTTmmmmmm..==..mmmmmmTTTT",
      "TTTT........==.....f..TTTT",
      "TTTT..========........TTTT",
      "TTTT..==......gggg....TTTT",
      "TTTT..==..ff..gggg....TTTT",
      "TTTT..==..ff..gggg....TTTT",
      "TTTT..==..............TTTT",
      "TTTT..========..rrrr..TTTT",
      "TTTT........==..rrrr..TTTT",
      "TTTTggggg...==..mmmm..TTTT",
      "TTTTggggg...==........TTTT",
      "TTTTf.......==.......fTTTT",
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
    ],
    spawns: [
      { name: "from-route-1", x: 12, y: 22, facing: "up" },
      { name: "from-mossbank", x: 12, y: 1, facing: "down" },
    ],
    warps: [
      { x: 12, y: 23, width: 2, height: 1, targetMap: "route-1", targetSpawn: "from-route-2" },
      { x: 12, y: 0, width: 2, height: 1, targetMap: "mossbank", targetSpawn: "from-route-2" },
    ],
    signs: [{ x: 11, y: 2, textKey: "route-2.marsh" }],
  },
  {
    id: "mossbank",
    name: "Mossbank",
    layout: [
      "TTTTTTTTTTTRBBRTTTTTTTTTTT",
      "TTTTTTTTTTTRBBRTTTTTTTTTTT",
      "TTTTf.....S.==......f.TTTT",
      "TTTT.<^^^>..==..<^^^>.TTTT",
      "TTTT.<^^^>..==..<^^^>.TTTT",
      "TTTT.WoDoW..==..WoDoW.TTTT",
      "TTTT...=....==....=...TTTT",
      "==========================",
      "==========================",
      "TTTT........==........TTTT",
      "TTTT*.......==S......*TTTT",
      "TTTT.......f==f.......TTTT",
      "TTTT..#####.==.~~~~~..TTTT",
      "TTTT..#***#.==.~~~~~..TTTT",
      "TTTT..#####.==........TTTT",
      "TTTT*.......==.......*TTTT",
      "TTTTTTTTTTTT==TTTTTTTTTTTT",
    ],
    spawns: [
      { name: "from-route-2", x: 12, y: 15, facing: "up" },
      { name: "from-route-3", x: 1, y: 7, facing: "right" },
      { name: "from-route-4", x: 24, y: 7, facing: "left" },
    ],
    warps: [
      { x: 12, y: 16, width: 2, height: 1, targetMap: "route-2", targetSpawn: "from-mossbank" },
      { x: 0, y: 7, width: 1, height: 2, targetMap: "route-3", targetSpawn: "from-mossbank" },
      { x: 25, y: 7, width: 1, height: 2, targetMap: "route-4", targetSpawn: "from-mossbank" },
    ],
    signs: [
      { x: 10, y: 2, textKey: "mossbank.town" },
      { x: 14, y: 10, textKey: "mossbank.crossroads" },
      { x: 18, y: 5, textKey: "mossbank.house" },
      { x: 12, y: 1, textKey: "mossbank.rockslide" },
      { x: 13, y: 1, textKey: "mossbank.rockslide" },
    ],
    rests: [{ x: 7, y: 5, textKey: "mossbank.shelter" }],
  },
  {
    id: "route-3",
    name: "Route 3",
    encounterTable: "route-3",
    layout: [
      "~~~~~~~wwsssssTTTTTTTTTTTTTT",
      "~~~~~~~wwssssss.TTTTTTTTTTTT",
      "~~~~~~wwwsssqsss..gg..TTTTTT",
      "~~~~~~wwwsssssss..ggg..TTTTT",
      "~~~~~~wwssssssss..ggg...TTTT",
      "~~~~~~~wwsssqsss........TTTT",
      "~~~~~~wwwsssssss.S..f...TTTT",
      "~~~~~~wwwsssss==============",
      "~~~~~wwwwsssss==============",
      "~~~~~~wwwsssssss.......f.TTT",
      "~~~~~~~wwwssssss..ggg....TTT",
      "~~~~~~~~wwssqssss.ggg....TTT",
      "~~~~~~~wwwsssssss.ggg...TTTT",
      "~~~~~~wwwsssssss......TTTTTT",
      "~~~~~~wwwwsssssss..TTTTTTTTT",
      "~~~~~~~wwwssssss.TTTTTTTTTTT",
      "~~~~~~~~wwsssss.TTTTTTTTTTTT",
      "~~~~~~~~wwssssTTTTTTTTTTTTTT",
    ],
    spawns: [{ name: "from-mossbank", x: 26, y: 7, facing: "left" }],
    warps: [
      { x: 27, y: 7, width: 1, height: 2, targetMap: "mossbank", targetSpawn: "from-route-3" },
    ],
    signs: [
      { x: 17, y: 6, textKey: "route-3.shore" },
      { x: 12, y: 11, textKey: "route-3.rock" },
    ],
  },
  {
    id: "route-4",
    name: "Route 4",
    encounterTable: "route-4",
    layout: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "RRRRRRRRRRaaaxxxxaaaRRRRRRRRRR",
      "RRRRaaaaaaaaaxxxxaaaaLLLaaRRRR",
      "RRRRaxxxxaaaQaaaaaaaLLLLaaRRRR",
      "RRRRaxxxxaaaaaaaQaaaaLLaaaRRRR",
      "RRRRaxxxxaaaaaaaaaaaaaaaaaRRRR",
      "RRRRaaaaaaaQccccccccccaaaaRRRR",
      "ccccccccccccccccccaaccaaaaRRRR",
      "ccccccccccccccccccaaccaxxxaRRR",
      "RRRRaaaaQaaaaaaaaaaccaxxxaaRRR",
      "RRRRaLLLaaaxxxxxaaaccaaxxxaRRR",
      "RRRRLLLLaaaxxxxxaQaccaaaaaaRRR",
      "RRRRaLLaaaaxxxxxaaaccaaaQaaRRR",
      "RRRRaaaaaaaaaaaaaaaccccccaaRRR",
      "RRRRRaaxxxaaaQaaaaaaaaacaaaRRR",
      "RRRRRaaxxxaaaaaLLLaaaaacaaaRRR",
      "RRRRRRaaaaaaaaLLLLLaaaaLLRRRRR",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
    ],
    spawns: [{ name: "from-mossbank", x: 1, y: 7, facing: "right" }],
    warps: [
      { x: 0, y: 7, width: 1, height: 2, targetMap: "mossbank", targetSpawn: "from-route-4" },
    ],
    signs: [
      { x: 11, y: 6, textKey: "route-4.marker" },
      { x: 23, y: 16, textKey: "route-4.vent" },
    ],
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
    ...blueprint.signs.map((s) => point("", "sign", s.x, s.y, [property("textKey", s.textKey)])),
    ...(blueprint.rests ?? []).map((r) =>
      point("", "rest", r.x, r.y, [property("textKey", r.textKey)]),
    ),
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
