import type { Gpu } from "./gpu";

/** One running scene; it owns its GPU objects and draws a frame when asked. */
export interface LabScene {
  /** The world it draws, in pixels; the canvas has this size unless the scene can be resized. */
  readonly resolution: readonly [number, number];
  /** Present when the scene draws at any canvas size: it then fills the canvas with its world. */
  resize?(width: number, height: number): void;
  render(timeSeconds: number, deltaSeconds: number): void;
  /** Where the pointer is, in canvas pixels, or null once it has left the canvas. */
  pointer?(at: readonly [number, number] | null): void;
  destroy(): void;
}

export interface SceneEvents {
  /** A line to show under the canvas, such as the name of the creature on show. */
  caption(text: string): void;
  /** The species under the mouse, or null when there is none. */
  hover(speciesId: string | null): void;
}

export interface SceneSetup {
  readonly gpu: Gpu;
  readonly events: SceneEvents;
  /** Where the game's assets are served from, ending with a slash. */
  readonly assetsBaseUrl: string;
}

export type SceneFactory = (setup: SceneSetup) => Promise<LabScene>;

/** Clears to black and runs `draw` in one render pass over the canvas. */
export function renderToCanvas(
  gpu: Gpu,
  draw: (pass: GPURenderPassEncoder) => void,
  before?: (encoder: GPUCommandEncoder) => void,
): void {
  const encoder = gpu.device.createCommandEncoder();
  before?.(encoder);
  const pass = encoder.beginRenderPass({
    colorAttachments: [
      {
        view: gpu.context.getCurrentTexture().createView(),
        clearValue: { r: 0, g: 0, b: 0, a: 1 },
        loadOp: "clear",
        storeOp: "store",
      },
    ],
  });
  draw(pass);
  pass.end();
  gpu.device.queue.submit([encoder.finish()]);
}
