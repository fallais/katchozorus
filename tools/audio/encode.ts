import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { MUSIC_TRACKS } from "../../src/content/music";
import { encodeArgs, measureArgs, parseMeasurement } from "./ffmpeg";
import { encodeEffects } from "./effects";
import { MUSIC_RECIPES, type MusicRecipe } from "./recipes";
import { fetchPinned, ffmpeg } from "./run";

const cache = resolve(process.cwd(), ".cache/audio");
const output = resolve(process.cwd(), "public/assets/audio/music");

function original(id: string, recipe: MusicRecipe): Promise<string> {
  return fetchPinned(id, recipe.download, recipe.sha256, join(cache, `${id}.source`));
}

async function encodeMusic(): Promise<void> {
  mkdirSync(output, { recursive: true });
  for (const { id } of MUSIC_TRACKS) {
    const recipe = MUSIC_RECIPES[id];
    const source = await original(id, recipe);
    const measured = parseMeasurement(await ffmpeg(measureArgs(source, recipe)));
    const target = join(output, `${id}.webm`);
    await ffmpeg(encodeArgs(source, recipe, measured, target));
    console.warn(`Encoded ${target} (original at ${measured.input_i} LUFS)`);
  }
}

/** `--effects` skips the music, which takes far longer to encode. */
async function encodeAll(): Promise<void> {
  mkdirSync(cache, { recursive: true });
  if (!process.argv.includes("--effects")) await encodeMusic();
  await encodeEffects(cache);
}

encodeAll().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
