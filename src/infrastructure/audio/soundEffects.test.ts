import { describe, expect, it } from "vitest";
import type { SoundCue } from "@/content/soundEffects";
import { createSoundEffects, type SoundOutput } from "./soundEffects";

const cues = { hit: { start: 1, duration: 0.25 } };

function setup(options: { failFetch?: boolean } = {}) {
  const played: SoundCue[] = [];
  const volumes: number[] = [];
  const errors: unknown[] = [];
  let unlock: (output: SoundOutput<string>) => void = () => undefined;
  const output = new Promise<SoundOutput<string>>((resolve) => {
    unlock = resolve;
  });
  const effects = createSoundEffects<string>({
    fetchSprite: () =>
      options.failFetch === true
        ? Promise.reject(new Error("offline"))
        : Promise.resolve(new ArrayBuffer(4)),
    decode: () => Promise.resolve("sprite"),
    output,
    cues,
    report: (error) => errors.push(error),
  });
  const open = async () => {
    unlock({
      play: (sprite, cue) => {
        expect(sprite).toBe("sprite");
        played.push(cue);
      },
      setVolume: (volume) => volumes.push(volume),
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
  };
  return { effects, played, volumes, errors, open };
}

describe("createSoundEffects", () => {
  it("skips sounds until audio is allowed, then plays them from the sprite", async () => {
    const { effects, played, open } = setup();
    effects.play("hit");
    expect(played).toEqual([]);
    await open();
    effects.play("hit");
    expect(played).toEqual([cues.hit]);
  });

  it("keeps quiet at volume zero and applies the volume chosen before audio was allowed", async () => {
    const { effects, played, volumes, open } = setup();
    effects.setVolume(0);
    await open();
    expect(volumes).toEqual([0]);
    effects.play("hit");
    expect(played).toEqual([]);
    effects.setVolume(0.6);
    effects.play("hit");
    expect(volumes).toEqual([0, 0.6]);
    expect(played).toEqual([cues.hit]);
  });

  it("reports unknown sounds and a sprite that fails to load", async () => {
    const { effects, errors, open } = setup({ failFetch: true });
    await open();
    effects.play("roar");
    expect(errors).toHaveLength(2);
  });
});
