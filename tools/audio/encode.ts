import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { MUSIC_TRACKS } from "../../src/content/music";
import { encodeArgs, measureArgs, parseMeasurement } from "./ffmpeg";
import { MUSIC_RECIPES, type MusicRecipe } from "./recipes";

const cache = resolve(process.cwd(), ".cache/audio");
const output = resolve(process.cwd(), "public/assets/audio/music");

const sha256 = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");

/** Downloads once, then reuses the cached original as long as it still matches its pinned hash. */
async function original(id: string, recipe: MusicRecipe): Promise<string> {
  const path = join(cache, `${id}.source`);
  if (existsSync(path) && sha256(readFileSync(path)) === recipe.sha256) return path;
  const response = await fetch(recipe.download);
  if (!response.ok) throw new Error(`${id}: download failed with HTTP ${response.status}`);
  const data = new Uint8Array(await response.arrayBuffer());
  const hash = sha256(data);
  if (hash !== recipe.sha256) {
    throw new Error(
      `${id}: the published file changed (sha256 ${hash}); listen to it, then pin it`,
    );
  }
  writeFileSync(path, data);
  return path;
}

function ffmpeg(args: readonly string[]): Promise<string> {
  return new Promise((done, fail) => {
    const child = spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "pipe"] });
    let log = "";
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk: string) => {
      log += chunk;
    });
    child.on("error", fail);
    child.on("close", (code) => {
      if (code === 0) done(log);
      else fail(new Error(`ffmpeg exited with code ${code}:\n${log.slice(-2000)}`));
    });
  });
}

async function encodeAll(): Promise<void> {
  mkdirSync(cache, { recursive: true });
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

encodeAll().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
