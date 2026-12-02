"use client";

import { useEffect, useRef } from "react";
import { createGame } from "@/presentation/game/createGame";
import styles from "./GameCanvas.module.css";

export default function GameCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const game = createGame(host);
    return () => game.destroy();
  }, []);

  return <div ref={hostRef} className={styles.host} />;
}
