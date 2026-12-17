"use client";

import { useSyncExternalStore } from "react";
import { chooseLanguage } from "@/application/settings/chooseLanguage";
import { DEFAULT_EFFECTS_VOLUME, DEFAULT_MUSIC_VOLUME } from "@/application/settings/volume";
import type { Language } from "@/domain/shared/language";
import { LANGUAGE_ATTRIBUTE } from "@/infrastructure/settings/languageBootScript";
import { createLocalSettingsRepository } from "@/infrastructure/settings/localSettingsRepository";
import { FORMER_KEYS, withRenamedKeys } from "@/infrastructure/storage/renamedKeys";
import { LanguageSwitch } from "@/presentation/web/LanguageSwitch";
import { pageLanguage, watchPageLanguage } from "./pageLanguage";

/** Shows the page in the chosen language at once, and keeps the choice for the game too. */
export function LanguageSwitchRoot() {
  const current = useSyncExternalStore(watchPageLanguage, pageLanguage, () => null);

  const choose = (language: Language) => {
    document.documentElement.lang = language;
    document.documentElement.setAttribute(LANGUAGE_ATTRIBUTE, language);
    const settings = createLocalSettingsRepository(
      withRenamedKeys(() => window.localStorage, FORMER_KEYS),
    );
    void chooseLanguage(settings, language, {
      language,
      musicVolume: DEFAULT_MUSIC_VOLUME,
      effectsVolume: DEFAULT_EFFECTS_VOLUME,
    }).then((chosen) => {
      // The page has switched either way; storage that refuses only means the choice is not kept.
      if (!chosen.ok) console.warn(`Language choice not saved: ${chosen.error.detail}`);
    });
  };

  return <LanguageSwitch current={current} onChoose={choose} />;
}
