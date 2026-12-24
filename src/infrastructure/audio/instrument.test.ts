import { describe, expect, it } from "vitest";
import { createInstrument, frequencyOf, type ToneOutput } from "./instrument";

class FakeOutput implements ToneOutput {
  readonly sounded: [frequency: number, seconds: number][] = [];
  volume: number | null = null;
  readonly drones: (number | null)[] = [];

  drone(frequency: number | null): void {
    this.drones.push(frequency);
  }

  sound(frequency: number, seconds: number): void {
    this.sounded.push([frequency, seconds]);
  }

  setVolume(volume: number): void {
    this.volume = volume;
  }
}

const settle = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("frequencyOf", () => {
  it("tunes to concert pitch, doubling every octave", () => {
    expect(frequencyOf(69)).toBe(440);
    expect(frequencyOf(57)).toBe(220);
    expect(frequencyOf(81)).toBe(880);
    expect(frequencyOf(62)).toBeCloseTo(293.66, 2);
  });
});

describe("createInstrument", () => {
  it("skips notes until audio is allowed, then sounds them at the volume chosen meanwhile", async () => {
    const output = new FakeOutput();
    let allow: (output: ToneOutput) => void = () => undefined;
    const instrument = createInstrument({
      output: new Promise((resolve) => (allow = resolve)),
      report: () => undefined,
    });
    instrument.setVolume(0.5);
    instrument.sound(69, 1);
    allow(output);
    await settle();
    instrument.sound(57, 2);
    expect(output.volume).toBe(0.5);
    expect(output.sounded).toEqual([[220, 2]]);
  });

  it("stays silent at zero volume and for notes with no length", async () => {
    const output = new FakeOutput();
    const instrument = createInstrument({
      output: Promise.resolve(output),
      report: () => undefined,
    });
    await settle();
    instrument.sound(69, 0);
    instrument.setVolume(0);
    instrument.sound(69, 1);
    expect(output.sounded).toEqual([]);
    instrument.setVolume(1);
    instrument.sound(69, 1);
    expect(output.sounded).toEqual([[440, 1]]);
  });

  it("holds a drone at the note's frequency until told to stop, and none at zero volume", async () => {
    const output = new FakeOutput();
    const instrument = createInstrument({
      output: Promise.resolve(output),
      report: () => undefined,
    });
    await settle();
    instrument.drone(57);
    instrument.drone(null);
    instrument.setVolume(0);
    instrument.drone(57);
    expect(output.drones).toEqual([220, null, null]);
  });

  it("reports audio that never becomes available and goes on silently", async () => {
    const reported: unknown[] = [];
    const failure = new Error("no audio");
    const instrument = createInstrument({
      output: Promise.reject(failure),
      report: (error) => reported.push(error),
    });
    await settle();
    instrument.sound(69, 1);
    expect(reported).toEqual([failure]);
  });
});
