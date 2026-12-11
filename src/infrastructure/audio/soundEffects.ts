import type { SoundEffects } from "@/application/ports/SoundEffects";
import type { SoundCue } from "@/content/soundEffects";

/** Where decoded sounds are played; `Decoded` is the platform's audio buffer. */
export interface SoundOutput<Decoded> {
  play(sprite: Decoded, cue: SoundCue): void;
  setVolume(volume: number): void;
}

export interface SoundEffectsDependencies<Decoded> {
  fetchSprite(): Promise<ArrayBuffer>;
  /** Works before the platform lets audio play, so the sounds are ready when it does. */
  decode(data: ArrayBuffer): Promise<Decoded>;
  /** Settles once the platform lets audio play, typically after the player's first input. */
  readonly output: Promise<SoundOutput<Decoded>>;
  readonly cues: Readonly<Record<string, SoundCue>>;
  report(error: unknown): void;
}

/**
 * Every sound is cut from one sprite, loaded as soon as the game starts. A sound asked for before
 * the sprite is decoded, or before audio is allowed, is skipped rather than played late.
 */
export function createSoundEffects<Decoded>(
  dependencies: SoundEffectsDependencies<Decoded>,
): SoundEffects {
  let volume = 1;
  let ready: { readonly sprite: Decoded; readonly output: SoundOutput<Decoded> } | null = null;

  const load = async (): Promise<void> => {
    const sprite = await dependencies.decode(await dependencies.fetchSprite());
    const output = await dependencies.output;
    output.setVolume(volume);
    ready = { sprite, output };
  };
  load().catch(dependencies.report);

  return {
    play(effectId) {
      const cue = dependencies.cues[effectId];
      if (cue === undefined) {
        dependencies.report(new Error(`No sound effect "${effectId}"`));
        return;
      }
      if (ready === null || volume === 0) return;
      ready.output.play(ready.sprite, cue);
    },
    setVolume(value) {
      volume = value;
      ready?.output.setVolume(value);
    },
  };
}
