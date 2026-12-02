"use client";

import { useEffect, useRef, useState } from "react";
import type { GameServices } from "@/presentation/game/GameServices";
import { createGame, type GameHandle } from "@/presentation/game/createGame";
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
    let game: GameHandle | null = null;
    let unmounted = false;
    services
      .loadSettings()
      .then((settings) => {
        if (!unmounted) game = createGame(host, services, input, settings);
      })
      .catch(reportError);
    return () => {
      unmounted = true;
      game?.destroy();
    };
  }, [services, input]);

  return (
    <>
      <div ref={hostRef} className={styles.host} />
      <TouchControls input={input} />
    </>
  );
}
