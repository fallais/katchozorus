import { GATHER_NODES } from "@/content/gatherNodes";
import { GROWTH_STAGES } from "@/domain/creature/species";
import { DIRECTIONS } from "@/domain/world/direction";

/** Shared by the asset generator and the game so sprite sheets and frame lookups always agree. */
export const PLAYER_SHEET = {
  frameWidth: 32,
  frameHeight: 48,
  directions: DIRECTIONS,
  framesPerDirection: 3,
} as const;

export const QUEST_MARKER_SHEET = {
  frameWidth: 14,
  frameHeight: 17,
  frames: { offer: 0, ready: 1, pending: 2 },
} as const;

export type QuestMarker = keyof typeof QUEST_MARKER_SHEET.frames;

/** Floats over the places the team can rest. */
export const REST_ICON = { width: 18, height: 11 } as const;

/**
 * Gathering spots, two frames per kind of spot in content order: ready to gather, then picked
 * over while it regrows. Spots stand on their tile, drawn over whatever ground is there. The last
 * frame is the glint that twinkles over spots ready to gather.
 */
export const GATHER_SPOT_SHEET = {
  frameSize: 32,
  nodes: GATHER_NODES.map((node): string => node.id),
  glintFrame: GATHER_NODES.length * 2,
} as const;

export function gatherSpotFrame(nodeId: string, ready: boolean): number {
  const index = GATHER_SPOT_SHEET.nodes.indexOf(nodeId);
  if (index < 0) throw new Error(`No sprite for gathering spot "${nodeId}"`);
  return index * 2 + (ready ? 0 : 1);
}

/** A round light, drawn once and scaled to each light's reach. */
export const LIGHT_SPRITE = { radius: 64 } as const;

export const CREATURE_SHEET = {
  frameSize: 128,
  /** Creatures are drawn facing left, standing on this row of their frame. */
  feetRow: 120,
  stages: GROWTH_STAGES,
} as const;

/** Tile indices the game looks up by name; the generator verifies them against its tile order. */
const TILE_FRAMES = {
  "fern-thicket": 2,
  "fern-thicket-front": 18,
  shallows: 20,
  "shallows-front": 21,
  reeds: 23,
  "reeds-front": 24,
  "ash-scrub": 27,
  "ash-scrub-front": 28,
  "dry-brush": 36,
  "dry-brush-front": 37,
  campfire: 42,
  torch: 57,
  "cave-exit": 60,
  bracken: 62,
  "bracken-front": 63,
  "dry-grass": 79,
  "dry-grass-front": 80,
  "dune-grass": 99,
  "dune-grass-front": 100,
  "desert-scrub": 146,
  "desert-scrub-front": 147,
  "shell-bed": 161,
  "steppe-grass": 248,
  "snow-cave-exit": 274,
  "sea-lilies": 278,
  "first-shoots": 282,
  "first-shoots-front": 283,
} as const;

export type TileFrameName = keyof typeof TILE_FRAMES;

export const TILESET = {
  name: "overworld",
  tileSize: 32,
  columns: 8,
  frames: TILE_FRAMES,
  /** Ground tiles an actor wades into, and the tile drawn over its legs while it stands there. */
  legCovers: [
    { ground: "fern-thicket", cover: "fern-thicket-front" },
    { ground: "shallows", cover: "shallows-front" },
    { ground: "reeds", cover: "reeds-front" },
    { ground: "ash-scrub", cover: "ash-scrub-front" },
    { ground: "dry-brush", cover: "dry-brush-front" },
    { ground: "bracken", cover: "bracken-front" },
    { ground: "dry-grass", cover: "dry-grass-front" },
    { ground: "dune-grass", cover: "dune-grass-front" },
    { ground: "desert-scrub", cover: "desert-scrub-front" },
    { ground: "shell-bed", cover: "shallows-front" },
    { ground: "steppe-grass", cover: "dry-grass-front" },
    { ground: "sea-lilies", cover: "shallows-front" },
    { ground: "first-shoots", cover: "first-shoots-front" },
  ] satisfies readonly { ground: TileFrameName; cover: TileFrameName }[],
} as const;
