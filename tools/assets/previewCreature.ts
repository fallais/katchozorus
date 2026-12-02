/**
 * Renders one creature's growth stages, enlarged on a light background, for checking art while
 * drawing it. Usage: tsx tools/assets/previewCreature.ts <art file> <out.png> <type> [type]
 */
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { CREATURE_TYPES, type CreatureType } from "../../src/domain/creature/creatureType";
import { hex, PixelImage } from "./pixelImage";
import type { CreatureArt } from "./creatures/painter";
import { artColors, drawCreatureSheet } from "./creatures/sheets";

const ZOOM = 3;
const BACKGROUND = hex("#f4f0e2");
const GROUND = hex("#d9cfae");

const isType = (value: string): value is CreatureType =>
  (CREATURE_TYPES as readonly string[]).includes(value);

const isArt = (value: unknown): value is CreatureArt =>
  typeof value === "object" &&
  value !== null &&
  "draw" in value &&
  typeof value.draw === "function";

async function main(): Promise<void> {
  const [artPath, outPath, ...typeArgs] = process.argv.slice(2);
  if (artPath === undefined || outPath === undefined) {
    throw new Error("Usage: previewCreature.ts <art file> <out.png> <type> [type]");
  }
  const types = typeArgs.filter(isType);
  const exports: Record<string, unknown> = await import(pathToFileURL(resolve(artPath)).href);
  const art = Object.values(exports).find(isArt);
  if (art === undefined) throw new Error(`${artPath} exports no CreatureArt`);

  const sheet = drawCreatureSheet(art, artColors(art, types), 1);
  const preview = new PixelImage(sheet.width * ZOOM, sheet.height * ZOOM);
  const groundY = Math.round((sheet.height * 60) / 64) * ZOOM;
  for (let y = 0; y < preview.height; y += 1) {
    for (let x = 0; x < preview.width; x += 1) {
      const pixel = sheet.get(Math.floor(x / ZOOM), Math.floor(y / ZOOM));
      preview.set(x, y, pixel ?? (y >= groundY ? GROUND : BACKGROUND));
    }
  }
  preview.save(resolve(outPath));
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
