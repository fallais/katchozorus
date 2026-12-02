"use client";

import { GameCanvas } from "@/presentation/web/GameCanvas";
import { createGameServices } from "./createGameServices";

const services = createGameServices();

export default function GameEntry() {
  return <GameCanvas services={services} />;
}
