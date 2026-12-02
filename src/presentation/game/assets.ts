import { SPECIES } from "@/content/species";
import { BACKDROPS, type Backdrop } from "./battle/backdrops";

const BASE = "/assets";

export const MAP_IDS = ["verdant-hollow", "mirefen", "saltreef-coast", "redcrag-badlands"] as const;
export type MapId = (typeof MAP_IDS)[number];

const MAP_BACKDROPS: Readonly<Record<MapId, Backdrop>> = {
  "verdant-hollow": "jungle",
  mirefen: "marsh",
  "saltreef-coast": "shore",
  "redcrag-badlands": "badlands",
};

/** The battle background for fights that start on a map. */
export function backdropFor(mapId: string): Backdrop {
  const backdrop = MAP_IDS.find((id) => id === mapId);
  if (backdrop === undefined) throw new Error(`No battle backdrop for map "${mapId}"`);
  return MAP_BACKDROPS[backdrop];
}

export const ASSETS = {
  tileset: { key: "tileset-overworld", url: `${BASE}/tilesets/overworld.png` },
  /** Same image as the tileset, sliced into frames for tiles drawn as sprites. */
  tileFrames: { key: "tileset-frames", url: `${BASE}/tilesets/overworld.png` },
  shadow: { key: "shadow", url: `${BASE}/sprites/shadow.png` },
  lure: { key: "lure", url: `${BASE}/sprites/lure.png` },
  backdrops: BACKDROPS.map((backdrop) => ({
    backdrop,
    key: backdropKey(backdrop),
    url: `${BASE}/backgrounds/battle-${backdrop}.png`,
  })),
  worldMap: { key: "world-map", url: `${BASE}/ui/world-map.png` },
  font: { key: "font-pixel-texture", url: `${BASE}/fonts/pixel.png` },
  player: { key: "player", url: `${BASE}/sprites/player.png` },
  maps: MAP_IDS.map((id) => ({ id, key: mapKey(id), url: `${BASE}/maps/${id}.tmj` })),
  creatures: SPECIES.map((species) => ({
    id: species.id,
    key: creatureKey(species.id),
    url: `${BASE}/sprites/creatures/${species.id}.png`,
  })),
} as const;

export function mapKey(id: string): string {
  return `map-${id}`;
}

export function backdropKey(backdrop: Backdrop): string {
  return `battle-${backdrop}`;
}

export function creatureKey(speciesId: string): string {
  return `creature-${speciesId}`;
}

/** Phaser's built-in blank texture, for sprites that get their real texture before being shown. */
export const PLACEHOLDER_TEXTURE = "__DEFAULT";
