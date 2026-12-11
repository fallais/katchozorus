import { DIRECTIONS, opposite, type Direction } from "@/domain/world/direction";
import { neighbor } from "@/domain/world/movement";
import { terrainAt, warpAt, type TilePosition, type WorldMap } from "@/domain/world/worldMap";

export interface Place extends TilePosition {
  readonly mapId: string;
}

/** Where to stand, and which way to face, to reach something on a tile. */
export interface Approach extends Place {
  readonly facing: Direction;
}

/** Tiles someone or something stands on right now, on top of the maps' fixed terrain. */
export type Obstacles = readonly Place[];

export interface Walk {
  /** One direction per step; stepping onto a warp carries the player to its far side. */
  readonly directions: readonly Direction[];
  readonly facing: Direction;
}

/** Ways to face any tile of a rectangle from a free tile next to it. */
export function approachesTo(
  mapId: string,
  rect: TilePosition & { readonly width?: number; readonly height?: number },
): readonly Approach[] {
  const width = rect.width ?? 1;
  const height = rect.height ?? 1;
  const approaches: Approach[] = [];
  for (let dx = 0; dx < width; dx += 1) {
    for (let dy = 0; dy < height; dy += 1) {
      const target = { x: rect.x + dx, y: rect.y + dy };
      for (const direction of DIRECTIONS) {
        const from = neighbor(target, direction);
        const inside =
          from.x >= rect.x &&
          from.x < rect.x + width &&
          from.y >= rect.y &&
          from.y < rect.y + height;
        if (!inside) approaches.push({ mapId, ...from, facing: opposite(direction) });
      }
    }
  }
  return approaches;
}

/**
 * Shortest walks across every map at once, warps included. Tiles are numbered map after map so a
 * search needs only flat arrays, however often it runs.
 */
export class Navigator {
  private readonly offsets = new Map<string, number>();
  private readonly mapAt: WorldMap[] = [];
  private readonly fixedBlocks: Uint8Array;
  private readonly warpTargets: Int32Array;
  private readonly previous: Int32Array;
  private readonly how: Int8Array;
  private readonly queue: Int32Array;

  constructor(maps: ReadonlyMap<string, WorldMap>) {
    let total = 0;
    for (const map of maps.values()) {
      this.offsets.set(map.id, total);
      for (let i = 0; i < map.width * map.height; i += 1) this.mapAt.push(map);
      total += map.width * map.height;
    }
    this.fixedBlocks = new Uint8Array(total);
    this.warpTargets = new Int32Array(total).fill(-1);
    this.previous = new Int32Array(total);
    this.how = new Int8Array(total);
    this.queue = new Int32Array(total);

    for (const map of maps.values()) {
      for (let y = 0; y < map.height; y += 1) {
        for (let x = 0; x < map.width; x += 1) {
          const index = this.indexOf({ mapId: map.id, x, y });
          if (terrainAt(map, x, y) === "blocked") this.fixedBlocks[index] = 1;
          const warp = warpAt(map, x, y);
          if (warp === undefined) continue;
          const spawn = maps.get(warp.targetMapId)?.spawns.get(warp.targetSpawn);
          if (spawn === undefined) {
            throw new Error(`Warp on ${map.id} leads to a missing spawn ${warp.targetSpawn}`);
          }
          this.warpTargets[index] = this.indexOf({ mapId: warp.targetMapId, ...spawn });
        }
      }
      for (const spot of map.gatherSpots)
        this.fixedBlocks[this.indexOf({ mapId: map.id, ...spot })] = 1;
    }
  }

  private indexOf({ mapId, x, y }: Place): number {
    const offset = this.offsets.get(mapId);
    const map = offset === undefined ? undefined : this.mapAt[offset];
    if (offset === undefined || map === undefined) throw new Error(`Unknown map: ${mapId}`);
    if (x < 0 || y < 0 || x >= map.width || y >= map.height) return -1;
    return offset + y * map.width + x;
  }

  private placeOf(index: number): Place {
    const map = this.mapAt[index];
    const offset = map === undefined ? undefined : this.offsets.get(map.id);
    if (map === undefined || offset === undefined) throw new RangeError(`No tile ${index}`);
    const local = index - offset;
    return { mapId: map.id, x: local % map.width, y: Math.floor(local / map.width) };
  }

  /** Where a step leads: the tile itself, or the far side when it is a warp. */
  landing(place: Place): Place {
    const index = this.indexOf(place);
    const target = index === -1 ? -1 : (this.warpTargets[index] ?? -1);
    return target === -1 ? place : this.placeOf(target);
  }

  /** The shortest walk to any of the approaches, or `null` when none can be reached. */
  walkTo(from: Place, approaches: readonly Approach[], obstacles: Obstacles): Walk | null {
    const start = this.indexOf(from);
    if (start === -1) throw new RangeError(`${from.mapId} has no tile ${from.x},${from.y}`);
    const goals = new Map<number, Direction>();
    for (const approach of approaches) {
      const index = this.indexOf(approach);
      if (index !== -1 && !goals.has(index)) goals.set(index, approach.facing);
    }
    const blocked = new Set<number>();
    for (const obstacle of obstacles) {
      const index = this.indexOf(obstacle);
      if (index !== -1) blocked.add(index);
    }

    this.previous.fill(-2);
    this.previous[start] = -1;
    let head = 0;
    let tail = 0;
    this.queue[tail++] = start;
    while (head < tail) {
      const current = this.queue[head++] ?? -1;
      const facing = goals.get(current);
      if (facing !== undefined) return { directions: this.directionsTo(current), facing };
      const place = this.placeOf(current);
      for (let d = 0; d < DIRECTIONS.length; d += 1) {
        const direction = DIRECTIONS[d] ?? "up";
        const step = this.indexOf({ mapId: place.mapId, ...neighbor(place, direction) });
        if (step === -1 || this.fixedBlocks[step] === 1 || blocked.has(step)) continue;
        const warped = this.warpTargets[step] ?? -1;
        const next = warped === -1 ? step : warped;
        if (this.previous[next] !== -2) continue;
        this.previous[next] = current;
        this.how[next] = d;
        this.queue[tail++] = next;
      }
    }
    return null;
  }

  private directionsTo(goal: number): Direction[] {
    const directions: Direction[] = [];
    for (let at = goal; (this.previous[at] ?? -1) >= 0; at = this.previous[at] ?? -1) {
      directions.push(DIRECTIONS[this.how[at] ?? 0] ?? "up");
    }
    return directions.reverse();
  }
}
