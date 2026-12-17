import type { LabScene } from "./scene";

/** Draws the scene every animation frame, and reports frames per second once a second. */
export function runLoop(scene: LabScene, onFps: (fps: number) => void): () => void {
  let handle = 0;
  let start = -1;
  let last = -1;
  let frames = 0;
  let windowStart = -1;
  const tick = (now: number): void => {
    if (start < 0) {
      start = now;
      last = now;
      windowStart = now;
    }
    scene.render((now - start) / 1000, Math.min(now - last, 50) / 1000);
    last = now;
    frames += 1;
    if (now - windowStart >= 1000) {
      onFps(Math.round((frames * 1000) / (now - windowStart)));
      frames = 0;
      windowStart = now;
    }
    handle = requestAnimationFrame(tick);
  };
  handle = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(handle);
}
