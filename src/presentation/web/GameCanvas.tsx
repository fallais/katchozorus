"use client";

import { useEffect, useRef, useState } from "react";
import type { GameServices } from "@/presentation/game/GameServices";
import { createGame } from "@/presentation/game/createGame";
import { InputController } from "@/presentation/game/input/InputController";
import styles from "./GameCanvas.module.css";
import { TouchControls } from "./TouchControls";

interface GameCanvasProps {
  readonly services: GameServices;
}

export function GameCanvas({ services }: GameCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [input] = useState(() => new InputController());

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const game = createGame(host, services, input);
    return () => game.destroy();
  }, [services, input]);

  return (
    <>
      <div ref={hostRef} className={styles.host} />
      <TouchControls input={input} />
    </>
  );
}
