import { loadFrames, type CreatureFrame } from "./creatureFrames";
import { createBackdropPass } from "./backdropPass";
import { renderToCanvas, type SceneFactory } from "./scene";
import {
  createSpritePass,
  globalsBuffer,
  globalsScratch,
  patrol,
  writeGlobals,
  type Actor,
} from "./spritePass";

const RESOLUTION = [640, 360] as const;

/** The light of a day that passes in under a minute: sun, sky and the colour things take on. */
const DAY_WGSL = /* wgsl */ `
const DAY_SECONDS = 48.0;
const HORIZON = 226.0;

fn sunHeight() -> f32 {
  return sin(g.time * TAU / DAY_SECONDS + 0.35);
}

fn duskWeight(h: f32) -> f32 {
  return 1.0 - smoothstep(0.0, 0.42, abs(h));
}

fn skyAt(y01: f32, h: f32) -> vec3f {
  let day = mix(vec3f(0.29, 0.53, 0.78), vec3f(0.80, 0.90, 0.93), y01);
  let dusk = mix(vec3f(0.16, 0.18, 0.35), vec3f(0.96, 0.60, 0.36), y01 * y01);
  let night = mix(vec3f(0.03, 0.05, 0.13), vec3f(0.13, 0.18, 0.29), y01);
  let base = mix(night, day, smoothstep(-0.2, 0.25, h));
  return mix(base, dusk, duskWeight(h) * 0.9);
}

fn lightAt(h: f32) -> vec3f {
  let day = vec3f(1.0, 1.0, 1.0);
  let dusk = vec3f(1.05, 0.78, 0.62);
  let night = vec3f(0.32, 0.38, 0.58);
  let base = mix(night, day, smoothstep(-0.2, 0.25, h));
  return mix(base, dusk, duskWeight(h) * 0.8);
}
`;

const BACKDROP_WGSL =
  DAY_WGSL +
  /* wgsl */ `
fn ridge(x: f32, seed: f32, low: f32, high: f32) -> f32 {
  return low + noise1(x * 0.018 + seed) * high + noise1(x * 0.07 + seed * 3.0) * high * 0.25;
}

@fragment
fn fsBackdrop(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let p = floor(frag.xy);
  let h = sunHeight();
  let light = lightAt(h);
  let y01 = clamp(p.y / HORIZON, 0.0, 1.0);
  var c = skyAt(band(y01, 10.0, p), h);

  let day = smoothstep(-0.15, 0.2, h);
  if (hash21(p) > 0.996 && p.y < HORIZON - 40.0) {
    let twinkle = 0.6 + 0.4 * sin(g.time * 3.0 + hash21(p + 7.0) * TAU);
    c = mix(c, vec3f(0.95, 0.95, 1.0), (1.0 - day) * twinkle);
  }

  let sun = vec2f(g.res.x * 0.74, HORIZON - 10.0 - h * 120.0);
  let moon = vec2f(g.res.x * 0.22, HORIZON - 10.0 + h * 120.0);
  if (distance(p, sun) < 13.0) {
    c = mix(vec3f(1.0, 0.96, 0.78), vec3f(1.0, 0.66, 0.36), duskWeight(h));
  } else if (distance(p, sun) < 17.0 && bayer(p) > 0.5) {
    c = mix(c, vec3f(1.0, 0.82, 0.5), 0.6);
  }
  if (distance(p, moon) < 8.0 && distance(p, moon + vec2f(3.0, -2.0)) > 7.0) {
    c = vec3f(0.92, 0.92, 0.84);
  }

  let cloud = noise2(vec2f(p.x * 0.012 + g.time * 0.01, p.y * 0.05));
  let cloudBand = smoothstep(30.0, 60.0, p.y) * (1.0 - smoothstep(70.0, 110.0, p.y));
  if (cloud * cloudBand > 0.42 + bayer(p) * 0.08) {
    let pink = mix(vec3f(0.96, 0.96, 0.94), vec3f(0.98, 0.70, 0.62), duskWeight(h));
    c = mix(c, pink * light, 0.8);
  }

  let horizonSky = skyAt(1.0, h);
  let far = HORIZON - ridge(p.x, 3.0, 18.0, 40.0);
  if (p.y > far) { c = mix(horizonSky, vec3f(0.30, 0.26, 0.38) * light, 0.55); }
  let mid = HORIZON - ridge(p.x + 300.0, 11.0, 6.0, 20.0);
  if (p.y > mid) { c = mix(horizonSky, vec3f(0.24, 0.30, 0.22) * light, 0.75); }

  if (p.y >= HORIZON) {
    let d = (p.y - HORIZON) / (g.res.y - HORIZON);
    let ground = mix(vec3f(0.42, 0.50, 0.28), vec3f(0.28, 0.36, 0.18), band(d, 4.0, p));
    var gc = ground * light;
    let tuft = hash21(vec2f(floor(p.x / 3.0), floor(p.y / 2.0)));
    if (tuft > 0.94) { gc = gc * 0.82; }
    if (tuft < 0.012 && d > 0.3) { gc = vec3f(0.54, 0.60, 0.32) * light; }
    c = mix(horizonSky, gc, 0.55 + 0.45 * smoothstep(0.0, 0.25, d));
  }
  return vec4f(c, 1.0);
}
`;

const LOOK_WGSL =
  DAY_WGSL +
  /* wgsl */ `
fn warp(p: vec2f, screen: vec2f) -> vec2f {
  return p;
}

fn shadowTint(screen: vec2f) -> vec3f {
  return vec3f(0.08, 0.10, 0.05);
}

fn shade(rgb: vec3f, screen: vec2f, haze: f32, gait: f32) -> vec4f {
  let h = sunHeight();
  return vec4f(mix(rgb * lightAt(h), skyAt(1.0, h), haze), 1.0);
}
`;

const FRAMES: readonly CreatureFrame[] = [
  { speciesId: "brachiosaurus", stage: "adult" },
  { speciesId: "brachiosaurus", stage: "juvenile" },
  { speciesId: "diplodocus", stage: "adult" },
  { speciesId: "diplodocus", stage: "hatchling" },
  { speciesId: "camarasaurus", stage: "adult" },
  { speciesId: "stegosaurus", stage: "adult" },
  { speciesId: "camptosaurus", stage: "adult" },
  { speciesId: "rhamphorhynchus", stage: "adult" },
];

const walker = (frame: number, x: number, baseline: number, speed: number, far = false): Actor => ({
  frame,
  x,
  baseline,
  speed: far ? speed * 0.5 : speed,
  gait: "walk",
  haze: far ? 0.3 : 0,
  stride: 2,
  phase: x * 0.13,
  scale: far ? 0.5 : 1,
});

const flier = (x: number, baseline: number, speed: number, phase: number): Actor => ({
  frame: 7,
  x,
  baseline,
  speed,
  gait: "glide",
  haze: 0.15,
  stride: 0,
  phase,
  scale: 0.5,
});

const ACTORS: readonly Actor[] = [
  walker(4, 40, 238, 7, true),
  walker(2, 150, 236, 8, true),
  walker(0, 330, 240, 6, true),
  walker(1, 400, 242, 6, true),
  walker(5, 560, 244, 7, true),
  walker(0, 260, 330, 8),
  walker(3, 400, 336, 8),
  walker(5, 600, 352, 9),
  walker(6, 80, 346, 15),
  flier(420, 120, 30, 1),
  flier(470, 104, 27, 4),
  flier(120, 140, 24, 2),
];

/** A long-neck herd walking home across the plain while a day goes by. */
export const createHerdScene: SceneFactory = async ({ gpu, events, assetsBaseUrl }) => {
  const globals = globalsBuffer(gpu.device);
  const scratch = globalsScratch();
  const frames = await loadFrames(assetsBaseUrl, FRAMES);
  const backdrop = await createBackdropPass(gpu, globals, "herd backdrop", BACKDROP_WGSL);
  const sprites = await createSpritePass(gpu, globals, frames, ACTORS, { wgsl: LOOK_WGSL });
  const draw = (pass: GPURenderPassEncoder): void => {
    backdrop.draw(pass);
    sprites.draw(pass);
  };
  events.caption(
    "A Late Jurassic herd: Brachiosaurus, Diplodocus, Camarasaurus, Stegosaurus, Camptosaurus",
  );
  return {
    resolution: RESOLUTION,
    render(time) {
      writeGlobals(gpu.device, globals, scratch, RESOLUTION, time);
      patrol(sprites, RESOLUTION[0], time);
      renderToCanvas(gpu, draw);
    },
    destroy() {
      sprites.destroy();
      globals.destroy();
    },
  };
};
