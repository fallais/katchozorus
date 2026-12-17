import { err, ok, type Result } from "@/domain/shared/result";

export interface Gpu {
  readonly device: GPUDevice;
  readonly context: GPUCanvasContext;
  readonly format: GPUTextureFormat;
}

export type GpuFailure = "unsupported" | "noAdapter" | "noContext";

export async function openGpu(canvas: HTMLCanvasElement): Promise<Result<Gpu, GpuFailure>> {
  if (!("gpu" in navigator)) return err("unsupported");
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: "low-power" });
  if (adapter === null) return err("noAdapter");
  const device = await adapter.requestDevice();
  const context = canvas.getContext("webgpu");
  if (context === null) {
    device.destroy();
    return err("noContext");
  }
  const format = navigator.gpu.getPreferredCanvasFormat();
  context.configure({ device, format, alphaMode: "opaque" });
  return ok({ device, context, format });
}

/** Compiles a shader and fails loudly with the compiler's own messages. */
export async function compile(
  device: GPUDevice,
  label: string,
  code: string,
): Promise<GPUShaderModule> {
  const shader = device.createShaderModule({ label, code });
  const info = await shader.getCompilationInfo();
  const errors = info.messages.filter((message) => message.type === "error");
  if (errors.length > 0) {
    const lines = errors.map((m) => `${label}:${m.lineNum}:${m.linePos} ${m.message}`);
    throw new Error(lines.join("\n"));
  }
  return shader;
}

export function uniformBuffer(device: GPUDevice, label: string, bytes: number): GPUBuffer {
  return device.createBuffer({
    label,
    size: bytes,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
}

export function storageBuffer(
  device: GPUDevice,
  label: string,
  data: Float32Array<ArrayBuffer> | Uint32Array<ArrayBuffer>,
  extraUsage = 0,
): GPUBuffer {
  const buffer = device.createBuffer({
    label,
    size: Math.max(16, data.byteLength),
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | extraUsage,
  });
  device.queue.writeBuffer(buffer, 0, data);
  return buffer;
}
