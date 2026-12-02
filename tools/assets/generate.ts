import { join, resolve } from "node:path";
import { BACKDROPS } from "../../src/presentation/game/battle/backdrops";
import { drawBattleBackdrop, drawLure } from "./battle";
import { drawCreatureSheets } from "./creatures/sheets";
import { drawFont } from "./font";
import { writeMaps } from "./maps";
import { drawPlayerSheet, drawShadow } from "./player";
import { drawTileset } from "./tileset";
import { drawWorldMap } from "./worldMap";

const root = resolve(process.cwd(), "public/assets");
const overwriteMaps = process.argv.includes("--overwrite-maps");

drawTileset().save(join(root, "tilesets/overworld.png"));
drawFont().save(join(root, "fonts/pixel.png"));
drawPlayerSheet().save(join(root, "sprites/player.png"));
drawShadow().save(join(root, "sprites/shadow.png"));
drawLure().save(join(root, "sprites/lure.png"));
for (const backdrop of BACKDROPS) {
  drawBattleBackdrop(backdrop).save(join(root, `backgrounds/battle-${backdrop}.png`));
}
for (const [id, sheet] of drawCreatureSheets())
  sheet.save(join(root, `sprites/creatures/${id}.png`));

const maps = writeMaps(join(root, "maps"), overwriteMaps);
console.warn(
  maps.length > 0 ? `Wrote maps:\n  ${maps.join("\n  ")}` : "Maps exist; left untouched.",
);

// Painted from the maps on disk, so it is drawn after they are written.
drawWorldMap(join(root, "maps")).save(join(root, "ui/world-map.png"));
