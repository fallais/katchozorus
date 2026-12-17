import { anatomyData, FRAME, frameTexture, type LoadedFrame } from "./creatureFrames";
import { compile, storageBuffer, uniformBuffer, type Gpu } from "./gpu";
import { WGSL_COMMON } from "./wgsl";

/** A fossil keeps still in the rock; the scene's `shade` turns it to stone. */
export type Gait = "walk" | "swim" | "glide" | "fossil";

/** One creature in a scene: what it looks like and how it moves. Where it is, frame by frame, is in its motion. */
export interface Actor {
  /** Index of its frame in the loaded frames. */
  readonly frame: number;
  /** Screen column of the left of its frame when the scene starts. */
  readonly x: number;
  /** Screen row of the bottom of its frame. */
  readonly baseline: number;
  /** Pixels per second, when it moves at full pace. */
  readonly speed: number;
  readonly gait: Gait;
  /** How far the distance washes it out, 0 to 1. */
  readonly haze: number;
  /** How far legs, flippers and necks swing, in pixels; for fliers, how deep the wings beat, 0 to 1. */
  readonly stride: number;
  readonly phase: number;
  /** 1 draws the sprite pixel for pixel; 0.5 halves it, for creatures far off. */
  readonly scale: number;
}

/**
 * The scene's own WGSL: `shade` lights a sprite pixel at a screen point (alpha 0 hides it) for a
 * gait (0 walk, 1 swim, 2 glide, 3 fossil),
 * `warp` bends where a pixel is read from, and `shadowTint` colours the shadows of walkers.
 */
export interface SpriteLook {
  readonly wgsl: string;
}

const GAIT_CODE: Readonly<Record<Gait, number>> = { walk: 0, swim: 1, glide: 2, fossil: 3 };
const ACTOR_FLOATS = 12;
export const MOTION_FLOATS = 8;
export const GLOBALS_FLOATS = 12;

/**
 * How the scene's world maps onto the canvas: the canvas size in pixels, how many canvas pixels
 * one world pixel takes, and the world point at the canvas's top left corner.
 */
export interface View {
  readonly canvas: readonly [number, number];
  readonly zoom: number;
  readonly origin: readonly [number, number];
}

/**
 * The uniform every scene shader starts with: the world's size, the time in seconds, the frame
 * size, and the view onto the canvas.
 */
export const GLOBALS_WGSL = /* wgsl */ `
struct Globals {
  res: vec2f, time: f32, frame: f32,
  canvas: vec2f, zoom: f32, pad0: f32,
  origin: vec2f, pad1: vec2f,
}
@group(0) @binding(0) var<uniform> g: Globals;

fn worldAt(canvasPixel: vec2f) -> vec2f {
  return canvasPixel / g.zoom + g.origin;
}

fn worldToClip(p: vec2f) -> vec4f {
  return toClip((p - g.origin) * g.zoom, g.canvas);
}
`;

const SPRITE_WGSL = /* wgsl */ `
struct Anatomy { left: f32, top: f32, right: f32, bottom: f32, legTop: f32, midX: f32, neckX: f32, tailX: f32 }
struct Actor {
  x: f32, baseline: f32, speed: f32, phase: f32,
  layer: f32, gait: f32, haze: f32, stride: f32,
  scale: f32, pad0: f32, pad1: f32, pad2: f32,
}
struct Motion {
  x: f32, y: f32, activity: f32, phase: f32,
  glow: f32, facing: f32, pad0: f32, pad1: f32,
}

@group(0) @binding(1) var frames: texture_2d_array<f32>;
@group(0) @binding(2) var<storage, read> anatomy: array<Anatomy>;
@group(0) @binding(3) var<storage, read> actors: array<Actor>;
@group(0) @binding(4) var<storage, read> motion: array<Motion>;

struct SpriteOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) origin: vec2f,
  @location(1) @interpolate(flat) index: u32,
}

fn lift(a: Actor, m: Motion) -> f32 {
  if (a.gait < 0.5) { return -round(abs(sin(m.phase)) * 0.9 * m.activity); }
  if (a.gait < 1.5) { return round(sin(g.time * 0.6 + a.phase) * 3.0); }
  if (a.gait > 2.5) { return 0.0; }
  return round(sin(g.time * 1.4 + a.phase) * 5.0 - sin(m.phase + 0.6) * 3.0 * a.stride * m.activity);
}

@vertex
fn vsSprite(@builtin(vertex_index) v: u32, @builtin(instance_index) n: u32) -> SpriteOut {
  let a = actors[n];
  let m = motion[n];
  var corners = array<vec2f, 6>(
    vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(0.0, 1.0),
    vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
  );
  let size = g.frame * a.scale;
  let origin = floor(vec2f(m.x, a.baseline + m.y - size + lift(a, m) * a.scale));
  var out: SpriteOut;
  out.pos = worldToClip(origin + corners[v] * size);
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

fn flap(p: vec2f, an: Anatomy, ph: f32, depth: f32) -> vec2f {
  // Everything above the body is wing: stretching it about the shoulder row beats it.
  let shoulder = an.bottom - (an.bottom - an.top) * 0.4;
  if (p.y >= shoulder) { return p; }
  return vec2f(p.x, floor(shoulder + (p.y - shoulder) * (1.0 + 0.6 * sin(ph) * depth)));
}

fn texel(s: vec2f, layer: u32) -> vec4f {
  if (s.x < 0.0 || s.y < 0.0 || s.x >= g.frame || s.y >= g.frame) { return vec4f(0.0); }
  return textureLoad(frames, vec2i(s), layer, 0);
}

/** The frame's texel at an integer cell, once the gait has moved it. */
fn posed(cell: vec2f, screen: vec2f, a: Actor, m: Motion, an: Anatomy, layer: u32) -> vec4f {
  let amount = a.stride * m.activity;
  var s = warp(cell, screen);
  if (a.gait < 0.5) { s = walk(s, an, m.phase, amount); }
  else if (a.gait < 1.5) { s = swim(s, an, m.phase, amount); }
  else if (a.gait < 2.5) { s = flap(s, an, m.phase, amount); }
  return texel(s, layer);
}

@fragment
fn fsSprite(in: SpriteOut) -> @location(0) vec4f {
  let a = actors[in.index];
  let m = motion[in.index];
  let layer = u32(a.layer);
  let an = anatomy[layer];
  let screen = worldAt(in.pos.xy);
  var u = (screen - in.origin) / a.scale;
  if (m.facing > 0.0) { u.x = g.frame - u.x; }
  // Sharp bilinear: texels stay square at any scale, with only their edges blended.
  let base = floor(u - 0.5);
  let w = clamp((fract(u - 0.5) - 0.5) * max(a.scale * g.zoom, 1.0) + 0.5, vec2f(0.0), vec2f(1.0));
  let c00 = posed(base, screen, a, m, an, layer);
  let c10 = posed(base + vec2f(1.0, 0.0), screen, a, m, an, layer);
  let c01 = posed(base + vec2f(0.0, 1.0), screen, a, m, an, layer);
  let c11 = posed(base + vec2f(1.0, 1.0), screen, a, m, an, layer);
  let pre = mix(
    mix(vec4f(c00.rgb * c00.a, c00.a), vec4f(c10.rgb * c10.a, c10.a), w.x),
    mix(vec4f(c01.rgb * c01.a, c01.a), vec4f(c11.rgb * c11.a, c11.a), w.x),
    w.y,
  );
  let p = floor(u);
  var rim = 0.0;
  if (m.glow > 0.01 && pre.a < 0.5) {
    let near = posed(p + vec2f(1.0, 0.0), screen, a, m, an, layer).a
      + posed(p - vec2f(1.0, 0.0), screen, a, m, an, layer).a
      + posed(p + vec2f(0.0, 1.0), screen, a, m, an, layer).a
      + posed(p - vec2f(0.0, 1.0), screen, a, m, an, layer).a;
    rim = select(0.0, m.glow * 0.9, near > 0.5) * shade(vec3f(1.0), screen, 0.0, a.gait).a;
  }
  if (pre.a < 0.02 && rim == 0.0) {
    if (a.gait < 0.5) {
      let cx = (an.left + an.right) * 0.5;
      let rx = max((an.right - an.left) * 0.42, 2.0);
      let dx = (u.x - cx) / rx;
      let dy = (u.y - an.bottom - 0.5) / 2.2;
      if (dx * dx + dy * dy < 1.0) { return vec4f(shadowTint(screen), 0.32 * (1.0 - a.haze)); }
    }
    discard;
  }
  let rgb = pre.rgb / max(pre.a, 0.001);
  let lit = shade(rgb * (1.0 + m.glow * 0.12), screen, a.haze, a.gait);
  let alpha = pre.a * lit.a;
  return vec4f(mix(vec3f(1.0, 0.95, 0.78), lit.rgb, alpha / max(alpha + rim * (1.0 - alpha), 0.001)), max(alpha, rim));
}
`;

export interface SpritePass {
  /** The actors in drawing order, back to front; motion follows the same order. */
  readonly actors: readonly Actor[];
  /**
   * Per actor, MOTION_FLOATS numbers: frame left, row offset, activity (0 still to 1 full gait),
   * gait phase, glow (0 to 1) and facing (-1 left, 1 right). Write it, then upload it.
   */
  readonly motion: Float32Array<ArrayBuffer>;
  upload(): void;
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
  const motion = new Float32Array(Math.max(1, ordered.length) * MOTION_FLOATS);
  const motionBuffer = storageBuffer(device, "motion", motion);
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
      { binding: 4, resource: { buffer: motionBuffer } },
    ],
  });
  return {
    actors: ordered,
    motion,
    upload() {
      device.queue.writeBuffer(motionBuffer, 0, motion);
    },
    draw(pass) {
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(6, ordered.length);
    },
    destroy() {
      texture.destroy();
      anatomy.destroy();
      actorBuffer.destroy();
      motionBuffer.destroy();
    },
  };
}

/** Every actor walks, swims or glides leftwards at its own pace, coming back in on the right. */
export function patrol(sprites: SpritePass, width: number, time: number): void {
  sprites.actors.forEach((a, i) => {
    const size = FRAME * a.scale;
    const span = width + 2 * size;
    const x = a.x - a.speed * time;
    const at = i * MOTION_FLOATS;
    const { motion } = sprites;
    motion[at] = x - span * Math.floor((x + size) / span);
    motion[at + 1] = 0;
    motion[at + 2] = 1;
    motion[at + 3] = a.phase + time * (0.8 + a.speed * 0.22);
    motion[at + 4] = 0;
    motion[at + 5] = -1;
  });
  sprites.upload();
}

/** Writes the globals; with no view, the canvas is the world, pixel for pixel. */
export function writeGlobals(
  device: GPUDevice,
  buffer: GPUBuffer,
  scratch: Float32Array<ArrayBuffer>,
  resolution: readonly [number, number],
  time: number,
  view?: View,
): void {
  scratch[0] = resolution[0];
  scratch[1] = resolution[1];
  scratch[2] = time;
  scratch[3] = FRAME;
  scratch[4] = view?.canvas[0] ?? resolution[0];
  scratch[5] = view?.canvas[1] ?? resolution[1];
  scratch[6] = view?.zoom ?? 1;
  scratch[8] = view?.origin[0] ?? 0;
  scratch[9] = view?.origin[1] ?? 0;
  device.queue.writeBuffer(buffer, 0, scratch);
}

export const globalsBuffer = (device: GPUDevice): GPUBuffer =>
  uniformBuffer(device, "globals", GLOBALS_FLOATS * 4);

export const globalsScratch = (): Float32Array<ArrayBuffer> => new Float32Array(GLOBALS_FLOATS);
