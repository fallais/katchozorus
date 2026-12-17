import { compile, type Gpu } from "./gpu";
import { GLOBALS_WGSL } from "./spritePass";
import { WGSL_COMMON } from "./wgsl";

export interface BackdropPass {
  draw(pass: GPURenderPassEncoder): void;
}

/** A full-screen shader painted under everything, from a scene's `fsBackdrop`. */
export async function createBackdropPass(
  gpu: Gpu,
  globals: GPUBuffer,
  label: string,
  wgsl: string,
): Promise<BackdropPass> {
  const shader = await compile(gpu.device, label, WGSL_COMMON + GLOBALS_WGSL + wgsl);
  const pipeline = await gpu.device.createRenderPipelineAsync({
    label,
    layout: "auto",
    vertex: { module: shader, entryPoint: "vsFull" },
    fragment: { module: shader, entryPoint: "fsBackdrop", targets: [{ format: gpu.format }] },
  });
  const bindGroup = gpu.device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: globals } }],
  });
  return {
    draw(pass) {
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(3);
    },
  };
}
