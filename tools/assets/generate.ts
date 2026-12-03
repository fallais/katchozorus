import { join, resolve } from "node:path";
import { THEMES } from "../../src/content/themes";
import { WORLD } from "../../src/content/world";
import { drawBattleBackdrop, drawLure } from "./battle";
import { drawCreatureSheets } from "./creatures/sheets";
import { drawFont } from "./font";
import { writeMaps } from "./maps";
import { drawLight, drawPlayerSheet, drawShadow } from "./player";
import { drawTileset } from "./tileset";
import { drawWorldMap } from "./worldMap";

const root = resolve(process.cwd(), "public/assets");
const overwriteMaps = process.argv.includes("--overwrite-maps");

drawTileset().save(join(root, "tilesets/overworld.png"));
drawFont().save(join(root, "fonts/pixel.png"));
drawPlayerSheet().save(join(root, "sprites/player.png"));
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
}
