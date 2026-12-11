// Written by `pnpm audio`; edit tools/audio/effectRecipes.ts instead.
import type { SoundCue, SoundEffectId } from "./soundEffects";

export const SOUND_SPRITE: Readonly<Record<SoundEffectId, SoundCue>> = {
  move: { start: 0, duration: 0.0203 },
  confirm: { start: 0.1203, duration: 0.0404 },
  back: { start: 0.2607, duration: 0.0914 },
  denied: { start: 0.4522, duration: 0.1045 },
  hit: { start: 0.6567, duration: 0.2403 },
  catch: { start: 0.9969, duration: 1.324 },
  levelUp: { start: 2.421, duration: 1.1469 },
  questDone: { start: 3.6678, duration: 0.993 },
  victory: { start: 4.7609, duration: 1.0024 },
  gather: { start: 5.8633, duration: 0.3382 },
  dig: { start: 6.3015, duration: 0.4151 },
};
