import type { Scene, Types } from "phaser";
import type { InputController } from "../input/InputController";
import type { Menu } from "./Menu";
import type { Typewriter } from "./Typewriter";

type Step = (delta: number) => boolean;

/**
 * Lets a scene write its flow as async steps. The scene's `update` calls `update` here, which
 * drives whichever step is currently waiting, so input stays frame-synchronous.
 */
export class SceneFlow {
  private pending: Step | null = null;

  constructor(
    private readonly scene: Scene,
    private readonly controls: InputController,
  ) {}

  reset(): void {
    this.pending = null;
  }

  update(delta: number): void {
    this.pending?.(delta);
  }

  until(step: Step): Promise<void> {
    return new Promise((resolve) => {
      this.pending = (delta) => {
        if (!step(delta)) return false;
        this.pending = null;
        resolve();
        return true;
      };
    });
  }

  /** Resolves with the chosen index, or `null` when cancelled. */
  choose(menu: Menu, cancelable: boolean, onMove?: () => void): Promise<number | null> {
    return new Promise((resolve) => {
      this.pending = () => {
        const event = menu.update(this.controls, cancelable);
        if (event === "moved") onMove?.();
        if (event !== "chosen" && event !== "cancelled") return false;
        this.pending = null;
        resolve(event === "chosen" ? menu.index : null);
        return true;
      };
    });
  }

  say(typewriter: Typewriter, text: string): Promise<void> {
    typewriter.start(text);
    return this.until((delta) => typewriter.update(delta, this.controls) === "done");
  }

  tween(config: Types.Tweens.TweenBuilderConfig): Promise<void> {
    return new Promise((resolve) => {
      this.scene.tweens.add({ ...config, onComplete: () => resolve() });
    });
  }

  wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      this.scene.time.delayedCall(ms, resolve);
    });
  }
}
