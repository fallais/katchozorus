import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SOUND_EFFECTS, type SoundEffectId } from "../../src/content/soundEffects";
import { EFFECT_ARCHIVES, EFFECT_RECIPES } from "./effectRecipes";
import { ffmpeg, fetchPinned, run } from "./run";
import {
  layoutSprite,
  levelToPeak,
  SPRITE_GAP_SAMPLES,
  SPRITE_SAMPLE_RATE,
  spriteModule,
} from "./sprite";

const SPRITE = resolve(process.cwd(), "public/assets/audio/effects.webm");
const CUES = resolve(process.cwd(), "src/content/soundSprite.ts");
const EFFECTS_BITRATE = "64k";

async function unpack(cache: string, archive: keyof typeof EFFECT_ARCHIVES): Promise<string> {
  const { download, sha256 } = EFFECT_ARCHIVES[archive];
  const zip = await fetchPinned(archive, download, sha256, join(cache, `${archive}.zip`));
  const folder = join(cache, archive);
  await run("unzip", ["-q", "-o", zip, "-d", folder]);
  return folder;
}

/** Decodes to mono 16-bit samples at the sprite's rate. */
async function samples(file: string): Promise<Int16Array> {
  const { out } = await run("ffmpeg", [
    "-hide_banner",
    "-i",
    file,
    "-ac",
    "1",
    "-ar",
    String(SPRITE_SAMPLE_RATE),
    "-f",
    "s16le",
    "-",
  ]);
  return new Int16Array(out.buffer, out.byteOffset, out.byteLength / 2);
}

/** Levels every sound, lays them end to end in one mono Opus file, and writes where each one sits. */
export async function encodeEffects(cache: string): Promise<void> {
  const folders = new Map<string, string>();
  const sounds: (readonly [SoundEffectId, Int16Array])[] = [];
  for (const id of SOUND_EFFECTS) {
    const { archive, file, peakDb } = EFFECT_RECIPES[id];
    const folder = folders.get(archive) ?? (await unpack(cache, archive));
    folders.set(archive, folder);
    sounds.push([id, levelToPeak(await samples(join(folder, file)), peakDb)]);
  }
  const cues = layoutSprite(sounds.map(([id, sound]) => [id, sound.length] as const));
  const gap = new Int16Array(SPRITE_GAP_SAMPLES);
  const bytes = (sound: Int16Array): Buffer =>
    Buffer.from(sound.buffer, sound.byteOffset, sound.byteLength);
  const pcm = join(cache, "effects.pcm");
  writeFileSync(pcm, Buffer.concat(sounds.flatMap(([, sound]) => [bytes(sound), bytes(gap)])));
  await ffmpeg([
    "-hide_banner",
    "-f",
    "s16le",
    "-ar",
    String(SPRITE_SAMPLE_RATE),
    "-ac",
    "1",
    "-i",
    pcm,
    "-c:a",
    "libopus",
    "-b:a",
    EFFECTS_BITRATE,
    "-application",
    "audio",
    "-map_metadata",
    "-1",
    "-fflags",
    "+bitexact",
    "-f",
    "webm",
    "-y",
    SPRITE,
  ]);
  writeFileSync(CUES, spriteModule(cues));
  console.warn(`Encoded ${SPRITE} with ${cues.length} sounds`);
}
