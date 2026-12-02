"use client";

import dynamic from "next/dynamic";

const GameCanvas = dynamic(() => import("./GameCanvas"), { ssr: false });

export function GameMount() {
  return <GameCanvas />;
}
