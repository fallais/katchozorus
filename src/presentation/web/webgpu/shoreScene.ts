import { FRAME, loadFrames, type CreatureFrame, type LoadedFrame } from "./creatureFrames";
import { createBackdropPass } from "./backdropPass";
import { renderToCanvas, type SceneFactory } from "./scene";
import {
  createSpritePass,
  type View,
  globalsBuffer,
  globalsScratch,
  MOTION_FLOATS,
  writeGlobals,
  type Actor,
  type Gait,
} from "./spritePass";

const RESOLUTION = [1280, 720] as const;
/**
 * Which part of the world a canvas of another shape keeps, as CSS `object-position` would: a
 * little right of centre, so a narrow screen still shows where the land meets the sea.
 */
export const SHORE_FOCUS = [0.6, 0.5] as const;
/** Seconds a creature carries on after the mouse has left it. */
const LINGER = 1.4;
/** Texels of slack round a sprite's outline, so thin necks and legs are easy to catch. */
const REACH = 2;

/** Where things are: the horizon, the front edge where the land and sea are cut away, the coast. */
const WORLD_WGSL = /* wgsl */ `
const HORIZON = 380.0;
const CUT = 540.0;

fn shoreX(y: f32) -> f32 {
  return 690.0 + (y - HORIZON) * 0.95 + noise1(y * 0.045) * 26.0;
}

fn seabed(x: f32) -> f32 {
  let along = clamp((x - shoreX(CUT)) / 240.0, 0.0, 1.0);
  let k = 1.0 - (1.0 - along) * (1.0 - along);
  return CUT + 6.0 + k * 150.0 + noise1(x * 0.03) * 7.0 * k;
}

fn fbm(p: vec2f) -> f32 {
  var sum = 0.0;
  var amp = 0.5;
  var q = p;
  for (var i = 0; i < 5; i++) {
    sum += noise2(q) * amp;
    q = q * 2.03 + vec2f(17.1, 9.3);
    amp *= 0.5;
  }
  return sum;
}

fn skyAt(y: f32) -> vec3f {
  let t = clamp(y / HORIZON, 0.0, 1.0);
  let top = vec3f(0.22, 0.42, 0.72);
  let mid = vec3f(0.55, 0.70, 0.86);
  let low = vec3f(0.99, 0.84, 0.64);
  return mix(mix(top, mid, smoothstep(0.0, 0.6, t)), low, smoothstep(0.55, 1.0, t));
}

fn waterAt(d: f32) -> vec3f {
  return mix(mix(vec3f(0.20, 0.58, 0.62), vec3f(0.06, 0.30, 0.44), smoothstep(0.0, 0.5, d)),
    vec3f(0.02, 0.12, 0.24), smoothstep(0.45, 1.0, d));
}

fn depthAt(y: f32) -> f32 {
  return clamp((y - CUT) / (g.res.y - CUT), 0.0, 1.0);
}

fn caustic(p: vec2f) -> f32 {
  let a = noise2(p * vec2f(0.035, 0.05) + vec2f(g.time * 0.3, g.time * 0.17));
  let b = noise2(p * vec2f(0.045, 0.035) - vec2f(g.time * 0.21, -g.time * 0.26));
  return smoothstep(0.86, 1.0, 1.0 - abs(a - b) * 5.0);
}
`;

const BACKDROP_WGSL =
  WORLD_WGSL +
  /* wgsl */ `
const SUN = vec2f(1010.0, 240.0);
const VOLCANO = 330.0;

fn mountains(x: f32) -> f32 {
  let fade = 1.0 - smoothstep(560.0, 820.0, x);
  let range = (fbm(vec2f(x * 0.004, 3.7)) - 0.25) * 150.0 * fade;
  let cone = pow(max(0.0, 1.0 - abs(x - VOLCANO) / 230.0), 1.4) * 190.0;
  let crater = max(0.0, 1.0 - abs(x - VOLCANO) / 16.0) * 10.0;
  return HORIZON - max(range, cone - crater) - 6.0 * fade;
}

fn hills(x: f32) -> f32 {
  let fade = 1.0 - smoothstep(600.0, 760.0, x);
  return HORIZON - (fbm(vec2f(x * 0.007, 11.2)) * 70.0 + 6.0) * fade;
}

fn sky(p: vec2f) -> vec3f {
  var c = skyAt(p.y);
  let toSun = distance(p, SUN);
  c += vec3f(1.0, 0.72, 0.42) * exp(-toSun * 0.012) * 0.55;
  if (toSun < 28.0) { c = mix(c, vec3f(1.0, 0.97, 0.86), smoothstep(28.0, 25.0, toSun)); }

  let drift = vec2f(g.time * 0.008, 0.0);
  let shape = fbm(vec2f(p.x * 0.0028, p.y * 0.009) + drift);
  let layer = smoothstep(40.0, 120.0, p.y) * (1.0 - smoothstep(230.0, 330.0, p.y));
  let cloud = smoothstep(0.5, 0.68, shape * layer + 0.18 * layer);
  let lit = fbm(vec2f(p.x * 0.0028, (p.y - 6.0) * 0.009) + drift);
  let tone = mix(vec3f(0.74, 0.66, 0.72), vec3f(1.0, 0.93, 0.84), smoothstep(0.0, 0.12, shape - lit + 0.06));
  c = mix(c, tone, cloud * 0.92);

  // Smoke rises from the crater and leans away from the wind as it climbs.
  let rise = mountains(VOLCANO) - p.y;
  if (rise > 0.0) {
    let lean = rise * rise * 0.0016;
    let spread = 10.0 + rise * 0.32;
    let across = (p.x - VOLCANO - lean) / spread;
    let puff = fbm(vec2f(across * 1.4, (p.y + g.time * 14.0) * 0.022));
    let plume = smoothstep(1.0, 0.2, abs(across)) * smoothstep(0.35, 0.65, puff) * (1.0 - smoothstep(180.0, 330.0, rise));
    c = mix(c, vec3f(0.42, 0.38, 0.40), plume * 0.8);
  }
  return c;
}

fn conifer(p: vec2f) -> f32 {
  let cell = floor(p.x / 26.0);
  let seed = hash11(cell * 3.1 + 0.7);
  let cx = cell * 26.0 + 6.0 + seed * 14.0;
  if (seed < 0.4 || cx > 600.0) { return 0.0; }
  let base = hills(cx) + 3.0;
  let tall = 22.0 + seed * 40.0;
  let up = base - p.y;
  if (up < 0.0 || up > tall) { return 0.0; }
  let along = up / tall;
  // Three tiers of branches, each wider at its foot, narrowing to a spire.
  let tier = fract(along * 3.0 + 0.15);
  let half = (1.0 - along) * tall * 0.26 * (0.55 + 0.45 * (1.0 - tier)) + 0.8;
  return select(0.0, 1.0, (abs(p.x - cx) < half && up > tall * 0.12) || abs(p.x - cx) < 1.0);
}

fn surface(p: vec2f) -> vec3f {
  let d = (p.y - HORIZON) / (CUT - HORIZON);
  let shore = shoreX(p.y);
  let haze = skyAt(HORIZON);
  if (p.x < shore) {
    let scale = 1.0 / (0.12 + d);
    let grass = fbm(vec2f(p.x * 0.02 * scale * 0.3, p.y * 0.25 * scale * 0.3));
    var c = mix(vec3f(0.34, 0.50, 0.24), vec3f(0.52, 0.62, 0.30), grass);
    c = mix(c, vec3f(0.40, 0.48, 0.22), smoothstep(0.55, 0.75, fbm(vec2f(p.x * 0.006, p.y * 0.04))));
    let beach = shore - p.x;
    let sandWidth = 18.0 + d * 46.0;
    if (beach < sandWidth) {
      c = mix(vec3f(0.90, 0.80, 0.60), vec3f(0.78, 0.68, 0.50), smoothstep(sandWidth * 0.35, 0.0, beach));
    }
    let wash = sin(g.time * 0.9 + p.y * 0.05) * 0.5 + 0.5;
    if (beach < 2.0 + wash * (4.0 + d * 8.0)) { c = mix(c, vec3f(0.95, 0.97, 0.94), 0.8); }
    return mix(haze, c, 0.35 + 0.65 * smoothstep(0.0, 0.5, d));
  }
  let sky = skyAt(HORIZON - (1.0 - d) * 160.0);
  var c = mix(mix(sky, vec3f(0.30, 0.56, 0.66), 0.55), vec3f(0.10, 0.40, 0.52), smoothstep(0.0, 1.0, d));
  let wave = sin(p.y * (0.25 + (1.0 - d) * 1.2) - g.time * 1.6 + noise1(p.x * 0.01) * 6.0);
  c += vec3f(0.03, 0.05, 0.05) * smoothstep(0.75, 1.0, wave) * (0.3 + d);
  let toSunColumn = abs(p.x - SUN.x) / (24.0 + d * 120.0);
  let n = noise2(vec2f(p.x * 0.21, p.y * 0.8) + vec2f(g.time * 0.7, -g.time * 1.3));
  let m = noise2(vec2f(p.x * 0.27, p.y * 1.1) - vec2f(g.time * 0.5, g.time * 0.9));
  let spark = smoothstep(0.5, 0.72, n * m);
  c += vec3f(1.0, 0.92, 0.74) * spark * exp(-toSunColumn * toSunColumn) * (0.5 + d * 0.4);
  return c;
}

fn earth(p: vec2f, top: f32) -> vec3f {
  let below = p.y - top;
  let warp = fbm(vec2f(p.x * 0.006, p.y * 0.01)) * 30.0;
  let layer = fract((p.y + warp) / 24.0);
  let which = floor((p.y + warp) / 24.0);
  let tones = array<vec3f, 4>(
    vec3f(0.55, 0.40, 0.28), vec3f(0.66, 0.52, 0.36), vec3f(0.47, 0.34, 0.26), vec3f(0.72, 0.60, 0.44),
  );
  var c = tones[u32(abs(which)) % 4u];
  c *= 0.9 + 0.1 * smoothstep(0.0, 0.15, layer);
  c *= 0.88 + 0.24 * noise2(p * 0.08);
  if (below < 10.0) { c = mix(vec3f(0.26, 0.20, 0.14), c, smoothstep(2.0, 10.0, below)); }
  if (below < 3.0 && p.x < shoreX(CUT) - 30.0) { c = vec3f(0.36, 0.52, 0.22); }

  // An ammonite turned to stone in the cut face.
  let fossil = p - vec2f(735.0, 592.0);
  let r = length(fossil);
  if (r < 30.0) {
    let spiral = fract(log(max(r, 1.0)) * 2.2 - atan2(fossil.y, fossil.x) / TAU);
    let rib = fract(atan2(fossil.y, fossil.x) / TAU * 34.0 + r * 0.02);
    let shell = mix(vec3f(0.86, 0.78, 0.62), vec3f(0.62, 0.52, 0.40), smoothstep(0.0, 0.25, spiral));
    c = mix(c, shell * (0.92 + 0.08 * step(0.5, rib)), smoothstep(30.0, 27.0, r));
  }
  return c;
}

fn underwater(p: vec2f) -> vec3f {
  let d = depthAt(p.y);
  var c = waterAt(d);
  let shaft = noise1((p.x + p.y * 0.5) * 0.012 + g.time * 0.08);
  c += vec3f(0.06, 0.09, 0.08) * smoothstep(0.6, 0.85, shaft) * (1.0 - d);
  c += vec3f(0.08, 0.10, 0.08) * caustic(p) * (1.0 - d) * 0.8;
  if (p.y < CUT + 2.0 + sin(p.x * 0.05 + g.time * 1.6) * 1.2) { c = mix(c, vec3f(0.85, 0.95, 0.94), 0.7); }

  let bed = seabed(p.x);
  let clump = floor(p.x / 14.0);
  let seed = hash11(clump * 1.9 + 0.3);
  if (seed > 0.7) {
    let rise = bed - p.y;
    let tall = 24.0 + seed * 70.0;
    let sway = sin(g.time * 1.1 + seed * 20.0 + rise * 0.05) * rise * 0.09;
    let stem = clump * 14.0 + 7.0 + sway;
    let width = 2.4 * (1.0 - rise / tall) + 0.6;
    if (rise > 0.0 && rise < tall && abs(p.x - stem) < width) {
      c = mix(mix(vec3f(0.20, 0.44, 0.24), vec3f(0.34, 0.60, 0.30), rise / tall), c, d * 0.45);
    }
  }
  let mote = hash21(vec2f(floor(p.x / 3.0), floor((p.y + g.time * 8.0) / 3.0)));
  c += vec3f(0.12, 0.15, 0.14) * step(0.998, mote) * (1.0 - d * 0.5);
  return c;
}

@fragment
fn fsBackdrop(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let p = worldAt(frag.xy);
  if (p.y >= CUT) {
    let bed = seabed(p.x);
    if (p.x > shoreX(CUT) - 4.0 && p.y < bed) { return vec4f(underwater(p), 1.0); }
    let sand = p.x > shoreX(CUT) - 4.0 && p.y < bed + 6.0;
    let c = earth(p, select(CUT, bed, p.x > shoreX(CUT) - 4.0));
    return vec4f(select(c, mix(c, vec3f(0.80, 0.70, 0.52), 0.7), sand), 1.0);
  }
  if (p.y >= HORIZON) { return vec4f(surface(p), 1.0); }
  let haze = skyAt(HORIZON);
  var c = sky(p);
  let far = mountains(p.x);
  if (p.y > far) {
    let lava = smoothstep(14.0, 0.0, abs(p.x - VOLCANO)) * smoothstep(far + 30.0, far, p.y);
    c = mix(vec3f(0.44, 0.42, 0.56), haze, 0.5 + 0.3 * smoothstep(far, HORIZON, p.y));
    c = mix(c, vec3f(0.95, 0.45, 0.20), lava * (0.45 + 0.25 * sin(g.time * 2.0)));
  }
  if (conifer(p) > 0.5) {
    c = mix(vec3f(0.20, 0.32, 0.22), haze, 0.42);
  }
  if (p.y > hills(p.x)) {
    c = mix(vec3f(0.26, 0.38, 0.24), haze, 0.35 * (1.0 - smoothstep(hills(p.x), HORIZON, p.y)));
  }
  return vec4f(c, 1.0);
}
`;

const LOOK_WGSL =
  WORLD_WGSL +
  /* wgsl */ `
fn warp(p: vec2f, screen: vec2f) -> vec2f {
  return p;
}

fn shadowTint(screen: vec2f) -> vec3f {
  return vec3f(0.10, 0.14, 0.05);
}

fn shade(rgb: vec3f, screen: vec2f, haze: f32, gait: f32) -> vec4f {
  if (gait > 2.5) {
    let lum = dot(rgb, vec3f(0.3, 0.59, 0.11));
    // Bone pressed into the rock: pale where the drawing is light, sunk into the stone elsewhere.
    let bone = mix(vec3f(0.40, 0.31, 0.23), vec3f(0.86, 0.79, 0.65), smoothstep(0.12, 0.75, lum));
    return vec4f(bone, 0.62);
  }
  if (gait > 0.5 && gait < 1.5) {
    if (screen.y < CUT + 2.0) { return vec4f(0.0); }
    let d = depthAt(screen.y);
    var c = mix(rgb * vec3f(0.85, 0.97, 1.0), waterAt(d), clamp(0.18 + d * 0.4 + haze, 0.0, 1.0));
    c += vec3f(0.07, 0.09, 0.07) * caustic(screen) * (1.0 - d);
    return vec4f(c, 1.0);
  }
  let warm = rgb * vec3f(1.06, 0.99, 0.90);
  return vec4f(mix(warm, skyAt(HORIZON), haze), 1.0);
}
`;

interface Creature {
  readonly frame: CreatureFrame;
  readonly gait: Gait;
  readonly x: number;
  readonly baseline: number;
  readonly speed: number;
  readonly scale?: number;
  readonly haze?: number;
  /** The columns its frame may roam between, for walkers and swimmers. */
  readonly range?: readonly [number, number];
}

const CREATURES: readonly Creature[] = [
  {
    frame: { speciesId: "diplodocus", stage: "adult" },
    gait: "walk",
    x: 470,
    baseline: 428,
    speed: 9,
    scale: 0.75,
    haze: 0.3,
    range: [380, 600],
  },
  {
    frame: { speciesId: "diplodocus", stage: "juvenile" },
    gait: "walk",
    x: 560,
    baseline: 432,
    speed: 9,
    scale: 0.75,
    haze: 0.3,
    range: [400, 620],
  },
  {
    frame: { speciesId: "brachiosaurus", stage: "adult" },
    gait: "walk",
    x: 170,
    baseline: 482,
    speed: 24,
    scale: 2,
    range: [60, 440],
  },
  {
    frame: { speciesId: "parasaurolophus", stage: "adult" },
    gait: "walk",
    x: 430,
    baseline: 500,
    speed: 30,
    scale: 1.5,
    range: [280, 520],
  },
  {
    frame: { speciesId: "quetzalcoatlus", stage: "adult" },
    gait: "walk",
    x: 620,
    baseline: 512,
    speed: 26,
    scale: 1.25,
    range: [540, 650],
  },
  {
    frame: { speciesId: "stegosaurus", stage: "adult" },
    gait: "walk",
    x: 20,
    baseline: 532,
    speed: 24,
    scale: 1.5,
    range: [-20, 480],
  },
  {
    frame: { speciesId: "triceratops", stage: "juvenile" },
    gait: "walk",
    x: 500,
    baseline: 542,
    speed: 30,
    scale: 1.5,
    range: [300, 560],
  },
  {
    frame: { speciesId: "pteranodon", stage: "adult" },
    gait: "glide",
    x: 960,
    baseline: 200,
    speed: 100,
  },
  {
    frame: { speciesId: "pteranodon", stage: "juvenile" },
    gait: "glide",
    x: 1150,
    baseline: 236,
    speed: 100,
    scale: 0.75,
  },
  {
    frame: { speciesId: "rhamphorhynchus", stage: "adult" },
    gait: "glide",
    x: 120,
    baseline: 170,
    speed: 110,
    scale: 0.75,
  },
  {
    frame: { speciesId: "tyrannosaurus", stage: "adult" },
    gait: "fossil",
    x: 330,
    baseline: 676,
    speed: 0,
  },
  {
    frame: { speciesId: "paradoxides", stage: "adult" },
    gait: "fossil",
    x: 70,
    baseline: 700,
    speed: 0,
    scale: 0.75,
  },
  {
    frame: { speciesId: "ichthyosaurus", stage: "adult" },
    gait: "swim",
    x: 900,
    baseline: 640,
    speed: 60,
    scale: 1.25,
    range: [880, 1120],
  },
  {
    frame: { speciesId: "ichthyosaurus", stage: "juvenile" },
    gait: "swim",
    x: 1080,
    baseline: 608,
    speed: 60,
    range: [860, 1150],
  },
  {
    frame: { speciesId: "plesiosaurus", stage: "adult" },
    gait: "swim",
    x: 1000,
    baseline: 702,
    speed: 44,
    scale: 1.25,
    range: [940, 1110],
  },
  {
    frame: { speciesId: "perisphinctes", stage: "adult" },
    gait: "swim",
    x: 1190,
    baseline: 714,
    speed: 16,
    scale: 0.75,
    range: [1060, 1200],
  },
];

/** Gliders drift across the sky on their own; the others keep still until the mouse wakes them. */
const DRIFT = 0.12;
/** Things in the water are never quite still. */
const WATER_IDLE = 0.2;

interface Live {
  readonly creature: Creature;
  readonly actor: Actor;
  readonly frame: LoadedFrame;
  x: number;
  facing: number;
  activity: number;
  glow: number;
  phase: number;
  linger: number;
}

const actorOf = (creature: Creature, frame: number): Actor => ({
  frame,
  x: creature.x,
  baseline: creature.baseline,
  speed: creature.speed,
  gait: creature.gait,
  haze: creature.haze ?? 0,
  stride: creature.gait === "glide" ? 1 : 2,
  phase: creature.x * 0.11,
  scale: creature.scale ?? 1,
});

function opaqueNear(frame: LoadedFrame, x: number, y: number): boolean {
  const { data } = frame.pixels;
  for (let dy = -REACH; dy <= REACH; dy += 1) {
    for (let dx = -REACH; dx <= REACH; dx += 1) {
      const px = x + dx;
      const py = y + dy;
      if (px < 0 || py < 0 || px >= FRAME || py >= FRAME) continue;
      if ((data[(py * FRAME + px) * 4 + 3] ?? 0) >= 128) return true;
    }
  }
  return false;
}

function covers(live: Live, at: readonly [number, number]): boolean {
  const { actor } = live;
  const size = FRAME * actor.scale;
  const left = Math.floor(live.x);
  const top = actor.baseline - size;
  if (at[0] < left || at[0] >= left + size || at[1] < top || at[1] >= top + size) return false;
  const column = Math.floor((at[0] - left) / actor.scale);
  const x = live.facing > 0 ? FRAME - 1 - column : column;
  return opaqueNear(live.frame, x, Math.floor((at[1] - top) / actor.scale));
}

function step(live: Live, hovered: boolean, dt: number, width: number): void {
  const { creature, actor } = live;
  live.linger = hovered ? LINGER : Math.max(0, live.linger - dt);
  const want = live.linger > 0 ? 1 : 0;
  const rate = want > live.activity ? 4 : 1.6;
  live.activity += (want - live.activity) * Math.min(1, dt * rate);
  live.glow += ((hovered ? 1 : 0) - live.glow) * Math.min(1, dt * 10);
  const pace =
    creature.gait === "fossil"
      ? 0
      : creature.gait === "glide"
        ? DRIFT + (1 - DRIFT) * live.activity
        : creature.gait === "swim"
          ? WATER_IDLE + (1 - WATER_IDLE) * live.activity
          : live.activity;
  live.phase += dt * (1.2 + creature.speed * 0.14) * pace;
  live.x += live.facing * creature.speed * pace * dt;
  const size = FRAME * actor.scale;
  if (creature.range === undefined) {
    if (live.x < -size) live.x += width + size;
    return;
  }
  const [min, max] = creature.range;
  if (live.x < min) live.facing = 1;
  if (live.x > max) live.facing = -1;
}

/** A coast where land, sky and sea meet; each creature comes alive while the mouse is on it. */
export const createShoreScene: SceneFactory = async ({ gpu, events, assetsBaseUrl }) => {
  const globals = globalsBuffer(gpu.device);
  const scratch = globalsScratch();
  const frames = await loadFrames(
    assetsBaseUrl,
    CREATURES.map((creature) => creature.frame),
  );
  const actors = CREATURES.map(actorOf);
  const backdrop = await createBackdropPass(gpu, globals, "shore backdrop", BACKDROP_WGSL);
  const sprites = await createSpritePass(gpu, globals, frames, actors, { wgsl: LOOK_WGSL });
  const lives: Live[] = sprites.actors.map((actor) => {
    const index = actors.indexOf(actor);
    const creature = CREATURES[index];
    const frame = frames[index];
    if (creature === undefined || frame === undefined)
      throw new Error("An actor lost its creature");
    return {
      creature,
      actor,
      frame,
      x: creature.x,
      facing: -1,
      activity: 0,
      glow: 0,
      phase: actor.phase,
      linger: 0,
    };
  });
  let view: View = { canvas: RESOLUTION, zoom: 1, origin: [0, 0] };
  let pointer: [number, number] | null = null;
  let hovered: Live | null = null;
  const draw = (pass: GPURenderPassEncoder): void => {
    backdrop.draw(pass);
    sprites.draw(pass);
  };
  const pick = (): Live | null => {
    if (pointer === null) return null;
    for (let i = lives.length - 1; i >= 0; i -= 1) {
      const live = lives[i];
      if (live !== undefined && covers(live, pointer)) return live;
    }
    return null;
  };
  events.caption("Point at a creature to wake it.");
  return {
    resolution: RESOLUTION,
    resize(width, height) {
      // Cover the canvas with the world, cropping whichever way it is too long.
      const zoom = Math.max(width / RESOLUTION[0], height / RESOLUTION[1]);
      view = {
        canvas: [width, height],
        zoom,
        origin: [
          (RESOLUTION[0] - width / zoom) * SHORE_FOCUS[0],
          (RESOLUTION[1] - height / zoom) * SHORE_FOCUS[1],
        ],
      };
    },
    pointer(at) {
      if (at === null) {
        pointer = null;
        return;
      }
      pointer = [at[0] / view.zoom + view.origin[0], at[1] / view.zoom + view.origin[1]];
    },
    render(time, dt) {
      const next = pick();
      if (next !== hovered) {
        hovered = next;
        events.hover(next === null ? null : next.creature.frame.speciesId);
      }
      const { motion } = sprites;
      lives.forEach((live, i) => {
        step(live, live === hovered, dt, RESOLUTION[0]);
        const at = i * MOTION_FLOATS;
        motion[at] = live.x;
        motion[at + 1] = 0;
        motion[at + 2] = live.activity;
        motion[at + 3] = live.phase;
        motion[at + 4] = live.glow;
        motion[at + 5] = live.facing;
      });
      sprites.upload();
      writeGlobals(gpu.device, globals, scratch, RESOLUTION, time, view);
      renderToCanvas(gpu, draw);
    },
    destroy() {
      sprites.destroy();
      globals.destroy();
    },
  };
};
