"use client";

import { useRef, type PointerEvent } from "react";
import type { Direction } from "@/domain/world/direction";
import type { Button, InputController } from "@/presentation/game/input/InputController";
import styles from "./TouchControls.module.css";

interface TouchControlsProps {
  readonly input: InputController;
}

/** Dead zone in the centre of the D-pad, as a fraction of its radius. */
const DEAD_ZONE = 0.2;

function directionFrom(event: PointerEvent<HTMLElement>): Direction | null {
  const rect = event.currentTarget.getBoundingClientRect();
  const dx = (event.clientX - rect.left) / rect.width - 0.5;
  const dy = (event.clientY - rect.top) / rect.height - 0.5;
  if (Math.hypot(dx, dy) < DEAD_ZONE / 2) return null;
  if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? "left" : "right";
  return dy < 0 ? "up" : "down";
}

/** Writes straight into the input controller; React state is never touched per press. */
export function TouchControls({ input }: TouchControlsProps) {
  const activeDirection = useRef<Direction | null>(null);

  const setDirection = (direction: Direction | null): void => {
    if (direction === activeDirection.current) return;
    if (activeDirection.current) input.release(activeDirection.current, "touch");
    if (direction) input.press(direction, "touch");
    activeDirection.current = direction;
  };

  const padHandlers = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      setDirection(directionFrom(event));
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId))
        setDirection(directionFrom(event));
    },
    onPointerUp: () => setDirection(null),
    onPointerCancel: () => setDirection(null),
    onLostPointerCapture: () => setDirection(null),
  };

  const buttonHandlers = (button: Button) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      input.press(button, "touch");
    },
    onPointerUp: () => input.release(button, "touch"),
    onPointerCancel: () => input.release(button, "touch"),
    onLostPointerCapture: () => input.release(button, "touch"),
  });

  return (
    <div className={styles.controls}>
      <div className={styles.pad} role="group" aria-label="Directional pad" {...padHandlers}>
        <span className={styles.padUp} />
        <span className={styles.padDown} />
        <span className={styles.padLeft} />
        <span className={styles.padRight} />
        <span className={styles.padCenter} />
      </div>
      <div className={styles.system}>
        <button type="button" className={styles.small} aria-label="Map" {...buttonHandlers("map")}>
          MAP
        </button>
        <button
          type="button"
          className={styles.small}
          aria-label="Start"
          {...buttonHandlers("start")}
        >
          START
        </button>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.b} aria-label="B" {...buttonHandlers("b")}>
          B
        </button>
        <button type="button" className={styles.a} aria-label="A" {...buttonHandlers("a")}>
          A
        </button>
      </div>
    </div>
  );
}
