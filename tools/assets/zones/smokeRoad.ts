import type { TileName } from "../tileset";
import type { ZoneBlueprint } from "./zone";

/**
 * The road through the smoke, walked from the bottom, laid out to follow Ysa's grandmother's song:
 * past the bones, seven steaming holes, and the red stone beside the last of them.
 *
 * `#` rock, `.` ash, `,` the trail, `r` red earth, `V` a steaming hole, `B` the bones, `K` a skull,
 * `S` the red stone, `E` the way back to Redcrag and `N` the way on to Cinder Gate.
 */
const LAYOUT = [
  "######N######",
  "#####.,.#####",
  "####..,..####",
  "###..V,S..###",
  "###...,...###",
  "##....,..V.##",
  "##....,,...##",
  "###.V..,..###",
  "###....,...##",
  "##.....,.V.##",
  "##.....,....#",
  "###V..,,...##",
  "###...,.....#",
  "##....,..V.##",
  "##....,,...##",
  "###V...,..###",
  "###....,...##",
  "##.....,...##",
  "##..rr,rr..##",
  "###.rB,rr.###",
  "###.rr,Kr.###",
  "####r.,.r####",
  "#####.,.#####",
  "######E######",
] as const;

const CELLS: Readonly<Record<string, TileName>> = {
  "#": "rock-wall",
  ".": "ash",
  ",": "cinder",
  r: "red-earth",
  V: "steam-vent",
  B: "ribs",
  K: "skull",
  S: "red-boulder",
  E: "cinder",
  N: "cinder",
};

function find(char: string): { readonly x: number; readonly y: number } {
  const y = LAYOUT.findIndex((row) => row.includes(char));
  const row = LAYOUT[y];
  if (row === undefined) throw new Error(`The Smoke Road has no "${char}"`);
  return { x: row.indexOf(char), y };
}

function tiles(): TileName[][] {
  return LAYOUT.map((row) =>
    [...row].map((char): TileName => {
      const tile = CELLS[char];
      if (tile === undefined) throw new Error(`The Smoke Road has an unknown cell "${char}"`);
      return tile;
    }),
  );
}

export const SMOKE_ROAD_ID = "smoke-road";

/** The way from Redcrag's Smoking Rift to Pangaea, through smoke that turns the unwary round. */
export function smokeRoad(): ZoneBlueprint {
  const back = find("E");
  const on = find("N");
  const bones = find("B");
  const stone = find("S");
  return {
    id: SMOKE_ROAD_ID,
    name: "The Smoke Road",
    ground: "ash",
    tiles: tiles(),
    spawns: [
      { name: "from-redcrag-badlands", x: back.x, y: back.y - 1, facing: "up" },
      { name: "from-cinder-gate", x: on.x, y: on.y + 1, facing: "down" },
    ],
    warps: [
      {
        ...back,
        width: 1,
        height: 1,
        targetMap: "redcrag-badlands",
        targetSpawn: "from-smoke-road",
      },
      { ...on, width: 1, height: 1, targetMap: "cinder-gate", targetSpawn: "from-smoke-road" },
    ],
    signs: [
      { ...bones, textKey: "smoke-road.bones" },
      { ...stone, textKey: "smoke-road.stone" },
    ],
    rests: [],
    characters: [],
    areas: [],
  };
}
