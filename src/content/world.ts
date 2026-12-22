import { createContinent, createWorld, type Region } from "@/domain/world/continent";
import type { Theme } from "./themes";

export interface ContentRegion extends Region {
  readonly theme: Theme;
}

const region = (definition: ContentRegion): ContentRegion => definition;

/** Side of a continent's grid cells, in tiles: a region covers one or two cells each way. */
const CELL = 44;

const cells = (column: number, row: number, columns: number, rows: number) => ({
  x: column * CELL,
  y: row * CELL,
  width: columns * CELL,
  height: rows * CELL,
});

/**
 * The home continent, where the journey starts: ten cells by three, every one of them a region or
 * a wild. Trails and rivers cross from one region to the next only where listed here; the asset
 * tools draw them to these spots and a test checks the shipped maps against them.
 */
const LAURASIA = createContinent({
  id: "laurasia",
  name: "Laurasia",
  periods: ["jurassic"],
  cellSize: CELL,
  regions: [
    region({
      mapId: "saltreef-coast",
      name: "Saltreef Coast",
      theme: "shore",
      interiors: [],
      ...cells(0, 0, 2, 1),
    }),
    region({
      mapId: "mirefen",
      name: "Mirefen",
      theme: "marsh",
      interiors: [],
      ...cells(2, 0, 2, 1),
    }),
    region({
      mapId: "redcrag-badlands",
      name: "Redcrag Badlands",
      theme: "badlands",
      interiors: [{ mapId: "smoke-road", entrance: { x: 79, y: 0 } }],
      ...cells(4, 0, 2, 1),
    }),
    region({
      mapId: "stillwater-lagoon",
      name: "Stillwater Lagoon",
      theme: "shore",
      interiors: [{ mapId: "page-stair", entrance: { x: 11, y: 3 } }],
      ...cells(6, 0, 2, 1),
    }),
    region({
      mapId: "tidewalk-isle",
      name: "Tidewalk Isle",
      theme: "shore",
      interiors: [],
      ...cells(0, 1, 2, 1),
    }),
    region({
      mapId: "verdant-hollow",
      name: "Verdant Hollow",
      theme: "jungle",
      interiors: [{ mapId: "fernhollow-cave", entrance: { x: 76, y: 78 } }],
      ...cells(2, 1, 2, 2),
    }),
    region({
      mapId: "longneck-plains",
      name: "Longneck Plains",
      theme: "plains",
      interiors: [],
      ...cells(4, 1, 2, 1),
    }),
    region({
      mapId: "greypine-heights",
      name: "Greypine Heights",
      theme: "highland",
      interiors: [],
      ...cells(6, 1, 2, 1),
    }),
    region({
      mapId: "ashmere-woods",
      name: "Ashmere Woods",
      theme: "highland",
      interiors: [],
      ...cells(8, 1, 2, 1),
    }),
    region({
      mapId: "lastwater-basin",
      name: "Lastwater Basin",
      theme: "plains",
      interiors: [],
      ...cells(4, 2, 2, 1),
    }),
    region({
      mapId: "emberstrand",
      name: "Emberstrand",
      theme: "shore",
      interiors: [],
      ...cells(8, 2, 2, 1),
    }),
  ],
  wilds: [
    { id: "northern-peaks", ...cells(8, 0, 2, 1) },
    { id: "southern-sea", ...cells(0, 2, 2, 1) },
    { id: "dry-flats", ...cells(6, 2, 2, 1) },
  ],
  crossings: [
    { kind: "trail", maps: ["saltreef-coast", "mirefen"], at: 22 },
    { kind: "trail", maps: ["saltreef-coast", "tidewalk-isle"], at: 15 },
    { kind: "trail", maps: ["mirefen", "verdant-hollow"], at: 132 },
    { kind: "trail", maps: ["mirefen", "redcrag-badlands"], at: 22 },
    { kind: "trail", maps: ["redcrag-badlands", "longneck-plains"], at: 214 },
    { kind: "trail", maps: ["longneck-plains", "greypine-heights"], at: 71 },
    { kind: "trail", maps: ["longneck-plains", "lastwater-basin"], at: 207 },
    { kind: "trail", maps: ["greypine-heights", "stillwater-lagoon"], at: 309 },
    { kind: "trail", maps: ["greypine-heights", "ashmere-woods"], at: 68 },
    { kind: "trail", maps: ["ashmere-woods", "emberstrand"], at: 402 },
    { kind: "river", maps: ["verdant-hollow", "longneck-plains"], at: 62 },
    { kind: "river", maps: ["longneck-plains", "lastwater-basin"], at: 202 },
    { kind: "river", maps: ["stillwater-lagoon", "greypine-heights"], at: 316 },
    { kind: "river", maps: ["greypine-heights", "dry-flats"], at: 312 },
    { kind: "river", maps: ["ashmere-woods", "emberstrand"], at: 413 },
  ],
});

/**
 * The older land beyond the Smoke Road, eight cells by three: the way in comes out at Cinder Gate,
 * with the Tethys to the east and the world ocean to the west.
 */
const PANGAEA = createContinent({
  id: "pangaea",
  name: "Pangaea",
  periods: ["permian", "triassic"],
  cellSize: CELL,
  regions: [
    region({
      mapId: "fernwall-highlands",
      name: "Fernwall Highlands",
      theme: "highland",
      interiors: [{ mapId: "first-wall", entrance: { x: 44, y: 8 } }],
      ...cells(0, 0, 2, 1),
    }),
    region({
      mapId: "dry-heart",
      name: "The Dry Heart",
      theme: "desert",
      interiors: [],
      ...cells(2, 0, 2, 1),
    }),
    region({
      mapId: "monsoon-fens",
      name: "Monsoon Fens",
      theme: "marsh",
      interiors: [],
      ...cells(4, 0, 2, 1),
    }),
    region({
      mapId: "tethys-shallows",
      name: "Tethys Shallows",
      theme: "shore",
      interiors: [],
      ...cells(6, 0, 2, 1),
    }),
    region({
      mapId: "panthalassa-reach",
      name: "Panthalassa Reach",
      theme: "shore",
      interiors: [{ mapId: "stepping-isles", entrance: { x: 0, y: 34 } }],
      ...cells(0, 1, 2, 1),
    }),
    region({
      mapId: "cinder-gate",
      name: "Cinder Gate",
      theme: "badlands",
      interiors: [{ mapId: "painted-hollow", entrance: { x: 43, y: 53 } }],
      ...cells(2, 1, 2, 2),
    }),
    region({
      mapId: "redbed-flats",
      name: "Redbed Flats",
      theme: "plains",
      interiors: [],
      ...cells(4, 1, 2, 1),
    }),
  ],
  wilds: [
    { id: "panthalassa", ...cells(0, 2, 2, 1) },
    { id: "salt-pans", ...cells(4, 2, 2, 1) },
    { id: "tethys-sea", ...cells(6, 1, 2, 2) },
  ],
  crossings: [
    { kind: "trail", maps: ["cinder-gate", "redbed-flats"], at: 70 },
    { kind: "trail", maps: ["cinder-gate", "panthalassa-reach"], at: 64 },
    { kind: "trail", maps: ["cinder-gate", "dry-heart"], at: 140 },
    { kind: "trail", maps: ["redbed-flats", "monsoon-fens"], at: 230 },
    { kind: "trail", maps: ["monsoon-fens", "tethys-shallows"], at: 24 },
    { kind: "trail", maps: ["dry-heart", "fernwall-highlands"], at: 20 },
    { kind: "trail", maps: ["fernwall-highlands", "panthalassa-reach"], at: 30 },
    { kind: "river", maps: ["redbed-flats", "salt-pans"], at: 210 },
    { kind: "river", maps: ["panthalassa-reach", "panthalassa"], at: 50 },
  ],
});

/**
 * The younger land at the end of the First Wall's second line, eight cells by three: the way in
 * comes over the Stepping Isles to the Chalk Coast, and one great river runs from the far west to
 * the sea there.
 */
const LARAMIDIA = createContinent({
  id: "laramidia",
  name: "Laramidia",
  periods: ["cretaceous"],
  cellSize: CELL,
  regions: [
    region({
      mapId: "hornfield",
      name: "Hornfield",
      theme: "plains",
      interiors: [],
      ...cells(0, 0, 2, 1),
    }),
    region({
      mapId: "longnight-forest",
      name: "Longnight Forest",
      theme: "highland",
      interiors: [],
      ...cells(2, 0, 2, 1),
    }),
    region({
      mapId: "wealdwood",
      name: "Wealdwood",
      theme: "jungle",
      interiors: [],
      ...cells(4, 0, 2, 2),
    }),
    region({
      mapId: "flaming-cliffs",
      name: "Flaming Cliffs",
      theme: "desert",
      interiors: [],
      ...cells(0, 1, 2, 1),
    }),
    region({
      mapId: "greatriver",
      name: "Greatriver",
      theme: "marsh",
      interiors: [],
      ...cells(2, 1, 2, 1),
    }),
    region({
      mapId: "chalk-coast",
      name: "Chalk Coast",
      theme: "shore",
      interiors: [],
      ...cells(6, 1, 2, 1),
    }),
    region({
      mapId: "titan-plains",
      name: "Titan Plains",
      theme: "plains",
      interiors: [{ mapId: "grey-band", entrance: { x: 84, y: 35 } }],
      ...cells(2, 2, 2, 1),
    }),
  ],
  wilds: [
    { id: "northern-seaway", ...cells(6, 0, 2, 1) },
    { id: "sand-sea", ...cells(0, 2, 2, 1) },
    { id: "southern-seaway", ...cells(4, 2, 4, 1) },
  ],
  crossings: [
    { kind: "trail", maps: ["chalk-coast", "wealdwood"], at: 62 },
    { kind: "trail", maps: ["wealdwood", "longnight-forest"], at: 22 },
    { kind: "trail", maps: ["wealdwood", "greatriver"], at: 66 },
    { kind: "trail", maps: ["longnight-forest", "hornfield"], at: 26 },
    { kind: "trail", maps: ["hornfield", "flaming-cliffs"], at: 40 },
    { kind: "trail", maps: ["flaming-cliffs", "greatriver"], at: 66 },
    { kind: "trail", maps: ["greatriver", "titan-plains"], at: 124 },
    { kind: "river", maps: ["longnight-forest", "greatriver"], at: 108 },
    { kind: "river", maps: ["greatriver", "wealdwood"], at: 76 },
    { kind: "river", maps: ["wealdwood", "chalk-coast"], at: 74 },
  ],
});

/**
 * The land after the giants, past the band of grey clay that lies over the last of their bones:
 * from the hot swamps the first big beasts grew up in, north over the grass, to the edge of the ice.
 */
const BERINGIA = createContinent({
  id: "beringia",
  name: "Beringia",
  periods: ["paleocene", "eocene", "oligocene", "miocene", "pliocene", "pleistocene"],
  cellSize: CELL,
  regions: [
    region({
      mapId: "mammoth-steppe",
      name: "Mammoth Steppe",
      theme: "tundra",
      interiors: [{ mapId: "cave-of-hands", entrance: { x: 74, y: 7 } }],
      ...cells(2, 0, 2, 1),
    }),
    region({
      mapId: "longgrass",
      name: "The Longgrass",
      theme: "plains",
      interiors: [],
      ...cells(1, 1, 2, 1),
    }),
    region({
      mapId: "coalwater",
      name: "Coalwater",
      theme: "marsh",
      interiors: [],
      ...cells(0, 2, 2, 1),
    }),
  ],
  wilds: [
    { id: "ice-sheet", ...cells(0, 0, 2, 1) },
    { id: "far-woods", ...cells(0, 1, 1, 1) },
    { id: "dust-hills", ...cells(3, 1, 1, 1) },
    { id: "whale-sea", ...cells(2, 2, 2, 1) },
  ],
  crossings: [
    { kind: "trail", maps: ["coalwater", "longgrass"], at: 60 },
    { kind: "trail", maps: ["longgrass", "mammoth-steppe"], at: 116 },
    { kind: "river", maps: ["mammoth-steppe", "longgrass"], at: 96 },
    { kind: "river", maps: ["longgrass", "coalwater"], at: 78 },
    { kind: "river", maps: ["coalwater", "whale-sea"], at: 118 },
  ],
});

/**
 * The oldest continent, under all the others: four cells by two, reached down through the page stone
 * below Stillwater's reef. The player walks it from the sea where animals began to the first forests.
 */
const LAURUSSIA = createContinent({
  id: "laurussia",
  name: "Laurussia",
  periods: ["cambrian", "ordovician", "silurian", "devonian", "carboniferous"],
  cellSize: CELL,
  regions: [
    region({
      mapId: "first-sea",
      name: "The First Sea",
      theme: "shore",
      interiors: [],
      ...cells(0, 0, 2, 1),
    }),
    region({
      mapId: "old-red-shore",
      name: "Old Red Shore",
      theme: "badlands",
      interiors: [],
      ...cells(2, 0, 2, 1),
    }),
    region({
      mapId: "scale-forest",
      name: "The Scale Forest",
      theme: "marsh",
      interiors: [],
      ...cells(2, 1, 2, 1),
    }),
  ],
  wilds: [{ id: "iapetus-sea", ...cells(0, 1, 2, 1) }],
  crossings: [
    { kind: "trail", maps: ["first-sea", "old-red-shore"], at: 22 },
    { kind: "trail", maps: ["old-red-shore", "scale-forest"], at: 148 },
  ],
});

export const WORLD = createWorld([LAURASIA, PANGAEA, LARAMIDIA, BERINGIA, LAURUSSIA]);

export const REGIONS: readonly ContentRegion[] = WORLD.continents.flatMap(
  (continent) => continent.regions,
);
