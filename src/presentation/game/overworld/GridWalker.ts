import type { GameObjects } from "phaser";
import type { Direction } from "@/domain/world/direction";
import { planStep } from "@/domain/world/movement";
import type { Terrain, TilePosition, WorldMap } from "@/domain/world/worldMap";
import type { InputController } from "../input/InputController";
import type { LegCovers } from "./legCovers";
import { PLAYER_SHEET, TILESET } from "../sprites/sheetLayouts";

const WALK_MS = 240;
const RUN_MS = 130;
/** A tap shorter than this only turns the player, so they can face things without stepping. */
const TURN_GRACE_MS = 90;

/**
 * Where an actor's feet (its sprite's bottom-centre origin) sit inside its tile. Bodies are taller
 * than a tile, so they rise into the tile above, which is what sells the 3/4 view.
 */
export const FEET_IN_TILE = { x: TILESET.tileSize / 2, y: TILESET.tileSize - 2 } as const;
export const SHADOW_IN_TILE = { x: TILESET.tileSize / 2, y: TILESET.tileSize - 4 } as const;

export const ACTOR_DEPTH = { shadow: 5, body: 10, legCover: 15 } as const;

/** Keeps bodies within their band; far larger than any map is tall in pixels. */
const DEPTH_PER_PIXEL = 1 / 100_000;

/** Actors lower on screen stand in front of those above them. */
export const actorDepth = (feetY: number): number => ACTOR_DEPTH.body + feetY * DEPTH_PER_PIXEL;

/** Everything drawn for one walking actor, moved together each frame. */
export interface ActorRig {
  readonly body: GameObjects.Sprite;
  readonly shadow: GameObjects.Image;
  /** Hides the actor's legs while it wades through ferns, reeds, brush or shallow water. */
  readonly legCover: GameObjects.Image;
}

export interface StepListener {
  onStepFinished(position: TilePosition, terrain: Terrain): void;
}

export function playerFrame(direction: Direction, step: 0 | 1 | 2 = 0): number {
  return PLAYER_SHEET.directions.indexOf(direction) * PLAYER_SHEET.framesPerDirection + step;
}

export class GridWalker {
  private tileX: number;
  private tileY: number;
  private facingDirection: Direction;
  private moving = false;
  private fromX = 0;
  private fromY = 0;
  private toX = 0;
  private toY = 0;
  private targetTerrain: Terrain = "walkable";
  private elapsed = 0;
  private duration = WALK_MS;
  private turnGrace = 0;
  private walkedLastFrame = false;
  private leadingFoot: 1 | 2 = 1;
  /** Direction already found blocked from the current tile; avoids re-planning every frame against a wall. */
  private blockedDirection: Direction | null = null;

  private readonly sprite: GameObjects.Sprite;

  constructor(
    private readonly rig: ActorRig,
    private readonly map: WorldMap,
    private readonly legCovers: LegCovers,
    start: TilePosition,
    facing: Direction,
    private readonly listener: StepListener,
    /** The set battles whose creatures stand in the way right now. */
    private readonly waitingSetBattles: () => ReadonlySet<string>,
  ) {
    this.sprite = rig.body;
    rig.body.setOrigin(0.5, 1);
    rig.shadow.setOrigin(0.5, 0.5);
    rig.legCover.setOrigin(0, 0);
    rig.shadow.setDepth(ACTOR_DEPTH.shadow);
    rig.legCover.setDepth(ACTOR_DEPTH.legCover);
    this.tileX = start.x;
    this.tileY = start.y;
    this.facingDirection = facing;
    this.place(start.x * TILESET.tileSize, start.y * TILESET.tileSize);
    this.showLegCover(start);
    this.sprite.setFrame(playerFrame(facing));
  }

  get position(): TilePosition {
    return { x: this.tileX, y: this.tileY };
  }

  get facing(): Direction {
    return this.facingDirection;
  }

  get isMoving(): boolean {
    return this.moving;
  }

  update(delta: number, input: InputController, locked: boolean): void {
    if (this.moving) {
      this.advance(delta);
      return;
    }
    if (locked) {
      this.walkedLastFrame = false;
      return;
    }

    const direction = input.heldDirection();
    if (direction === null) {
      this.turnGrace = 0;
      this.blockedDirection = null;
      this.walkedLastFrame = false;
      this.sprite.setFrame(playerFrame(this.facingDirection));
      return;
    }

    if (direction === this.blockedDirection) return;
    if (direction !== this.facingDirection) {
      this.facingDirection = direction;
      this.sprite.setFrame(playerFrame(direction));
      if (!this.walkedLastFrame) {
        this.turnGrace = TURN_GRACE_MS;
        return;
      }
    }
    if (this.turnGrace > 0) {
      this.turnGrace -= delta;
      return;
    }

    const plan = planStep(this.map, this.position, direction, this.waitingSetBattles());
    if (plan.kind === "blocked") {
      this.blockedDirection = direction;
      this.walkedLastFrame = false;
      return;
    }
    this.blockedDirection = null;
    this.startStep(plan.to, plan.terrain, input.isDown("b") ? RUN_MS : WALK_MS);
  }

  private startStep(to: TilePosition, terrain: Terrain, duration: number): void {
    const size = TILESET.tileSize;
    this.moving = true;
    this.elapsed = 0;
    this.duration = duration;
    this.fromX = this.tileX * size;
    this.fromY = this.tileY * size;
    this.toX = to.x * size;
    this.toY = to.y * size;
    this.tileX = to.x;
    this.tileY = to.y;
    this.targetTerrain = terrain;
    this.showLegCover(to);
    this.leadingFoot = this.leadingFoot === 1 ? 2 : 1;
    this.sprite.setFrame(playerFrame(this.facingDirection, this.leadingFoot));
  }

  private advance(delta: number): void {
    this.elapsed += delta;
    const t = Math.min(1, this.elapsed / this.duration);
    this.place(this.fromX + (this.toX - this.fromX) * t, this.fromY + (this.toY - this.fromY) * t);
    if (t >= 0.5) this.sprite.setFrame(playerFrame(this.facingDirection));
    if (t < 1) return;

    this.moving = false;
    this.walkedLastFrame = true;
    this.listener.onStepFinished(this.position, this.targetTerrain);
  }

  private place(x: number, y: number): void {
    const px = Math.round(x);
    const py = Math.round(y);
    const feetY = py + FEET_IN_TILE.y;
    this.rig.body.setPosition(px + FEET_IN_TILE.x, feetY).setDepth(actorDepth(feetY));
    this.rig.shadow.setPosition(px + SHADOW_IN_TILE.x, py + SHADOW_IN_TILE.y);
  }

  private showLegCover(tile: TilePosition): void {
    const frame = this.legCovers.frameAt(tile.x, tile.y);
    this.rig.legCover.setVisible(frame !== null);
    if (frame === null) return;
    this.rig.legCover
      .setFrame(frame)
      .setPosition(tile.x * TILESET.tileSize, tile.y * TILESET.tileSize);
  }
}
