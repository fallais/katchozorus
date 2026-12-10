import { CHARACTER_LOOKS, type CharacterLook } from "@/content/characters";
import { SPECIES } from "@/content/species";
import { THEMES, type Theme } from "@/content/themes";
import { REGIONS, WORLD } from "@/content/world";
import { findRegion } from "@/domain/world/continent";

/** Relative to the loader's base URL, so the game can be served from a sub-path. */
const BASE = "assets";

export const MAP_IDS: readonly string[] = REGIONS.flatMap((region) => [
  region.mapId,
  ...region.interiors.map((interior) => interior.mapId),
]);

/** The theme of the region a map belongs to, which picks its battle background and music. */
export function themeOf(mapId: string): Theme {
  const region = findRegion(WORLD, mapId);
  if (region === undefined) throw new Error(`Map "${mapId}" is not a region of any continent`);
  return region.theme;
}

export const ASSETS = {
  tileset: { key: "tileset-overworld", url: `${BASE}/tilesets/overworld.png` },
  /** Same image as the tileset, sliced into frames for tiles drawn as sprites. */
  tileFrames: { key: "tileset-frames", url: `${BASE}/tilesets/overworld.png` },
  shadow: { key: "shadow", url: `${BASE}/sprites/shadow.png` },
  light: { key: "light", url: `${BASE}/sprites/light.png` },
  lure: { key: "lure", url: `${BASE}/sprites/lure.png` },
  backdrops: THEMES.map((theme) => ({
    theme,
    key: backdropKey(theme),
    url: `${BASE}/backgrounds/battle-${theme}.png`,
  })),
  worldMaps: WORLD.continents.map((continent) => ({
    key: worldMapKey(continent.id),
    url: `${BASE}/ui/world-maps/${continent.id}.png`,
  })),
  font: { key: "font-pixel-texture", url: `${BASE}/fonts/pixel.png` },
  player: { key: "player", url: `${BASE}/sprites/player.png` },
  characters: CHARACTER_LOOKS.map((look) => ({
    key: characterKey(look),
    url: `${BASE}/sprites/characters/${look}.png`,
  })),
  questMarkers: { key: "quest-markers", url: `${BASE}/sprites/quest-markers.png` },
  restIcon: { key: "rest-icon", url: `${BASE}/sprites/rest-icon.png` },
  gatherSpots: { key: "gather-spots", url: `${BASE}/sprites/gather-spots.png` },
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

export function backdropKey(theme: Theme): string {
  return `battle-${theme}`;
}

export function worldMapKey(continentId: string): string {
  return `world-map-${continentId}`;
}

export function characterKey(look: CharacterLook): string {
  return `character-${look}`;
}

export function creatureKey(speciesId: string): string {
  return `creature-${speciesId}`;
}

/** Phaser's built-in blank texture, for sprites that get their real texture before being shown. */
export const PLACEHOLDER_TEXTURE = "__DEFAULT";
