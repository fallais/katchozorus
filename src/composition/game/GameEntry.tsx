"use client";

import {
  createBetterAuthAccountGateway,
  takeSignInFailure,
} from "@/infrastructure/auth/betterAuthAccountGateway";
import { AccountBar } from "@/presentation/web/AccountBar";
import { FullscreenButton } from "@/presentation/web/FullscreenButton";
import { GameCanvas } from "@/presentation/web/GameCanvas";
import { createGameServices } from "./createGameServices";

const services = createGameServices();
const account = createBetterAuthAccountGateway();
const signInFailed = takeSignInFailure(window.location, window.history);

export default function GameEntry() {
  return (
    <>
      <AccountBar account={account} signInFailed={signInFailed} leading={<FullscreenButton />} />
      <GameCanvas services={services} />
    </>
  );
}
