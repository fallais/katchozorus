import { anatomyData, FRAME, frameTexture, type LoadedFrame } from "./creatureFrames";
import { compile, storageBuffer, uniformBuffer, type Gpu } from "./gpu";
import { WGSL_COMMON } from "./wgsl";

export type Gait = "walk" | "swim" | "glide";

/** One creature crossing the scene, right to left, wrapping round when it leaves. */
export interface Actor {
  /** Index of its frame in the loaded frames. */
  readonly frame: number;
  readonly x: number;
  /** Screen row of the bottom of its frame. */
  readonly baseline: number;
  /** Pixels per second, leftwards. */
  readonly speed: number;
  readonly gait: Gait;
  /** How far the distance washes it out, 0 to 1. */
  readonly haze: number;
  /** How far legs, flippers and necks swing, in pixels. */
  readonly stride: number;
  readonly phase: number;
  /** 1 draws the sprite pixel for pixel; 0.5 halves it, for creatures far off. */
  readonly scale: number;
}

/**
 * The scene's own WGSL: `shade` lights a sprite pixel at a screen point (alpha 0 hides it),
 * `warp` bends where a pixel is read from, and `shadowTint` colours the shadows of walkers.
 */
export interface SpriteLook {
  readonly wgsl: string;
}

const GAIT_CODE: Readonly<Record<Gait, number>> = { walk: 0, swim: 1, glide: 2 };
const ACTOR_FLOATS = 12;
export const GLOBALS_BYTES = 16;

/** The uniform every lab shader starts with: resolution, time in seconds and the frame size. */
export const GLOBALS_WGSL = /* wgsl */ `
struct Globals { res: vec2f, time: f32, frame: f32 }
@group(0) @binding(0) var<uniform> g: Globals;
`;

const SPRITE_WGSL = /* wgsl */ `
struct Anatomy { left: f32, top: f32, right: f32, bottom: f32, legTop: f32, midX: f32, neckX: f32, tailX: f32 }
struct Actor {
  x: f32, baseline: f32, speed: f32, phase: f32,
  layer: f32, gait: f32, haze: f32, stride: f32,
  scale: f32, pad0: f32, pad1: f32, pad2: f32,
}

@group(0) @binding(1) var frames: texture_2d_array<f32>;
@group(0) @binding(2) var<storage, read> anatomy: array<Anatomy>;
@group(0) @binding(3) var<storage, read> actors: array<Actor>;

struct SpriteOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) origin: vec2f,
  @location(1) @interpolate(flat) index: u32,
}

fn gaitPhase(a: Actor) -> f32 {
  return a.phase + g.time * (0.8 + a.speed * 0.22);
}

fn lift(a: Actor, ph: f32) -> f32 {
  if (a.gait < 0.5) { return -round(abs(sin(ph)) * 0.9); }
  if (a.gait < 1.5) { return round(sin(g.time * 0.6 + a.phase) * 3.0); }
  return round(sin(g.time * 1.4 + a.phase) * 5.0);
}

@vertex
fn vsSprite(@builtin(vertex_index) v: u32, @builtin(instance_index) n: u32) -> SpriteOut {
  let a = actors[n];
  var corners = array<vec2f, 6>(
    vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(0.0, 1.0),
    vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
  );
  let size = g.frame * a.scale;
  let span = g.res.x + 2.0 * size;
  var x = a.x - a.speed * g.time;
  x = x - span * floor((x + size) / span);
  let origin = floor(vec2f(x, a.baseline - size + lift(a, gaitPhase(a)) * a.scale));
  var out: SpriteOut;
  out.pos = toClip(origin + corners[v] * size, g.res);
  out.origin = origin;
  out.index = n;
  return out;
}

fn walk(p: vec2f, an: Anatomy, ph: f32, stride: f32) -> vec2f {
  var s = p;
  if (p.y >= an.legTop) {
    let k = (p.y - an.legTop + 1.0) / max(an.bottom - an.legTop + 1.0, 1.0);
    let side = select(1.0, -1.0, p.x < an.midX);
    s.x += round(sin(ph) * side * k * stride);
    return s;
  }
  if (p.x < an.neckX) {
    let t = (an.neckX - p.x) / max(an.neckX - an.left, 1.0);
    s.y += round(sin(ph * 0.5 + 0.8) * t * stride * 0.7);
  }
  if (p.x > an.tailX) {
    let t = (p.x - an.tailX) / max(an.right - an.tailX, 1.0);
    s.y += round(sin(ph * 0.5 + 2.4) * t * stride * 0.6);
  }
  return s;
}

fn swim(p: vec2f, an: Anatomy, ph: f32, stride: f32) -> vec2f {
  var s = p;
  let along = clamp((p.x - an.left) / max(an.right - an.left, 1.0), 0.0, 1.0);
  s.y += round(sin(p.x * 0.09 - ph) * stride * (0.25 + along));
  if (p.y >= an.legTop) {
    let k = (p.y - an.legTop + 1.0) / max(an.bottom - an.legTop + 1.0, 1.0);
    let side = select(1.0, -1.0, p.x < an.midX);
    s.x += round(sin(ph * 1.3 + side) * side * k * stride * 1.6);
  }
  return s;
}

fn texel(s: vec2f, layer: u32) -> vec4f {
  if (s.x < 0.0 || s.y < 0.0 || s.x >= g.frame || s.y >= g.frame) { return vec4f(0.0); }
  return textureLoad(frames, vec2i(s), layer, 0);
}

@fragment
fn fsSprite(in: SpriteOut) -> @location(0) vec4f {
  let a = actors[in.index];
  let layer = u32(a.layer);
  let an = anatomy[layer];
  let p = floor((floor(in.pos.xy) - in.origin) / a.scale);
  let ph = gaitPhase(a);
  var s = warp(p, in.pos.xy);
  if (a.gait < 0.5) { s = walk(s, an, ph, a.stride); }
  else if (a.gait < 1.5) { s = swim(s, an, ph, a.stride); }
  let c = texel(s, layer);
  if (c.a < 0.5) {
    if (a.gait < 0.5) {
      let cx = (an.left + an.right) * 0.5;
      let rx = max((an.right - an.left) * 0.42, 2.0);
      let dx = (p.x - cx) / rx;
      let dy = (p.y - an.bottom - 0.5) / 2.2;
      if (dx * dx + dy * dy < 1.0) { return vec4f(shadowTint(in.pos.xy), 0.32 * (1.0 - a.haze)); }
    }
    discard;
  }
  return shade(c.rgb, in.pos.xy, a.haze);
}
`;

export interface SpritePass {
  draw(pass: GPURenderPassEncoder): void;
  destroy(): void;
}

export async function createSpritePass(
  gpu: Gpu,
  globals: GPUBuffer,
  frames: readonly LoadedFrame[],
  actors: readonly Actor[],
  look: SpriteLook,
): Promise<SpritePass> {
  const { device } = gpu;
  const ordered = [...actors].sort((a, b) => a.baseline - b.baseline);
  const actorData = new Float32Array(Math.max(1, ordered.length) * ACTOR_FLOATS);
  ordered.forEach((a, i) => {
    actorData.set(
      [a.x, a.baseline, a.speed, a.phase, a.frame, GAIT_CODE[a.gait], a.haze, a.stride, a.scale],
      i * ACTOR_FLOATS,
    );
  });
  const texture = frameTexture(device, frames);
  const anatomy = storageBuffer(device, "anatomy", anatomyData(frames));
  const actorBuffer = storageBuffer(device, "actors", actorData);
  const shader = await compile(
    device,
    "sprites",
    WGSL_COMMON + GLOBALS_WGSL + look.wgsl + SPRITE_WGSL,
  );
  const pipeline = await device.createRenderPipelineAsync({
    label: "sprites",
    layout: "auto",
    vertex: { module: shader, entryPoint: "vsSprite" },
    fragment: {
      module: shader,
      entryPoint: "fsSprite",
      targets: [
        {
          format: gpu.format,
          blend: {
            color: { srcFactor: "src-alpha", dstFactor: "one-minus-src-alpha" },
            alpha: { srcFactor: "one", dstFactor: "one-minus-src-alpha" },
          },
        },
      ],
    },
  });
  const bindGroup = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [
      { binding: 0, resource: { buffer: globals } },
      { binding: 1, resource: texture.createView({ dimension: "2d-array" }) },
      { binding: 2, resource: { buffer: anatomy } },
      { binding: 3, resource: { buffer: actorBuffer } },
    ],
  });
  return {
    draw(pass) {
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(6, ordered.length);
    },
    destroy() {
      texture.destroy();
      anatomy.destroy();
      actorBuffer.destroy();
    },
  };
}

/** Globals every lab shader reads: the resolution, the time in seconds and the frame size. */
export function writeGlobals(
  device: GPUDevice,
  buffer: GPUBuffer,
  scratch: Float32Array<ArrayBuffer>,
  resolution: readonly [number, number],
  time: number,
): void {
  scratch[0] = resolution[0];
  scratch[1] = resolution[1];
  scratch[2] = time;
  scratch[3] = FRAME;
  device.queue.writeBuffer(buffer, 0, scratch);
}

export const globalsBuffer = (device: GPUDevice): GPUBuffer =>
  uniformBuffer(device, "globals", GLOBALS_BYTES);
