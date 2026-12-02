"use client";

import dynamic from "next/dynamic";

/** Phaser touches `window` on import, so the whole game graph is client-only. */
const GameEntry = dynamic(() => import("./GameEntry"), { ssr: false });

export function GameRoot() {
  return <GameEntry />;
}
