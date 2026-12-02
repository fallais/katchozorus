"use client";

import { useEffect, useRef } from "react";
import type { GameServices } from "@/presentation/game/GameServices";
import { createGame } from "@/presentation/game/createGame";
import styles from "./GameCanvas.module.css";

interface GameCanvasProps {
  readonly services: GameServices;
}

export function GameCanvas({ services }: GameCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const game = createGame(host, services);
    return () => game.destroy();
  }, [services]);

  return <div ref={hostRef} className={styles.host} />;
}
