import { DIRECTIONS, type Direction } from "@/domain/world/direction";

export const BUTTONS = ["up", "down", "left", "right", "a", "b", "start", "map"] as const;
export type Button = (typeof BUTTONS)[number];
export type InputSource = "keyboard" | "touch";

const SOURCE_BIT: Readonly<Record<InputSource, number>> = { keyboard: 1, touch: 2 };
const INDEX = Object.fromEntries(BUTTONS.map((button, index) => [button, index])) as Readonly<
  Record<Button, number>
>;

/**
 * Collects button state from every input source and exposes a per-frame snapshot.
 * Call `update()` exactly once per frame; reads in between are stable and allocation-free.
 */
export class InputController {
  private readonly held = new Uint8Array(BUTTONS.length);
  /** Presses seen since the last update, so a tap shorter than one frame still registers. */
  private readonly latched = new Uint8Array(BUTTONS.length);
  private readonly current = new Uint8Array(BUTTONS.length);
  private readonly previous = new Uint8Array(BUTTONS.length);
  private lastDirection: Direction | null = null;

  press(button: Button, source: InputSource): void {
    const index = INDEX[button];
    this.held[index] = (this.held[index] ?? 0) | SOURCE_BIT[source];
    this.latched[index] = 1;
    if (isDirection(button)) this.lastDirection = button;
  }

  release(button: Button, source: InputSource): void {
    const index = INDEX[button];
    this.held[index] = (this.held[index] ?? 0) & ~SOURCE_BIT[source];
  }

  releaseAll(source: InputSource): void {
    for (const button of BUTTONS) this.release(button, source);
  }

  update(): void {
    this.previous.set(this.current);
    for (let i = 0; i < BUTTONS.length; i += 1) {
      this.current[i] = (this.held[i] ?? 0) !== 0 || this.latched[i] === 1 ? 1 : 0;
    }
    this.latched.fill(0);
  }

  isDown(button: Button): boolean {
    return this.current[INDEX[button]] === 1;
  }

  justPressed(button: Button): boolean {
    const index = INDEX[button];
    return this.current[index] === 1 && this.previous[index] === 0;
  }

  /** A or Start: keyboard players reach for Enter to confirm, so both pick and advance. */
  confirmPressed(): boolean {
    return this.justPressed("a") || this.justPressed("start");
  }

  /** The most recently pressed direction that is still held, so rolling between keys feels natural. */
  heldDirection(): Direction | null {
    if (this.lastDirection !== null && this.isDown(this.lastDirection)) return this.lastDirection;
    for (const direction of DIRECTIONS) if (this.isDown(direction)) return direction;
    return null;
  }
}

function isDirection(button: Button): button is Direction {
  return button === "up" || button === "down" || button === "left" || button === "right";
}
