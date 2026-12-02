import { SPECIES } from "@/content/species";

const BASE = "/assets";

export const MAP_IDS = [
  "fernhollow",
  "route-1",
  "route-2",
  "mossbank",
  "route-3",
  "route-4",
] as const;
export type MapId = (typeof MAP_IDS)[number];

export const ASSETS = {
  tileset: { key: "tileset-overworld", url: `${BASE}/tilesets/overworld.png` },
  /** Same image as the tileset, sliced into frames for tiles drawn as sprites. */
  tileFrames: { key: "tileset-frames", url: `${BASE}/tilesets/overworld.png` },
  shadow: { key: "shadow", url: `${BASE}/sprites/shadow.png` },
  lure: { key: "lure", url: `${BASE}/sprites/lure.png` },
  battleMeadow: { key: "battle-meadow", url: `${BASE}/backgrounds/battle-meadow.png` },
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

export function creatureKey(speciesId: string): string {
  return `creature-${speciesId}`;
}

/** Phaser's built-in blank texture, for sprites that get their real texture before being shown. */
export const PLACEHOLDER_TEXTURE = "__DEFAULT";
