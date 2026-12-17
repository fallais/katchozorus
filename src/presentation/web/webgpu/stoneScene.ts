import { FRAME, loadFrames, type CreatureFrame, type LoadedFrame } from "./creatureFrames";
import { createBackdropPass } from "./backdropPass";
import { compile, storageBuffer, uniformBuffer } from "./gpu";
import { renderToCanvas, type SceneFactory } from "./scene";
import { globalsBuffer, globalsScratch, writeGlobals } from "./spritePass";
import { WGSL_COMMON } from "./wgsl";

const RESOLUTION = [320, 180] as const;
/** Where the creature's frame sits: centred, standing on the slab. */
const ORIGIN = [(RESOLUTION[0] - FRAME) / 2, RESOLUTION[1] - FRAME - 20] as const;
const GROUND = ORIGIN[1] + FRAME;
const CYCLE_SECONDS = 9;
const WORKGROUP = 64;
const SIM_BYTES = 48;

const SPECIES: readonly CreatureFrame[] = [
  { speciesId: "triceratops", stage: "adult" },
  { speciesId: "tyrannosaurus", stage: "adult" },
  { speciesId: "stegosaurus", stage: "adult" },
  { speciesId: "parasaurolophus", stage: "adult" },
  { speciesId: "ankylosaurus", stage: "adult" },
  { speciesId: "brachiosaurus", stage: "adult" },
];

const NAMES: Readonly<Record<string, string>> = {
  triceratops: "Triceratops",
  tyrannosaurus: "Tyrannosaurus",
  stegosaurus: "Stegosaurus",
  parasaurolophus: "Parasaurolophus",
  ankylosaurus: "Ankylosaurus",
  brachiosaurus: "Brachiosaurus",
};

const SIM_WGSL = /* wgsl */ `
struct Sim {
  res: vec2f, time: f32, dt: f32,
  cycle: f32, count: u32, targetCount: u32, ground: f32,
  left: f32, right: f32, top: f32, bottom: f32,
}
struct Particle { pos: vec2f, vel: vec2f }
struct Target { pos: vec2f, rgba: u32, pad: u32 }

const ASSEMBLED = 3.6;
const HOLD_END = 6.4;
`;

const COMPUTE_WGSL =
  SIM_WGSL +
  /* wgsl */ `
@group(0) @binding(0) var<uniform> sim: Sim;
@group(0) @binding(1) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(2) var<storage, read> targets: array<Target>;

fn restOnGround(p: ptr<function, Particle>, r: f32) {
  let floorY = sim.ground + 2.0 + r * 10.0;
  if ((*p).pos.y >= floorY) {
    (*p).pos.y = floorY;
    (*p).vel = vec2f((*p).vel.x * 0.8, 0.0);
  }
}

@compute @workgroup_size(@@WORKGROUP@@)
fn step(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= sim.count) { return; }
  var p = particles[i];
  let home = targets[i % sim.targetCount].pos;
  let r = hash11(f32(i) * 0.7311 + 0.17);
  let dt = sim.dt;
  let height = max(sim.bottom - sim.top, 1.0);
  let width = max(sim.right - sim.left, 1.0);

  if (sim.cycle < HOLD_END) {
    // Grains rise from the feet up, so the creature is built the way stone is laid down.
    let delay = (sim.bottom - home.y) / height * 1.6 + r * 0.6;
    if (sim.cycle < delay) {
      p.vel.y += 220.0 * dt;
      p.vel.x *= 0.97;
      p.pos += p.vel * dt;
      restOnGround(&p, r);
    } else if (sim.cycle > ASSEMBLED || distance(p.pos, home) < 0.7) {
      p.pos = home;
      p.vel = vec2f(0.0);
    } else {
      let to = home - p.pos;
      p.vel += (to * 34.0 - p.vel * 7.0) * dt;
      p.vel.x += sin(sim.time * 4.0 + r * 30.0) * 30.0 * dt;
      p.pos += p.vel * dt;
    }
  } else {
    // The wind takes it from the right, a column at a time.
    let start = HOLD_END + (sim.right - home.x) / width * 1.2 + r * 0.3;
    if (sim.cycle < start) {
      p.pos = home;
      p.vel = vec2f(0.0);
    } else {
      let gust = noise2(p.pos * 0.04 + vec2f(sim.time * 0.8, r));
      p.vel += vec2f(-160.0 - gust * 220.0, -70.0 + (gust - 0.5) * 260.0 + 90.0 * r) * dt;
      p.vel *= 0.992;
      p.pos += p.vel * dt;
      if (p.pos.x < -2.0) {
        // Blown off the left edge, it comes back in on the ground from the right as sand.
        p.pos = vec2f(sim.res.x + 2.0 + r * 120.0, sim.ground + 2.0 + r * 10.0);
        p.vel = vec2f(-30.0 - r * 40.0, 0.0);
      }
    }
  }
  particles[i] = p;
}
`.replace("@@WORKGROUP@@", String(WORKGROUP));

const RENDER_WGSL =
  SIM_WGSL +
  /* wgsl */ `
@group(0) @binding(0) var<uniform> sim: Sim;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;
@group(0) @binding(2) var<storage, read> targets: array<Target>;

struct GrainOut {
  @builtin(position) pos: vec4f,
  @location(0) color: vec3f,
}

@vertex
fn vsGrain(@builtin(vertex_index) i: u32) -> GrainOut {
  let p = particles[i];
  let t = targets[i % sim.targetCount];
  let pixel = floor(p.pos) + 0.5;
  let r = hash11(f32(i) * 0.7311 + 0.17);
  let sand = mix(vec3f(0.78, 0.62, 0.42), vec3f(0.56, 0.42, 0.30), r);
  let settled = 1.0 - smoothstep(0.4, 5.0, distance(p.pos, t.pos));
  var out: GrainOut;
  out.pos = toClip(pixel, sim.res);
  out.color = mix(sand, unpack4x8unorm(t.rgba).rgb, settled);
  return out;
}

@fragment
fn fsGrain(in: GrainOut) -> @location(0) vec4f {
  return vec4f(in.color, 1.0);
}
`;

const BACKDROP_WGSL = /* wgsl */ `
const GROUND = @@GROUND@@;

@fragment
fn fsBackdrop(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let p = floor(frag.xy);
  let center = vec2f(g.res.x * 0.5, GROUND - 40.0);
  let glow = 1.0 - clamp(distance(p, center) / (g.res.x * 0.6), 0.0, 1.0);
  let strata = noise1(p.y * 0.35 + noise1(p.x * 0.02) * 3.0);
  var c = mix(vec3f(0.07, 0.05, 0.05), vec3f(0.30, 0.20, 0.15), band(glow * (0.8 + strata * 0.3), 7.0, p));
  if (p.y >= GROUND) {
    let d = (p.y - GROUND) / (g.res.y - GROUND);
    c = mix(vec3f(0.46, 0.36, 0.26), vec3f(0.20, 0.14, 0.11), band(d, 4.0, p));
    if (p.y == GROUND) { c = vec3f(0.62, 0.50, 0.36); }
    if (hash21(p) > 0.97) { c *= 0.85; }
  }
  let dust = noise2(vec2f(p.x * 0.05 - g.time * 0.6, p.y * 0.08));
  if (dust > 0.78 && hash21(p + floor(g.time * 8.0)) > 0.97) { c += vec3f(0.12, 0.09, 0.06); }
  return vec4f(c, 1.0);
}
`.replace("@@GROUND@@", GROUND.toFixed(1));

interface Targets {
  readonly buffer: GPUBuffer;
  readonly count: number;
  readonly bounds: readonly [left: number, right: number, top: number, bottom: number];
}

/** One target per opaque pixel of the frame: where a grain belongs, and its colour there. */
function targetsOf(device: GPUDevice, frame: LoadedFrame): Targets {
  const { data } = frame.pixels;
  const homes: number[] = [];
  for (let y = 0; y < FRAME; y += 1) {
    for (let x = 0; x < FRAME; x += 1) {
      const at = (y * FRAME + x) * 4;
      if ((data[at + 3] ?? 0) < 128) continue;
      homes.push(x, y, (data[at] ?? 0) | ((data[at + 1] ?? 0) << 8) | ((data[at + 2] ?? 0) << 16));
    }
  }
  const count = homes.length / 3;
  const raw = new ArrayBuffer(Math.max(1, count) * 16);
  const floats = new Float32Array(raw);
  const ints = new Uint32Array(raw);
  for (let i = 0; i < count; i += 1) {
    floats[i * 4] = ORIGIN[0] + (homes[i * 3] ?? 0);
    floats[i * 4 + 1] = ORIGIN[1] + (homes[i * 3 + 1] ?? 0);
    ints[i * 4 + 2] = ((homes[i * 3 + 2] ?? 0) | (255 << 24)) >>> 0;
  }
  const a = frame.anatomy;
  return {
    buffer: storageBuffer(device, `targets ${frame.frame.speciesId}`, ints),
    count,
    bounds: [ORIGIN[0] + a.left, ORIGIN[0] + a.right, ORIGIN[1] + a.top, ORIGIN[1] + a.bottom],
  };
}

function scatteredGrains(count: number): Float32Array<ArrayBuffer> {
  const data = new Float32Array(count * 4);
  for (let i = 0; i < count; i += 1) {
    data[i * 4] = Math.random() * RESOLUTION[0];
    data[i * 4 + 1] = GROUND + 2 + Math.random() * 10;
  }
  return data;
}

/** Each creature is built grain by grain out of the sand, stands a while, then the wind takes it. */
export const createStoneScene: SceneFactory = async ({ gpu, events, assetsBaseUrl }) => {
  const { device } = gpu;
  const frames = await loadFrames(assetsBaseUrl, SPECIES);
  const targets = frames.map((frame) => targetsOf(device, frame));
  const count = Math.max(...targets.map((t) => t.count));
  const particles = storageBuffer(device, "grains", scatteredGrains(count));
  const sim = uniformBuffer(device, "sim", SIM_BYTES);
  const globals = globalsBuffer(device);
  const scratch = globalsScratch();
  const simRaw = new ArrayBuffer(SIM_BYTES);
  const simFloats = new Float32Array(simRaw);
  const simInts = new Uint32Array(simRaw);

  const computeShader = await compile(device, "grains step", WGSL_COMMON + COMPUTE_WGSL);
  const renderShader = await compile(device, "grains draw", WGSL_COMMON + RENDER_WGSL);
  const stepPipeline = await device.createComputePipelineAsync({
    label: "grains step",
    layout: "auto",
    compute: { module: computeShader, entryPoint: "step" },
  });
  const drawPipeline = await device.createRenderPipelineAsync({
    label: "grains draw",
    layout: "auto",
    vertex: { module: renderShader, entryPoint: "vsGrain" },
    fragment: { module: renderShader, entryPoint: "fsGrain", targets: [{ format: gpu.format }] },
    primitive: { topology: "point-list" },
  });
  const backdrop = await createBackdropPass(gpu, globals, "stone backdrop", BACKDROP_WGSL);
  const bindGroup = (pipeline: GPUComputePipeline | GPURenderPipeline, homes: GPUBuffer) =>
    device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: sim } },
        { binding: 1, resource: { buffer: particles } },
        { binding: 2, resource: { buffer: homes } },
      ],
    });
  const groups = targets.map((t) => ({
    step: bindGroup(stepPipeline, t.buffer),
    draw: bindGroup(drawPipeline, t.buffer),
  }));

  let shown = -1;
  let current = 0;
  const step = (encoder: GPUCommandEncoder): void => {
    const pass = encoder.beginComputePass();
    pass.setPipeline(stepPipeline);
    pass.setBindGroup(0, groups[current]?.step ?? null);
    pass.dispatchWorkgroups(Math.ceil(count / WORKGROUP));
    pass.end();
  };
  const draw = (pass: GPURenderPassEncoder): void => {
    backdrop.draw(pass);
    pass.setPipeline(drawPipeline);
    pass.setBindGroup(0, groups[current]?.draw ?? null);
    pass.draw(count);
  };

  return {
    resolution: RESOLUTION,
    render(time, delta) {
      current = Math.floor(time / CYCLE_SECONDS) % targets.length;
      const t = targets[current];
      if (t === undefined) return;
      if (current !== shown) {
        shown = current;
        const id = SPECIES[current]?.speciesId ?? "";
        events.caption(`${NAMES[id] ?? id}, kept in stone`);
      }
      simFloats[0] = RESOLUTION[0];
      simFloats[1] = RESOLUTION[1];
      simFloats[2] = time;
      simFloats[3] = delta;
      simFloats[4] = time % CYCLE_SECONDS;
      simInts[5] = count;
      simInts[6] = t.count;
      simFloats[7] = GROUND;
      [simFloats[8], simFloats[9], simFloats[10], simFloats[11]] = t.bounds;
      device.queue.writeBuffer(sim, 0, simRaw);
      writeGlobals(device, globals, scratch, RESOLUTION, time);
      renderToCanvas(gpu, draw, step);
    },
    destroy() {
      for (const t of targets) t.buffer.destroy();
      particles.destroy();
      sim.destroy();
      globals.destroy();
    },
  };
};
