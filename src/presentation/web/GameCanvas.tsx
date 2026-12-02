"use client";

import { useEffect, useRef, useState } from "react";
import type { GameServices } from "@/presentation/game/GameServices";
import { createGame, type GameHandle } from "@/presentation/game/createGame";
import { InputController } from "@/presentation/game/input/InputController";
import { TextEntry } from "@/presentation/game/ui/TextEntry";
import styles from "./GameCanvas.module.css";
import { TextEntryOverlay } from "./TextEntryOverlay";
import { TouchControls } from "./TouchControls";

interface GameCanvasProps {
  readonly services: GameServices;
}

export function GameCanvas({ services }: GameCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [input] = useState(() => new InputController());
  const [textEntry] = useState(() => new TextEntry());

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let game: GameHandle | null = null;
    let unmounted = false;
    services
      .loadSettings()
      .then((settings) => {
        if (!unmounted) game = createGame(host, services, input, textEntry, settings);
      })
      .catch(reportError);
    return () => {
      unmounted = true;
      game?.destroy();
    };
  }, [services, input, textEntry]);

  return (
    <>
      <div ref={hostRef} className={styles.host} />
      <TouchControls input={input} />
      <TextEntryOverlay entry={textEntry} />
    </>
  );
}
