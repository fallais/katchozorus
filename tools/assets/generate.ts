import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CHARACTER_LOOKS } from "../../src/content/characters";
import { THEMES } from "../../src/content/themes";
import { WORLD } from "../../src/content/world";
import { drawBattleBackdrop, drawLure } from "./battle";
import { CHARACTER_OUTFITS } from "./characters";
import { drawCreatureSheets } from "./creatures/sheets";
import { drawFavicon, icoOf, scaled } from "./favicon";
import { drawFont } from "./font";
import { drawGatherSpots } from "./gatherSpots";
import { writeMaps } from "./maps";
import { drawQuestMarkers } from "./questMarkers";
import { drawRestIcon } from "./restIcon";
import { drawLight, drawPersonSheet, drawPlayerSheet, drawShadow } from "./player";
import { drawTileset } from "./tileset";
import { drawWorldMap } from "./worldMap";
import { WORLD_SVG_DIRECTORY, worldSvgPath } from "./worldMapPaths";
import { drawWorldMapSvg } from "./worldMapSvg";

const root = resolve(process.cwd(), "public/assets");
// Next serves these app-directory files as the site's icons and links them in every page.
const app = resolve(process.cwd(), "src/app");
const overwriteMaps = process.argv.includes("--overwrite-maps");

const favicon = drawFavicon();
writeFileSync(join(app, "favicon.ico"), icoOf([1, 2, 3].map((factor) => scaled(favicon, factor))));
scaled(favicon, 12).save(join(app, "icon.png"));
scaled(favicon, 11, 180).save(join(app, "apple-icon.png"));

drawTileset().save(join(root, "tilesets/overworld.png"));
drawFont().save(join(root, "fonts/pixel.png"));
drawPlayerSheet().save(join(root, "sprites/player.png"));
for (const look of CHARACTER_LOOKS) {
  drawPersonSheet(CHARACTER_OUTFITS[look]).save(join(root, `sprites/characters/${look}.png`));
}
drawQuestMarkers().save(join(root, "sprites/quest-markers.png"));
drawRestIcon().save(join(root, "sprites/rest-icon.png"));
drawGatherSpots().save(join(root, "sprites/gather-spots.png"));
drawShadow().save(join(root, "sprites/shadow.png"));
drawLight().save(join(root, "sprites/light.png"));
drawLure().save(join(root, "sprites/lure.png"));
for (const theme of THEMES) {
  drawBattleBackdrop(theme).save(join(root, `backgrounds/battle-${theme}.png`));
}
for (const [id, sheet] of drawCreatureSheets())
  sheet.save(join(root, `sprites/creatures/${id}.png`));

const maps = writeMaps(join(root, "maps"), overwriteMaps);
console.warn(
  maps.length > 0 ? `Wrote maps:\n  ${maps.join("\n  ")}` : "Maps exist; left untouched.",
);

// Painted from the maps on disk, so it is drawn after they are written.
for (const continent of WORLD.continents) {
  drawWorldMap(join(root, "maps"), continent).save(join(root, `ui/world-maps/${continent.id}.png`));
  mkdirSync(WORLD_SVG_DIRECTORY, { recursive: true });
  writeFileSync(worldSvgPath(continent.id), drawWorldMapSvg(join(root, "maps"), continent));
}
