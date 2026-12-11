// Written by `pnpm audio`; edit tools/audio/effectRecipes.ts instead.
import type { SoundCue, SoundEffectId } from "./soundEffects";

export const SOUND_SPRITE: Readonly<Record<SoundEffectId, SoundCue>> = {
  move: { start: 0, duration: 0.0203 },
  confirm: { start: 0.1203, duration: 0.3799 },
  back: { start: 0.6002, duration: 0.0914 },
  denied: { start: 0.7916, duration: 0.1045 },
  hit: { start: 0.9961, duration: 0.2403 },
  catch: { start: 1.3364, duration: 1.324 },
  levelUp: { start: 2.7604, duration: 1.1469 },
  questDone: { start: 4.0073, duration: 0.993 },
  victory: { start: 5.1004, duration: 1.0024 },
  gather: { start: 6.2027, duration: 0.3382 },
  dig: { start: 6.6409, duration: 0.4151 },
};
