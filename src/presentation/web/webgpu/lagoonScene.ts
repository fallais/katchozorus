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

/** The water the swimmers and the backdrop share: where the surface sits and how deep reads. */
const WATER_WGSL = /* wgsl */ `
const SURFACE = 54.0;

fn surfaceAt(x: f32) -> f32 {
  return SURFACE + sin(x * 0.045 + g.time * 1.4) * 1.5 + sin(x * 0.11 - g.time * 2.1) * 0.8;
}

fn depthAt(y: f32) -> f32 {
  return clamp((y - SURFACE) / (g.res.y - SURFACE), 0.0, 1.0);
}

fn waterAt(d: f32) -> vec3f {
  let shallow = vec3f(0.22, 0.62, 0.66);
  let mid = vec3f(0.07, 0.33, 0.46);
  let deep = vec3f(0.02, 0.10, 0.20);
  return mix(mix(shallow, mid, smoothstep(0.0, 0.45, d)), deep, smoothstep(0.4, 1.0, d));
}

fn caustic(p: vec2f) -> f32 {
  let a = noise2(p * vec2f(0.06, 0.09) + vec2f(g.time * 0.35, g.time * 0.2));
  let b = noise2(p * vec2f(0.08, 0.06) - vec2f(g.time * 0.25, -g.time * 0.3));
  return 1.0 - abs(a - b) * 6.0;
}
`;

const BACKDROP_WGSL =
  WATER_WGSL +
  /* wgsl */ `
@fragment
fn fsBackdrop(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let p = floor(frag.xy);
  let top = surfaceAt(p.x);
  if (p.y < top) {
    let y01 = p.y / SURFACE;
    var c = mix(vec3f(0.42, 0.66, 0.86), vec3f(0.86, 0.93, 0.92), band(y01, 6.0, p));
    let cloud = noise2(vec2f(p.x * 0.015 + g.time * 0.02, p.y * 0.08));
    if (cloud > 0.62 + bayer(p) * 0.08 && p.y < SURFACE - 12.0) { c = vec3f(0.97, 0.98, 0.96); }
    let isle = SURFACE - 4.0 - noise1(p.x * 0.03 + 9.0) * 18.0 * smoothstep(380.0, 450.0, p.x) * (1.0 - smoothstep(560.0, 620.0, p.x));
    if (p.y > isle) { c = vec3f(0.30, 0.42, 0.30); }
    return vec4f(c, 1.0);
  }
  if (p.y < top + 1.0) { return vec4f(0.92, 0.98, 0.96, 1.0); }

  let d = depthAt(p.y);
  var c = waterAt(band(d, 9.0, p));

  // Light comes down in slanting shafts that drift and fade with depth.
  let shaft = noise1((p.x + p.y * 0.45) * 0.025 + g.time * 0.12);
  if (shaft > 0.62 + bayer(p) * 0.12) { c += vec3f(0.07, 0.10, 0.09) * (1.0 - d); }

  let floorY = g.res.y - 26.0 - noise1(p.x * 0.02 + 4.0) * 16.0;
  if (p.y > floorY) {
    let s = (p.y - floorY) / 40.0;
    c = mix(vec3f(0.55, 0.50, 0.36), vec3f(0.24, 0.24, 0.22), band(s, 3.0, p));
    if (caustic(p) > 0.65) { c += vec3f(0.10, 0.12, 0.08); }
    if (hash21(p) > 0.95) { c *= 0.86; }
  } else if (caustic(p) > 0.8 && d < 0.35) {
    c += vec3f(0.05, 0.07, 0.06);
  }

  // Weed stands in clumps, swaying more the higher it grows.
  let clump = floor(p.x / 9.0);
  let seed = hash11(clump * 1.7);
  if (seed > 0.72) {
    let rise = floorY - p.y;
    let tall = 20.0 + seed * 70.0;
    let sway = sin(g.time * 1.3 + seed * 20.0 + rise * 0.07) * rise * 0.07;
    let stem = clump * 9.0 + 4.0 + sway;
    if (rise > 0.0 && rise < tall && abs(p.x - stem) < 1.5 - rise / tall) {
      c = mix(vec3f(0.18, 0.42, 0.22), vec3f(0.30, 0.56, 0.28), step(0.5, fract(rise * 0.1)));
      c = mix(c, waterAt(d), d * 0.5);
    }
  }

  let mote = hash21(vec2f(floor(p.x / 2.0), floor((p.y + g.time * 6.0) / 2.0)));
  if (mote > 0.997) { c += vec3f(0.12, 0.14, 0.12); }
  return vec4f(c, 1.0);
}
`;

const LOOK_WGSL =
  WATER_WGSL +
  /* wgsl */ `
fn warp(p: vec2f, screen: vec2f) -> vec2f {
  return vec2f(p.x + floor(sin(screen.y * 0.35 + g.time * 2.4) * 0.6 + 0.5), p.y);
}

fn shadowTint(screen: vec2f) -> vec3f {
  return vec3f(0.0);
}

fn shade(rgb: vec3f, screen: vec2f, haze: f32, gait: f32) -> vec4f {
  if (screen.y < surfaceAt(screen.x) + 1.0) { return vec4f(0.0); }
  let d = depthAt(screen.y);
  var c = mix(rgb, waterAt(d), clamp(d * 0.55 + haze, 0.0, 1.0));
  if (caustic(screen) > 0.75 && d < 0.5) { c += vec3f(0.06, 0.08, 0.06); }
  return vec4f(c, 1.0);
}
`;

const FRAMES: readonly CreatureFrame[] = [
  { speciesId: "plesiosaurus", stage: "adult" },
  { speciesId: "ichthyosaurus", stage: "adult" },
  { speciesId: "ichthyosaurus", stage: "juvenile" },
  { speciesId: "liopleurodon", stage: "adult" },
  { speciesId: "perisphinctes", stage: "adult" },
  { speciesId: "belemnotheutis", stage: "adult" },
];

const swimmer = (
  frame: number,
  x: number,
  baseline: number,
  speed: number,
  haze: number,
  scale = 1,
): Actor => ({
  frame,
  x,
  baseline,
  speed,
  gait: "swim",
  haze,
  stride: 2,
  phase: x * 0.07,
  scale,
});

const ACTORS: readonly Actor[] = [
  swimmer(3, 120, 340, 9, 0.35),
  swimmer(4, 40, 300, 4, 0.25, 0.5),
  swimmer(4, 520, 316, 3, 0.3, 0.5),
  swimmer(5, 300, 200, 14, 0.2, 0.5),
  swimmer(5, 330, 210, 14, 0.2, 0.5),
  swimmer(1, 420, 160, 22, 0.05),
  swimmer(2, 520, 178, 22, 0.05),
  swimmer(2, 560, 150, 22, 0.05),
  swimmer(0, 200, 236, 15, 0),
];

/** A Jurassic lagoon seen from below the surface, with light coming down through the water. */
export const createLagoonScene: SceneFactory = async ({ gpu, events, assetsBaseUrl }) => {
  const globals = globalsBuffer(gpu.device);
  const scratch = globalsScratch();
  const frames = await loadFrames(assetsBaseUrl, FRAMES);
  const backdrop = await createBackdropPass(gpu, globals, "lagoon backdrop", BACKDROP_WGSL);
  const sprites = await createSpritePass(gpu, globals, frames, ACTORS, { wgsl: LOOK_WGSL });
  const draw = (pass: GPURenderPassEncoder): void => {
    backdrop.draw(pass);
    sprites.draw(pass);
  };
  events.caption(
    "A Jurassic sea: Plesiosaurus, Ichthyosaurus, Liopleurodon, ammonites and belemnites",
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
