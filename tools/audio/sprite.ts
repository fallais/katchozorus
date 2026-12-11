import type { SoundCue } from "../../src/content/soundEffects";

export const SPRITE_SAMPLE_RATE = 48_000;
/** Silence between sounds, so a cue that starts a little late never catches its neighbour's tail. */
export const SPRITE_GAP_SAMPLES = SPRITE_SAMPLE_RATE / 10;

/** Places sounds one after another with a gap between each, in seconds. */
export function layoutSprite<Id extends string>(
  lengths: readonly (readonly [Id, number])[],
): (readonly [Id, SoundCue])[] {
  let at = 0;
  return lengths.map(([id, samples]) => {
    const cue = { start: at / SPRITE_SAMPLE_RATE, duration: samples / SPRITE_SAMPLE_RATE };
    at += samples + SPRITE_GAP_SAMPLES;
    return [id, cue] as const;
  });
}

/** The sprite's cue table as a TypeScript module, so the game knows each cue at build time. */
export function spriteModule(cues: readonly (readonly [string, SoundCue])[]): string {
  const seconds = (value: number): number => Math.round(value * 10_000) / 10_000;
  const rows = cues.map(
    ([id, { start, duration }]) =>
      `  ${id}: { start: ${seconds(start)}, duration: ${seconds(duration)} },`,
  );
  return [
    "// Written by `pnpm audio`; edit tools/audio/effectRecipes.ts instead.",
    'import type { SoundCue, SoundEffectId } from "./soundEffects";',
    "",
    "export const SOUND_SPRITE: Readonly<Record<SoundEffectId, SoundCue>> = {",
    ...rows,
    "};",
    "",
  ].join("\n");
}

const FULL_SCALE = 32_767;

/** Scales 16-bit samples so their loudest one peaks at `peakDb` below full scale. */
export function levelToPeak(samples: Int16Array, peakDb: number): Int16Array {
  let peak = 0;
  for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
  if (peak === 0) return samples;
  const gain = (FULL_SCALE * 10 ** (peakDb / 20)) / peak;
  return samples.map((sample) =>
    Math.max(-FULL_SCALE, Math.min(FULL_SCALE, Math.round(sample * gain))),
  );
}
