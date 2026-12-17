import type { LabScene } from "./scene";

export interface Loop {
  /** Stops drawing and gives the scene time reached, to carry on from later. */
  stop(): number;
}

/** Draws the scene every animation frame from `from` seconds on, reporting frames per second once a second. */
export function runLoop(scene: LabScene, onFps: ((fps: number) => void) | null, from = 0): Loop {
  let handle = 0;
  let start = -1;
  let last = -1;
  let elapsed = from;
  let frames = 0;
  let windowStart = -1;
  const tick = (now: number): void => {
    if (start < 0) {
      start = now;
      last = now;
      windowStart = now;
    }
    elapsed = from + (now - start) / 1000;
    scene.render(elapsed, Math.min(now - last, 50) / 1000);
    last = now;
    frames += 1;
    if (onFps !== null && now - windowStart >= 1000) {
      onFps(Math.round((frames * 1000) / (now - windowStart)));
      frames = 0;
      windowStart = now;
    }
    handle = requestAnimationFrame(tick);
  };
  handle = requestAnimationFrame(tick);
  return {
    stop() {
      cancelAnimationFrame(handle);
      return elapsed;
    },
  };
}
