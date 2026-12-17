import type { LabScene } from "./scene";

/** Past this many pixels a canvas draws fewer than the screen has, to keep the frame rate. */
const MAX_PIXELS = 1920 * 1080;

/** Gives the canvas the scene's own size, or, for a scene that resizes, the size it shows at. */
export function fitCanvas(canvas: HTMLCanvasElement, scene: LabScene): void {
  if (scene.resize === undefined) {
    [canvas.width, canvas.height] = scene.resolution;
    return;
  }
  let width = canvas.clientWidth * window.devicePixelRatio;
  let height = canvas.clientHeight * window.devicePixelRatio;
  const over = Math.sqrt((width * height) / MAX_PIXELS);
  if (over > 1) {
    width /= over;
    height /= over;
  }
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  scene.resize(w, h);
}

/** Keeps the canvas fitted while its box changes size; returns the way to stop. */
export function watchSize(canvas: HTMLCanvasElement, scene: LabScene): () => void {
  fitCanvas(canvas, scene);
  if (scene.resize === undefined) return () => undefined;
  const observer = new ResizeObserver(() => fitCanvas(canvas, scene));
  observer.observe(canvas);
  return () => observer.disconnect();
}

/**
 * Tells the scene where the pointer is, in canvas pixels. A finger counts only while it is down,
 * so a tap wakes what it lands on and scrolling past wakes nothing.
 */
export function trackPointer(
  canvas: HTMLCanvasElement,
  scene: LabScene,
  onMove?: (event: PointerEvent) => void,
): () => void {
  const at = (event: PointerEvent): void => {
    if (event.pointerType === "touch" && event.type === "pointermove" && event.buttons === 0)
      return;
    const box = canvas.getBoundingClientRect();
    scene.pointer?.([
      ((event.clientX - box.left) / box.width) * canvas.width,
      ((event.clientY - box.top) / box.height) * canvas.height,
    ]);
    onMove?.(event);
  };
  const gone = (): void => scene.pointer?.(null);
  const lifted = (event: PointerEvent): void => {
    if (event.pointerType === "touch") gone();
  };
  canvas.addEventListener("pointermove", at);
  canvas.addEventListener("pointerdown", at);
  canvas.addEventListener("pointerup", lifted);
  canvas.addEventListener("pointerleave", gone);
  canvas.addEventListener("pointercancel", gone);
  return () => {
    canvas.removeEventListener("pointermove", at);
    canvas.removeEventListener("pointerdown", at);
    canvas.removeEventListener("pointerup", lifted);
    canvas.removeEventListener("pointerleave", gone);
    canvas.removeEventListener("pointercancel", gone);
  };
}
