import { TILESET } from "../../src/presentation/game/sprites/sheetLayouts";
import { PALETTE } from "./palette";
import { PixelImage } from "./pixelImage";
import { S, type Draw } from "./tiles/common";
import {
  bedroll,
  caveCeiling,
  caveExit,
  caveFloor,
  caveHands,
  caveHerd,
  caveMouth,
  caveWall,
  snowCaveExit,
  torch,
} from "./tiles/cave";
import {
  campfire,
  driftwoodLog,
  driftwoodWall,
  boardwalk,
  BONE_HUT_SIZE,
  boneHut,
  hutDoor,
  hutWindow,
  logWall,
  netRack,
  palisade,
  sign,
  stilts,
  thatch,
  tidePost,
  well,
} from "./tiles/camp";
import {
  ash,
  ashenNeedles,
  blackSand,
  cinder,
  clutch,
  duneClutch,
  giantEggs,
  clay,
  dune,
  duneTrail,
  chalkTrail,
  flowers,
  fray,
  grass,
  greyfall,
  mud,
  nest,
  needles,
  path,
  redEarth,
  redTrail,
  saltCrust,
  sand,
  sandTufts,
  shells,
  slabs,
  snow,
  snowTrail,
  tracks,
  redTracks,
  turtleTracks,
} from "./tiles/ground";
import {
  ASH_SCRUB,
  blackSandTufts,
  bracken,
  brackenGround,
  buriedCycad,
  cycad,
  DESERT_SCRUB,
  DRY_BRUSH,
  duneGrassGround,
  ferns,
  fernThicket,
  fernThicketGround,
  fiddleheads,
  firstShoots,
  firstShootsGround,
  horsetails,
  marramTufts,
  reedsGround,
  reedStalks,
  shrubs,
  steppeGround,
  strawGround,
  strawTufts,
} from "./tiles/plants";
import {
  ashBands,
  boulder,
  crag,
  CRAG_SIZE,
  fossilSlab,
  granite,
  GRANITE_STONE,
  greyBand,
  GREY_STONE,
  iceCliff,
  limestone,
  seaCliff,
  chalkCliff,
  mesa,
  pageFossil,
  pageStone,
  RED_STONE,
  ribs,
  rockWall,
  SANDSTONE,
  sandstone,
  skull,
  spiralStone,
  stoneHeap,
  saltSteamVent,
  steamVent,
  stoneTrunk,
} from "./tiles/rocks";
import {
  ASHEN_PINE,
  CONIFER,
  DEAD_TREE,
  FIRST_TREE,
  GREAT_TREE_SIZE,
  BLOOM_TREE_SIZE,
  bloomTree,
  greatTree,
  JUNGLE_TREE,
  PALM,
  PINE,
  SCALE_TREE,
  scaleLog,
  scaleStump,
  scaleTrunk,
  SNOW_PINE,
  TREE_FERN,
} from "./tiles/trees";
import {
  lava,
  seaLilies,
  shallows,
  shallowsFront,
  shellBed,
  sponges,
  water,
  waterfall,
} from "./tiles/water";

export const TILE_SIZE = TILESET.tileSize;
export const TILESET_COLUMNS = TILESET.columns;
export const ANIMATION_FRAME_MS = 500;

interface TileDefinition {
  readonly name: string;
  readonly collides?: true;
  readonly encounter?: true;
  /** Frames (tile names, including this one) cycled every `ANIMATION_FRAME_MS` by tile animation. */
  readonly animation?: readonly string[];
  readonly draw: Draw;
}

type GreatTreeTile = `great-tree-${0 | 1 | 2 | 3 | 4 | 5}-${0 | 1 | 2 | 3 | 4}`;
type BloomTreeTile = `bloom-tree-${0 | 1 | 2 | 3 | 4}-${0 | 1 | 2 | 3 | 4}`;
type CragTile = `crag-${0 | 1 | 2 | 3 | 4 | 5}-${0 | 1 | 2 | 3 | 4}`;
type BoneHutTile = `bone-hut-${0 | 1 | 2}-${0 | 1 | 2 | 3 | 4}`;

/** Only the middle of its bottom row, roots and trunk, stands in the way; the rest is overhead. */
const GREAT_TREE_TILES = greatTree().flatMap((cells, row) =>
  cells.map((draw, column) => {
    const name = `great-tree-${row}-${column}` as GreatTreeTile;
    const blocks =
      row === GREAT_TREE_SIZE.rows - 1 && column > 0 && column < GREAT_TREE_SIZE.columns - 1;
    return blocks ? { name, collides: true as const, draw } : { name, draw };
  }),
);

/** Like the great tree: only its trunk, in the middle of the bottom row, stands in the way. */
const BLOOM_TREE_TILES = bloomTree().flatMap((cells, row) =>
  cells.map((draw, column) => {
    const name = `bloom-tree-${row}-${column}` as BloomTreeTile;
    const blocks =
      row === BLOOM_TREE_SIZE.rows - 1 && column > 0 && column < BLOOM_TREE_SIZE.columns - 1;
    return blocks ? { name, collides: true as const, draw } : { name, draw };
  }),
);

/** Only the middle columns hold rock; the outer ones are the trail and the spire's shadow. */
const CRAG_TILES = crag().flatMap((cells, row) =>
  cells.map((draw, column) => {
    const name = `crag-${row}-${column}` as CragTile;
    const blocks = column > 0 && column < CRAG_SIZE.columns - 1;
    return blocks ? { name, collides: true as const, draw } : { name, draw };
  }),
);

/** Stands in the way whole, but for the corners the dome leaves open. */
const BONE_HUT_TILES = boneHut().flatMap((cells, row) =>
  cells.map((draw, column) => {
    const name = `bone-hut-${row}-${column}` as BoneHutTile;
    const corner = row === 0 && (column === 0 || column === BONE_HUT_SIZE.columns - 1);
    return corner ? { name, draw } : { name, collides: true as const, draw };
  }),
);

/**
 * Order defines tile indices; append new tiles at the end so existing maps keep working. Tiles may
 * be redrawn or renamed in place, since maps only store indices.
 */
export const TILES = [
  { name: "grass", draw: grass },
  { name: "horsetails", draw: horsetails },
  { name: "fern-thicket", encounter: true, draw: fernThicketGround },
  { name: "path", draw: path },
  { name: "cycad", collides: true, draw: cycad },
  { name: "water", collides: true, animation: ["water", "water-2", "water-3"], draw: water(0) },
  { name: "palisade", collides: true, draw: palisade(grass, PALETTE.grass) },
  { name: "sign", collides: true, draw: sign(grass, PALETTE.grass) },
  { name: "thatch-left", collides: true, draw: thatch("left") },
  { name: "thatch", collides: true, draw: thatch("middle") },
  { name: "thatch-right", collides: true, draw: thatch("right") },
  { name: "log-wall", collides: true, draw: logWall },
  { name: "hut-window", collides: true, draw: hutWindow },
  { name: "hut-door", collides: true, draw: hutDoor },
  { name: "tree-top", draw: JUNGLE_TREE.top },
  { name: "tree-base", collides: true, draw: JUNGLE_TREE.base },
  { name: "water-2", collides: true, draw: water(1) },
  { name: "water-3", collides: true, draw: water(2) },
  { name: "fern-thicket-front", draw: (tile) => fernThicket(tile, ["front"]) },
  { name: "sand", draw: sand },
  { name: "shallows", encounter: true, draw: shallows },
  { name: "shallows-front", draw: shallowsFront },
  { name: "mud", draw: mud },
  { name: "reeds", encounter: true, draw: reedsGround },
  { name: "reeds-front", draw: (tile) => reedStalks(tile, ["front"]) },
  { name: "ferns", draw: ferns },
  { name: "ash", draw: ash },
  {
    name: "ash-scrub",
    encounter: true,
    draw: (tile) => {
      ash(tile);
      shrubs(tile, ["back", "front"], ASH_SCRUB);
    },
  },
  { name: "ash-scrub-front", draw: (tile) => shrubs(tile, ["front"], ASH_SCRUB) },
  { name: "lava", collides: true, draw: lava },
  { name: "rock-wall", collides: true, draw: rockWall },
  { name: "boulder", collides: true, draw: boulder(grass, PALETTE.grass, GREY_STONE) },
  { name: "ash-boulder", collides: true, draw: boulder(ash, PALETTE.ash, GREY_STONE) },
  { name: "sand-boulder", collides: true, draw: boulder(sand, PALETTE.sand, GREY_STONE) },
  { name: "cinder", draw: cinder },
  { name: "red-earth", draw: redEarth },
  {
    name: "dry-brush",
    encounter: true,
    draw: (tile) => {
      redEarth(tile);
      shrubs(tile, ["back", "front"], DRY_BRUSH);
    },
  },
  { name: "dry-brush-front", draw: (tile) => shrubs(tile, ["front"], DRY_BRUSH) },
  { name: "mesa", collides: true, draw: mesa },
  { name: "red-boulder", collides: true, draw: boulder(redEarth, PALETTE.redEarth, RED_STONE) },
  { name: "skull", collides: true, draw: skull(redEarth, PALETTE.redEarth) },
  { name: "ribs", collides: true, draw: ribs(redEarth, PALETTE.redEarth) },
  { name: "campfire", collides: true, draw: campfire(path, PALETTE.path) },
  { name: "palm-top", draw: PALM.top },
  { name: "palm-base", collides: true, draw: PALM.base },
  { name: "tree-fern-top", draw: TREE_FERN.top },
  { name: "tree-fern-base", collides: true, draw: TREE_FERN.base },
  { name: "conifer-top", draw: CONIFER.top },
  { name: "conifer-base", collides: true, draw: CONIFER.base },
  { name: "trail-fray", draw: fray(grass, 181) },
  { name: "red-trail", draw: redTrail },
  { name: "sand-tufts", draw: sandTufts },
  { name: "red-palisade", collides: true, draw: palisade(redEarth, PALETTE.redEarth) },
  { name: "red-sign", collides: true, draw: sign(redEarth, PALETTE.redEarth) },
  { name: "cave-floor", draw: caveFloor },
  { name: "cave-ceiling", collides: true, draw: caveCeiling },
  { name: "cave-wall", collides: true, draw: caveWall },
  { name: "torch", collides: true, animation: ["torch", "torch-2"], draw: torch(0) },
  { name: "torch-2", collides: true, draw: torch(1) },
  { name: "bedroll", collides: true, draw: bedroll },
  { name: "cave-exit", draw: caveExit },
  { name: "cave-mouth", draw: caveMouth },
  { name: "bracken", encounter: true, draw: brackenGround },
  { name: "bracken-front", draw: (tile) => bracken(tile, ["front"]) },
  { name: "tracks", draw: tracks },
  { name: "needles", draw: needles },
  { name: "needle-fray", draw: fray(needles, 199) },
  { name: "pine-top", draw: PINE.top },
  { name: "pine-base", collides: true, draw: PINE.base },
  { name: "granite", collides: true, draw: granite },
  {
    name: "granite-boulder",
    collides: true,
    draw: boulder(needles, PALETTE.needles, GRANITE_STONE),
  },
  { name: "limestone", collides: true, draw: limestone },
  { name: "slabs", draw: slabs },
  { name: "fossil-slab", collides: true, draw: fossilSlab(slabs, PALETTE.limestone) },
  { name: "nest", draw: nest },
  { name: "shells", draw: shells },
  { name: "tide-post", collides: true, draw: tidePost(sand, PALETTE.sand) },
  { name: "shell-campfire", collides: true, draw: campfire(shells, PALETTE.sandLight) },
  { name: "clay", draw: clay },
  { name: "dry-grass", encounter: true, draw: strawGround },
  { name: "dry-grass-front", draw: (tile) => strawTufts(tile, ["front"]) },
  { name: "dead-tree-top", draw: DEAD_TREE.top },
  { name: "dead-tree-base", collides: true, draw: DEAD_TREE.base },
  { name: "well", collides: true, draw: well(clay, PALETTE.clay) },
  { name: "clay-campfire", collides: true, draw: campfire(clay, PALETTE.clay) },
  { name: "clay-sign", collides: true, draw: sign(clay, PALETTE.clay) },
  { name: "clay-palisade", collides: true, draw: palisade(clay, PALETTE.clay) },
  { name: "mud-skull", collides: true, draw: skull(mud, PALETTE.mud) },
  { name: "mud-ribs", collides: true, draw: ribs(mud, PALETTE.mud) },
  { name: "ashen-needles", draw: ashenNeedles },
  { name: "greyfall", draw: greyfall },
  { name: "buried-cycad", collides: true, draw: buriedCycad },
  { name: "fiddleheads", draw: fiddleheads },
  { name: "ash-bands", collides: true, draw: ashBands },
  { name: "net-rack", collides: true, draw: netRack(ashenNeedles, PALETTE.needles) },
  {
    name: "greyfall-boulder",
    collides: true,
    draw: boulder(greyfall, PALETTE.greyfall, GRANITE_STONE),
  },
  { name: "ashen-pine-top", draw: ASHEN_PINE.top },
  { name: "ashen-pine-base", collides: true, draw: ASHEN_PINE.base },
  { name: "black-sand", draw: blackSand },
  { name: "dune-grass", encounter: true, draw: duneGrassGround },
  { name: "dune-grass-front", draw: (tile) => marramTufts(tile, ["front"]) },
  { name: "turtle-tracks", draw: turtleTracks },
  { name: "clutch", collides: true, draw: clutch },
  {
    name: "steam-vent",
    collides: true,
    animation: ["steam-vent", "steam-vent-2"],
    draw: steamVent(0),
  },
  { name: "steam-vent-2", collides: true, draw: steamVent(1) },
  {
    name: "driftwood-wall",
    collides: true,
    draw: driftwoodWall(blackSand, PALETTE.blackSand),
  },
  { name: "black-sand-sign", collides: true, draw: sign(blackSand, PALETTE.blackSand) },
  {
    name: "black-sand-campfire",
    collides: true,
    draw: campfire(blackSand, PALETTE.blackSand),
  },
  {
    name: "black-sand-boulder",
    collides: true,
    draw: boulder(blackSand, PALETTE.blackSand, GREY_STONE),
  },
  { name: "black-sand-tufts", draw: blackSandTufts },
  { name: "driftwood-log", collides: true, draw: driftwoodLog(blackSand, PALETTE.blackSand) },
  { name: "black-sand-rack", collides: true, draw: netRack(blackSand, PALETTE.blackSand) },
  { name: "spiral-stone", collides: true, draw: spiralStone(sand, PALETTE.sand) },
  { name: "grass-skull", collides: true, draw: skull(grass, PALETTE.grass) },
  { name: "grass-ribs", collides: true, draw: ribs(grass, PALETTE.grass) },
  ...GREAT_TREE_TILES,
  { name: "dune", draw: dune },
  {
    name: "desert-scrub",
    encounter: true,
    draw: (tile) => {
      dune(tile);
      shrubs(tile, ["back", "front"], DESERT_SCRUB);
    },
  },
  { name: "desert-scrub-front", draw: (tile) => shrubs(tile, ["front"], DESERT_SCRUB) },
  { name: "dune-trail", draw: duneTrail },
  { name: "salt-crust", draw: saltCrust },
  { name: "sandstone", collides: true, draw: sandstone },
  { name: "sandstone-boulder", collides: true, draw: boulder(dune, PALETTE.dune, SANDSTONE) },
  { name: "ash-palisade", collides: true, draw: palisade(ash, PALETTE.ash) },
  { name: "ash-sign", collides: true, draw: sign(ash, PALETTE.ash) },
  { name: "cinder-campfire", collides: true, draw: campfire(cinder, PALETTE.cinder) },
  { name: "red-tracks", draw: redTracks },
  { name: "stone-heap", collides: true, draw: stoneHeap(redEarth, PALETTE.redEarth) },
  {
    name: "stilts",
    collides: true,
    animation: ["stilts", "stilts-2", "stilts-3"],
    draw: stilts(water(0)),
  },
  { name: "stilts-2", collides: true, draw: stilts(water(1)) },
  { name: "stilts-3", collides: true, draw: stilts(water(2)) },
  { name: "boardwalk", draw: boardwalk },
  { name: "shell-bed", encounter: true, draw: shellBed },
  { name: "sea-cliff", collides: true, draw: seaCliff },
  { name: "sand-driftwood", collides: true, draw: driftwoodLog(sand, PALETTE.sand) },
  { name: "clay-boulder", collides: true, draw: boulder(clay, PALETTE.clay, GREY_STONE) },
  {
    name: "waterfall",
    collides: true,
    animation: ["waterfall", "waterfall-2", "waterfall-3"],
    draw: waterfall(0),
  },
  { name: "waterfall-2", collides: true, draw: waterfall(1) },
  { name: "waterfall-3", collides: true, draw: waterfall(2) },
  { name: "dune-campfire", collides: true, draw: campfire(dune, PALETTE.dune) },
  { name: "dune-sign", collides: true, draw: sign(dune, PALETTE.dune) },
  { name: "salt-skull", collides: true, draw: skull(saltCrust, PALETTE.saltCrust) },
  { name: "salt-ribs", collides: true, draw: ribs(saltCrust, PALETTE.saltCrust) },
  { name: "stone-trunk", collides: true, draw: stoneTrunk(saltCrust, PALETTE.saltCrust) },
  {
    name: "salt-steam-vent",
    collides: true,
    animation: ["salt-steam-vent", "salt-steam-vent-2"],
    draw: saltSteamVent(0),
  },
  { name: "salt-steam-vent-2", collides: true, draw: saltSteamVent(1) },
  { name: "sand-heap", collides: true, draw: stoneHeap(sand, PALETTE.sand) },
  { name: "clay-heap", collides: true, draw: stoneHeap(clay, PALETTE.clay) },
  { name: "chalk-trail", draw: chalkTrail },
  { name: "chalk-cliff", collides: true, draw: chalkCliff },
  ...BLOOM_TREE_TILES,
  { name: "flowers", draw: flowers },
  { name: "needle-sign", collides: true, draw: sign(needles, PALETTE.needles) },
  { name: "needle-heap", collides: true, draw: stoneHeap(needles, PALETTE.needles) },
  { name: "grass-heap", collides: true, draw: stoneHeap(grass, PALETTE.grass) },
  { name: "dune-palisade", collides: true, draw: palisade(dune, PALETTE.dune) },
  { name: "dune-heap", collides: true, draw: stoneHeap(dune, PALETTE.dune) },
  { name: "dune-skull", collides: true, draw: skull(dune, PALETTE.dune) },
  { name: "dune-ribs", collides: true, draw: ribs(dune, PALETTE.dune) },
  { name: "dune-clutch", collides: true, draw: duneClutch },
  { name: "giant-eggs", collides: true, draw: giantEggs(dune, PALETTE.dune, PALETTE.duneDark) },
  { name: "clay-eggs", collides: true, draw: giantEggs(clay, PALETTE.clay, PALETTE.clayDark) },
  ...CRAG_TILES,
  { name: "grey-band", collides: true, draw: greyBand },
  { name: "snow", draw: snow },
  { name: "snow-trail", draw: snowTrail },
  { name: "steppe-grass", encounter: true, draw: steppeGround },
  { name: "snow-pine-top", draw: SNOW_PINE.top },
  { name: "snow-pine-base", collides: true, draw: SNOW_PINE.base },
  { name: "ice-cliff", collides: true, draw: iceCliff },
  { name: "snow-boulder", collides: true, draw: boulder(snow, PALETTE.snowDark, GREY_STONE) },
  { name: "snow-campfire", collides: true, draw: campfire(snow, PALETTE.snowDark) },
  { name: "snow-sign", collides: true, draw: sign(snow, PALETTE.snowDark) },
  { name: "snow-skull", collides: true, draw: skull(snow, PALETTE.snowDark) },
  { name: "snow-ribs", collides: true, draw: ribs(snow, PALETTE.snowDark) },
  ...BONE_HUT_TILES,
  { name: "cave-hands", collides: true, draw: caveHands },
  { name: "cave-herd", collides: true, draw: caveHerd },
  { name: "snow-cave-exit", draw: snowCaveExit },
  { name: "page-stone", collides: true, draw: pageStone },
  { name: "page-fossil", collides: true, draw: pageFossil },
  { name: "sponges", collides: true, draw: sponges },
  { name: "sea-lilies", encounter: true, draw: seaLilies },
  { name: "sand-sign", collides: true, draw: sign(sand, PALETTE.sand) },
  { name: "sand-campfire", collides: true, draw: campfire(sand, PALETTE.sand) },
  { name: "red-campfire", collides: true, draw: campfire(redEarth, PALETTE.redEarth) },
  { name: "first-shoots", encounter: true, draw: firstShootsGround },
  { name: "first-shoots-front", draw: (tile) => firstShoots(tile, ["front"]) },
  { name: "first-tree-top", draw: FIRST_TREE.top },
  { name: "first-tree-base", collides: true, draw: FIRST_TREE.base },
  { name: "scale-tree-top", draw: SCALE_TREE.top },
  { name: "scale-tree-base", collides: true, draw: SCALE_TREE.base },
  { name: "scale-log", collides: true, draw: scaleLog },
  { name: "scale-stump", collides: true, draw: scaleStump },
  { name: "scale-trunk", collides: true, draw: scaleTrunk },
] as const satisfies readonly TileDefinition[];

export type TileName = (typeof TILES)[number]["name"];

export function isTileName(name: string): name is TileName {
  return TILES.some((tile) => tile.name === name);
}

/** The tile of the flowering tree at `row` and `column`, counted from its top-left corner. */
export function bloomTreeTile(row: number, column: number): TileName {
  const name = `bloom-tree-${row}-${column}`;
  if (!isTileName(name)) throw new Error(`The flowering tree has no tile at ${row},${column}`);
  return name;
}

/** The tile of Redcrag's spire at `row` and `column`, counted from its top-left corner. */
export function cragTile(row: number, column: number): TileName {
  const name = `crag-${row}-${column}`;
  if (!isTileName(name)) throw new Error(`The Crag has no tile at ${row},${column}`);
  return name;
}

/** The tile of a bone hut at `row` and `column`, counted from its top-left corner. */
export function boneHutTile(row: number, column: number): TileName {
  const name = `bone-hut-${row}-${column}`;
  if (!isTileName(name)) throw new Error(`A bone hut has no tile at ${row},${column}`);
  return name;
}

/** The tile of the great tree at `row` and `column`, counted from its top-left corner. */
export function greatTreeTile(row: number, column: number): TileName {
  const name = `great-tree-${row}-${column}`;
  if (!isTileName(name)) throw new Error(`The great tree has no tile at ${row},${column}`);
  return name;
}

export function tileIndex(name: string): number {
  const index = TILES.findIndex((tile) => tile.name === name);
  if (index === -1) throw new Error(`Unknown tile: ${name}`);
  return index;
}

export function drawTileset(): PixelImage {
  for (const [name, index] of Object.entries(TILESET.frames)) {
    if (tileIndex(name) !== index) {
      throw new Error(`TILESET.frames["${name}"] is out of sync with the tile order`);
    }
  }
  const rows = Math.ceil(TILES.length / TILESET_COLUMNS);
  const image = new PixelImage(TILESET_COLUMNS * S, rows * S);
  TILES.forEach((definition, index) => {
    const tile = new PixelImage(S, S);
    definition.draw(tile);
    image.blit(tile, (index % TILESET_COLUMNS) * S, Math.floor(index / TILESET_COLUMNS) * S);
  });
  return image;
}
