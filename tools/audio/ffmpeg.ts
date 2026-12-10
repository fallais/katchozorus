import { z } from "zod";
import type { MusicRecipe } from "./recipes";

/** Every track is brought to the same loudness so switching lands never jumps in volume. */
export const LOUDNESS = { integrated: -24, truePeak: -1.5, range: 11 } as const;
export const MUSIC_BITRATE = "48k";

const measurementSchema = z.object({
  input_i: z.string(),
  input_tp: z.string(),
  input_lra: z.string(),
  input_thresh: z.string(),
  target_offset: z.string(),
});

export type LoudnessMeasurement = z.infer<typeof measurementSchema>;

function shapingFilters(recipe: MusicRecipe): string[] {
  const start = recipe.start ?? 0;
  const filters: string[] = [];
  if (recipe.start !== undefined || recipe.end !== undefined) {
    const end = recipe.end === undefined ? "" : `:end=${recipe.end}`;
    filters.push(`atrim=start=${start}${end}`, "asetpts=PTS-STARTPTS");
  }
  if (recipe.fadeOut !== undefined) {
    if (recipe.end === undefined) throw new Error("A fade-out needs an end time to fade towards");
    const length = recipe.end - start;
    if (recipe.fadeOut <= 0 || recipe.fadeOut > length) {
      throw new Error(`Fade-out of ${recipe.fadeOut}s does not fit a ${length}s cut`);
    }
    filters.push(`afade=t=out:st=${length - recipe.fadeOut}:d=${recipe.fadeOut}`);
  }
  return filters;
}

const loudnessTarget = `I=${LOUDNESS.integrated}:TP=${LOUDNESS.truePeak}:LRA=${LOUDNESS.range}`;

const inputArgs = (source: string): string[] => [
  "-nostdin",
  "-hide_banner",
  "-i",
  source,
  "-map",
  "0:a:0",
];

export function measureArgs(source: string, recipe: MusicRecipe): string[] {
  const filters = [...shapingFilters(recipe), `loudnorm=${loudnessTarget}:print_format=json`];
  return [...inputArgs(source), "-af", filters.join(","), "-f", "null", "-"];
}

/** loudnorm prints its measurement as the last JSON object in ffmpeg's log. */
export function parseMeasurement(log: string): LoudnessMeasurement {
  const start = log.lastIndexOf("{");
  const end = log.lastIndexOf("}");
  if (start === -1 || end < start) throw new Error("ffmpeg printed no loudness measurement");
  return measurementSchema.parse(JSON.parse(log.slice(start, end + 1)));
}

/** Linear mode only applies a gain, so the music keeps its own dynamics. */
export function encodeArgs(
  source: string,
  recipe: MusicRecipe,
  measured: LoudnessMeasurement,
  output: string,
): string[] {
  const normalise =
    `loudnorm=${loudnessTarget}:linear=true` +
    `:measured_I=${measured.input_i}:measured_TP=${measured.input_tp}` +
    `:measured_LRA=${measured.input_lra}:measured_thresh=${measured.input_thresh}` +
    `:offset=${measured.target_offset}`;
  const trim = recipe.trimDb === undefined ? [] : [`volume=${recipe.trimDb}dB`];
  const filters = [...shapingFilters(recipe), normalise, ...trim, "aresample=48000"];
  return [
    ...inputArgs(source),
    "-af",
    filters.join(","),
    "-ac",
    "2",
    "-c:a",
    "libopus",
    "-b:a",
    MUSIC_BITRATE,
    "-vbr",
    "on",
    "-application",
    "audio",
    "-map_metadata",
    "-1",
    // Without this the muxer writes random IDs, so every run would rewrite unchanged files.
    "-fflags",
    "+bitexact",
    "-f",
    "webm",
    "-y",
    output,
  ];
}
