import { describe, expect, it } from "vitest";
import { encodeArgs, measureArgs, parseMeasurement, type LoudnessMeasurement } from "./ffmpeg";

const filtersOf = (args: readonly string[]): string => args[args.indexOf("-af") + 1] ?? "";

const measured: LoudnessMeasurement = {
  input_i: "-16.50",
  input_tp: "-0.40",
  input_lra: "6.10",
  input_thresh: "-26.90",
  target_offset: "0.30",
};

describe("ffmpeg arguments", () => {
  it("measures the whole original when nothing is cut", () => {
    const filters = filtersOf(measureArgs("in.mp3", { download: "", sha256: "" }));
    expect(filters).toBe("loudnorm=I=-24:TP=-1.5:LRA=11:print_format=json");
  });

  it("cuts and fades before measuring, so the loudness is the shipped excerpt's", () => {
    const recipe = { download: "", sha256: "", start: 2, end: 12, fadeOut: 4 };
    expect(filtersOf(measureArgs("in.mp3", recipe))).toBe(
      "atrim=start=2:end=12,asetpts=PTS-STARTPTS,afade=t=out:st=6:d=4," +
        "loudnorm=I=-24:TP=-1.5:LRA=11:print_format=json",
    );
  });

  it("encodes Opus with the measured gain applied linearly", () => {
    const args = encodeArgs("in.mp3", { download: "", sha256: "", start: 3 }, measured, "out.webm");
    expect(filtersOf(args)).toBe(
      "atrim=start=3,asetpts=PTS-STARTPTS," +
        "loudnorm=I=-24:TP=-1.5:LRA=11:linear=true:measured_I=-16.50:measured_TP=-0.40" +
        ":measured_LRA=6.10:measured_thresh=-26.90:offset=0.30,aresample=48000",
    );
    expect(args).toEqual(expect.arrayContaining(["libopus", "48k", "webm", "out.webm"]));
  });

  it("trims a track's level after levelling it", () => {
    const args = encodeArgs("in.mp3", { download: "", sha256: "", trimDb: -3 }, measured, "o.webm");
    expect(filtersOf(args)).toMatch(/:offset=0\.30,volume=-3dB,aresample=48000$/);
  });

  it("refuses fades that have no end or do not fit the cut", () => {
    expect(() => measureArgs("in.mp3", { download: "", sha256: "", fadeOut: 2 })).toThrow();
    expect(() =>
      measureArgs("in.mp3", { download: "", sha256: "", start: 5, end: 7, fadeOut: 3 }),
    ).toThrow();
  });
});

describe("loudness measurement", () => {
  it("reads the last JSON block of the log", () => {
    const log = `Input #0 {ignored}\n[Parsed_loudnorm_0 @ 0x1]\n${JSON.stringify({
      ...measured,
      output_i: "-20.0",
    })}\n`;
    expect(parseMeasurement(log)).toEqual(measured);
  });

  it("fails when ffmpeg printed no measurement", () => {
    expect(() => parseMeasurement("no json here")).toThrow();
    expect(() => parseMeasurement('{"input_i": 3}')).toThrow();
  });
});
