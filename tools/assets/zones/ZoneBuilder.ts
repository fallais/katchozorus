import type { Direction } from "../../../src/domain/world/direction";
import { noise } from "../painter";
import { TILES, type TileName } from "../tileset";

/** A tile position, `[x, y]`. */
export type Point = readonly [number, number];

export type Edge = "north" | "south" | "west" | "east";

/** Where a trail leaves the map: the warp over its last tiles and the spot just inside to arrive on. */
export interface Exit {
  readonly warp: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  };
  readonly arrival: { readonly x: number; readonly y: number; readonly facing: Direction };
}

const INWARD_STEP: Readonly<Record<Edge, Point>> = {
  north: [0, 1],
  south: [0, -1],
  west: [1, 0],
  east: [-1, 0],
};

const INWARD: Readonly<Record<Edge, Direction>> = {
  north: "down",
  south: "up",
  west: "right",
  east: "left",
};

/** Smooth noise in [0, 1): random values on a lattice `scale` tiles apart, blended in between. */
function valueNoise(x: number, y: number, scale: number, seed: number): number {
  const gx = x / scale;
  const gy = y / scale;
  const x0 = Math.floor(gx);
  const y0 = Math.floor(gy);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const tx = smooth(gx - x0);
  const ty = smooth(gy - y0);
  const corner = (cx: number, cy: number) => noise(cx, cy, seed);
  const top = corner(x0, y0) + (corner(x0 + 1, y0) - corner(x0, y0)) * tx;
  const bottom = corner(x0, y0 + 1) + (corner(x0 + 1, y0 + 1) - corner(x0, y0 + 1)) * tx;
  return top + (bottom - top) * ty;
}

/** Catmull-Rom spline through `points`, sampled every `step` tiles. */
function spline(points: readonly Point[], step: number): Point[] {
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last) return [];
  const padded = [first, ...points, last];
  const samples: Point[] = [];
  for (let i = 1; i < padded.length - 2; i += 1) {
    const [p0, p1, p2, p3] = [padded[i - 1], padded[i], padded[i + 1], padded[i + 2]];
    if (!p0 || !p1 || !p2 || !p3) continue;
    const count = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let s = 0; s < count; s += 1) {
      const t = s / count;
      const at = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t * t +
          (-a + 3 * b - 3 * c + d) * t ** 3);
      samples.push([at(p0[0], p1[0], p2[0], p3[0]), at(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  samples.push(last);
  return samples;
}

export interface TrailOptions {
  readonly tile: TileName;
  /** Tiles within this distance of the centre line become trail. */
  readonly radius: number;
  /** Ragged margin painted next to the trail, onto `frayOn` tiles only. */
  readonly fray?: { readonly tile: TileName; readonly on: readonly TileName[] };
  /** Tiles the trail runs through without replacing, such as a ford's shallows. */
  readonly keep?: readonly TileName[];
}

export interface ScatterOptions {
  readonly on: readonly TileName[];
  /** Chance per eligible tile. */
  readonly density: number;
  /** Tiles kept clear around trails, camps and marked spots. */
  readonly clearance?: number;
  /** Restricts scattering to a rectangle `[x, y, width, height]`. */
  readonly within?: readonly [number, number, number, number];
}

/** Where to look for a gathering spot. */
export interface SpotRequest {
  /** The spot is put on the closest suitable tile to this one. */
  readonly near: Point;
  /** Ground the spot may stand on. */
  readonly on: readonly TileName[];
  /** When set, the spot must be within two tiles of one of these. */
  readonly beside?: readonly TileName[];
}

const SOLID: ReadonlySet<TileName> = new Set(
  TILES.filter((tile) => "collides" in tile).map((tile) => tile.name),
);
const STEPS: readonly Point[] = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
];

/** The canvas of a zone in its own drawing coordinates, which may start left of or above 0. */
export interface ZoneBounds {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/**
 * Paints a zone tile by tile with organic shapes, so big maps get winding trails, ragged edges and
 * natural-looking groves instead of hand-drawn straight lines. Deterministic for a given seed.
 *
 * Every coordinate it takes or returns is in drawing coordinates: the canvas tile at `origin` is
 * drawing tile 0,0. That lets a zone drawn for a smaller map sit inside a larger canvas unchanged;
 * the blueprint is then moved by `origin` with `placeBlueprint`.
 */
export class ZoneBuilder {
  private readonly tiles: TileName[];
  /** Tiles that later scattering must keep clear of: trails, camps, signs and spawns. */
  private readonly reserved: boolean[];
  private salt = 0;
  readonly origin: Point;

  constructor(
    readonly width: number,
    readonly height: number,
    readonly fill: TileName,
    private readonly seed: number,
    origin: Point = [0, 0],
  ) {
    this.tiles = new Array<TileName>(width * height).fill(fill);
    this.reserved = new Array<boolean>(width * height).fill(false);
    this.origin = origin;
  }

  get bounds(): ZoneBounds {
    const [ox, oy] = this.origin;
    return { left: -ox, top: -oy, right: this.width - 1 - ox, bottom: this.height - 1 - oy };
  }

  get(x: number, y: number): TileName | undefined {
    const [cx, cy] = this.toCanvas([x, y]);
    return this.onCanvas(cx, cy) ? this.tiles[cy * this.width + cx] : undefined;
  }

  inside(x: number, y: number): boolean {
    const [cx, cy] = this.toCanvas([x, y]);
    return this.onCanvas(cx, cy);
  }

  /** Fills a ragged band along every edge, `depth` tiles deep plus up to `roughness` more. */
  border(tile: TileName, depth: number, roughness: number): this {
    const seed = this.nextSeed();
    this.each((x, y) => {
      const edge = Math.min(x, y, this.width - 1 - x, this.height - 1 - y);
      const [dx, dy] = this.toDrawing(x, y);
      if (edge < depth + roughness * valueNoise(dx, dy, 4, seed)) this.set(x, y, tile);
    });
    return this;
  }

  /** A lumpy ellipse; `roughness` around 0.3–0.5 keeps it recognisably round. */
  blob(
    center: Point,
    radius: Point,
    tile: TileName,
    options: { readonly roughness?: number; readonly only?: readonly TileName[] } = {},
  ): this {
    const { roughness = 0.4, only } = options;
    const seed = this.nextSeed();
    const [cx, cy] = this.toCanvas(center);
    const [rx, ry] = radius;
    this.each((x, y) => {
      const distance = Math.hypot((x - cx) / rx, (y - cy) / ry);
      const [dx, dy] = this.toDrawing(x, y);
      const edge = 1 + roughness * (valueNoise(dx, dy, 3, seed) - 0.5) * 2;
      if (distance > edge) return;
      if (only && !only.includes(this.tileAt(x, y))) return;
      this.set(x, y, tile);
    });
    return this;
  }

  /** A winding trail (or river) through `points`, smoothed into a curve. */
  trail(points: readonly Point[], options: TrailOptions): this {
    const seed = this.nextSeed();
    const { radius, fray, keep = [] } = options;
    const reach = radius + (fray ? 1.5 : 0);
    const nearest = new Array<number>(this.width * this.height).fill(Infinity);
    for (const [px, py] of spline(
      points.map((point) => this.toCanvas(point)),
      0.25,
    )) {
      for (let y = Math.floor(py - reach); y <= Math.ceil(py + reach); y += 1) {
        for (let x = Math.floor(px - reach); x <= Math.ceil(px + reach); x += 1) {
          if (!this.onCanvas(x, y)) continue;
          const index = y * this.width + x;
          nearest[index] = Math.min(nearest[index] ?? Infinity, Math.hypot(x - px, y - py));
        }
      }
    }
    this.each((x, y) => {
      const distance = nearest[y * this.width + x] ?? Infinity;
      const current = this.tileAt(x, y);
      const [dx, dy] = this.toDrawing(x, y);
      if (distance <= radius) {
        if (!keep.includes(current)) this.set(x, y, options.tile);
        this.reserved[y * this.width + x] = true;
      } else if (
        fray &&
        distance <= reach &&
        fray.on.includes(current) &&
        valueNoise(dx, dy, 2, seed) > 0.4
      ) {
        this.set(x, y, fray.tile);
      }
    });
    return this;
  }

  /** Sprinkles single tiles (or the bases of two-tile plants) over suitable ground. */
  scatter(tile: TileName, options: ScatterOptions): this {
    const seed = this.nextSeed();
    const { on, density, clearance = 1, within } = options;
    this.each((x, y) => {
      const [dx, dy] = this.toDrawing(x, y);
      if (within) {
        const [wx, wy, ww, wh] = within;
        if (dx < wx || dy < wy || dx >= wx + ww || dy >= wy + wh) return;
      }
      if (!on.includes(this.tileAt(x, y)) || noise(dx, dy, seed) >= density) return;
      if (this.nearReserved(x, y, clearance)) return;
      this.set(x, y, tile);
    });
    return this;
  }

  /** Places a prefab drawn as text; spaces leave the ground untouched. Reserves a margin around it. */
  stamp(at: Point, rows: readonly string[], legend: Readonly<Record<string, TileName>>): this {
    const [left, top] = this.toCanvas(at);
    rows.forEach((row, dy) =>
      [...row].forEach((char, dx) => {
        if (char === " ") return;
        const tile = legend[char];
        if (!tile) throw new Error(`Prefab uses unknown character "${char}"`);
        this.set(left + dx, top + dy, tile);
      }),
    );
    const width = Math.max(...rows.map((row) => row.length));
    this.reserve([at[0] - 1, at[1] - 1], [width + 2, rows.length + 2]);
    return this;
  }

  /** Sets single tiles, for hand-placed details. */
  put(tile: TileName, ...points: readonly Point[]): this {
    for (const point of points) {
      const [x, y] = this.toCanvas(point);
      this.set(x, y, tile);
    }
    return this;
  }

  /** Keeps scattering away from a rectangle without changing its tiles. */
  reserve(at: Point, size: Point): this {
    const [left, top] = this.toCanvas(at);
    const [width, height] = size;
    for (let y = top; y < top + height; y += 1) {
      for (let x = left; x < left + width; x += 1) {
        if (this.onCanvas(x, y)) this.reserved[y * this.width + x] = true;
      }
    }
    return this;
  }

  /**
   * Finds where a trail of `tile` crosses `edge`, taking the run of trail tiles closest to `near`
   * along that edge, so warps and arrival spots always line up with the painted trail.
   */
  exit(edge: Edge, tile: TileName, near: number): Exit {
    const vertical = edge === "west" || edge === "east";
    const length = vertical ? this.height : this.width;
    const canvasNear = near + (vertical ? this.origin[1] : this.origin[0]);
    const fixed = { north: 0, south: this.height - 1, west: 0, east: this.width - 1 }[edge];
    const cell = (i: number): Point => (vertical ? [fixed, i] : [i, fixed]);
    const isTrail = (i: number) => {
      const [x, y] = cell(i);
      return this.tileAt(x, y) === tile;
    };

    let best: { start: number; end: number } | null = null;
    for (let i = 0; i < length; i += 1) {
      if (!isTrail(i) || (i > 0 && isTrail(i - 1))) continue;
      let end = i;
      while (end + 1 < length && isTrail(end + 1)) end += 1;
      const distance = Math.min(Math.abs(i - canvasNear), Math.abs(end - canvasNear));
      const bestDistance = best
        ? Math.min(Math.abs(best.start - canvasNear), Math.abs(best.end - canvasNear))
        : Infinity;
      if (distance < bestDistance) best = { start: i, end };
    }
    if (!best) throw new Error(`No ${tile} trail reaches the ${edge} edge`);

    const [x, y] = this.toDrawing(...cell(best.start));
    const size = best.end - best.start + 1;
    const [mx, my] = this.toDrawing(...cell(Math.floor((best.start + best.end) / 2)));
    const [dx, dy] = INWARD_STEP[edge];
    return {
      warp: { x, y, width: vertical ? 1 : size, height: vertical ? size : 1 },
      arrival: { x: mx + dx, y: my + dy, facing: INWARD[edge] },
    };
  }

  /**
   * Picks a tile for each gathering spot, after everything else is painted: open ground the player
   * can walk up to from `from`, off trails and camps, and never where it would wall off any tile
   * that could be reached before. Chosen tiles are reserved so later spots keep apart.
   */
  spots(from: Point, requests: readonly SpotRequest[]): Point[] {
    const blocked = new Set<number>();
    const reachable = this.reachableFrom(this.toCanvas(from), blocked);
    return requests.map((request) => {
      const [nx, ny] = this.toCanvas(request.near);
      const candidates = [...reachable]
        .filter((index) => {
          const x = index % this.width;
          const y = Math.floor(index / this.width);
          return (
            !this.reserved[index] &&
            request.on.includes(this.tileAt(x, y)) &&
            (request.beside === undefined || this.nearTile(x, y, request.beside, 2))
          );
        })
        .sort((a, b) => this.distance(a, nx, ny) - this.distance(b, nx, ny));
      for (const index of candidates) {
        const trial = new Set([...blocked, index]);
        const still = this.reachableFrom(this.toCanvas(from), trial);
        if (still.size !== reachable.size - trial.size) continue;
        blocked.add(index);
        const point = this.toDrawing(index % this.width, Math.floor(index / this.width));
        this.reserve([point[0] - 1, point[1] - 1], [3, 3]);
        return point;
      }
      throw new Error(`No room for a gathering spot near ${request.near[0]},${request.near[1]}`);
    });
  }

  rows(): TileName[][] {
    return Array.from({ length: this.height }, (_, y) =>
      this.tiles.slice(y * this.width, (y + 1) * this.width),
    );
  }

  private toCanvas([x, y]: Point): Point {
    return [x + this.origin[0], y + this.origin[1]];
  }

  private toDrawing(x: number, y: number): Point {
    return [x - this.origin[0], y - this.origin[1]];
  }

  private onCanvas(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  private tileAt(x: number, y: number): TileName {
    return this.tiles[y * this.width + x] ?? this.fill;
  }

  private set(x: number, y: number, tile: TileName): void {
    if (this.onCanvas(x, y)) this.tiles[y * this.width + x] = tile;
  }

  private reachableFrom([x, y]: Point, blocked: ReadonlySet<number>): Set<number> {
    const start = y * this.width + x;
    if (SOLID.has(this.tileAt(x, y))) throw new Error(`Spot search starts on a solid tile`);
    const seen = new Set([start]);
    const queue = [start];
    for (let index = queue.pop(); index !== undefined; index = queue.pop()) {
      const cx = index % this.width;
      const cy = Math.floor(index / this.width);
      for (const [dx, dy] of STEPS) {
        const tx = cx + dx;
        const ty = cy + dy;
        const next = ty * this.width + tx;
        if (!this.onCanvas(tx, ty) || seen.has(next) || blocked.has(next)) continue;
        if (SOLID.has(this.tileAt(tx, ty))) continue;
        seen.add(next);
        queue.push(next);
      }
    }
    return seen;
  }

  private nearTile(x: number, y: number, tiles: readonly TileName[], radius: number): boolean {
    for (let dy = -radius; dy <= radius; dy += 1) {
      for (let dx = -radius; dx <= radius; dx += 1) {
        const [tx, ty] = [x + dx, y + dy];
        if (this.onCanvas(tx, ty) && tiles.includes(this.tileAt(tx, ty))) return true;
      }
    }
    return false;
  }

  private distance(index: number, x: number, y: number): number {
    return Math.hypot((index % this.width) - x, Math.floor(index / this.width) - y);
  }

  private nearReserved(x: number, y: number, clearance: number): boolean {
    for (let dy = -clearance; dy <= clearance; dy += 1) {
      for (let dx = -clearance; dx <= clearance; dx += 1) {
        if (this.onCanvas(x + dx, y + dy) && this.reserved[(y + dy) * this.width + x + dx]) {
          return true;
        }
      }
    }
    return false;
  }

  private each(visit: (x: number, y: number) => void): void {
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) visit(x, y);
    }
  }

  private nextSeed(): number {
    this.salt += 1;
    return this.seed * 1000 + this.salt;
  }
}
