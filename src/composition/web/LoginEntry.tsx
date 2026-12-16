"use client";

import { useEffect, useState } from "react";
import { loadSettings } from "@/application/settings/loadSettings";
import { DEFAULT_EFFECTS_VOLUME, DEFAULT_MUSIC_VOLUME } from "@/application/settings/volume";
import type { Language } from "@/domain/shared/language";
import { createBetterAuthAccountGateway } from "@/infrastructure/auth/betterAuthAccountGateway";
import { readClientEnv } from "@/infrastructure/config/clientEnv";
import { createLocalSettingsRepository } from "@/infrastructure/settings/localSettingsRepository";
import { preferredLanguage } from "@/infrastructure/settings/preferredLanguage";
import { FORMER_KEYS, withRenamedKeys } from "@/infrastructure/storage/renamedKeys";
import { LoginPanel } from "@/presentation/web/account/LoginPanel";

const env = readClientEnv({
  NEXT_PUBLIC_EDITION: process.env.NEXT_PUBLIC_EDITION,
  NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH,
});
const account = env.NEXT_PUBLIC_EDITION === "full" ? createBetterAuthAccountGateway() : null;

/** The page speaks the language the player chose in the game, or else the browser's. */
export default function LoginEntry() {
  const [language, setLanguage] = useState<Language>(() => preferredLanguage(navigator.languages));

  useEffect(() => {
    let live = true;
    const settings = createLocalSettingsRepository(
      withRenamedKeys(() => window.localStorage, FORMER_KEYS),
    );
    void loadSettings(settings, {
      language: preferredLanguage(navigator.languages),
      musicVolume: DEFAULT_MUSIC_VOLUME,
      effectsVolume: DEFAULT_EFFECTS_VOLUME,
    }).then((loaded) => {
      if (live) setLanguage(loaded.language);
    });
    return () => {
      live = false;
    };
  }, []);

  return <LoginPanel account={account} language={language} />;
}
