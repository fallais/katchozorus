/** Few enough steps to cycle through with one button. */
export const VOLUME_STEPS = 5;
export const DEFAULT_MUSIC_VOLUME = 4;
export const DEFAULT_EFFECTS_VOLUME = 3;

/** The next louder step, wrapping from full back to off. */
export function nextVolumeStep(step: number): number {
  return step >= VOLUME_STEPS ? 0 : step + 1;
}

/** The share of full volume a step plays at, from 0 to 1. */
export function volumeOfStep(step: number): number {
  return Math.min(VOLUME_STEPS, Math.max(0, step)) / VOLUME_STEPS;
}
