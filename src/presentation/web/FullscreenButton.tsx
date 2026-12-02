"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LANGUAGE } from "@/domain/shared/language";
import { currentLanguage, MESSAGES, onLanguageChange } from "@/presentation/game/i18n/language";
import styles from "./FullscreenButton.module.css";

const onFullscreenChange = (listener: () => void): (() => void) => {
  document.addEventListener("fullscreenchange", listener);
  return () => document.removeEventListener("fullscreenchange", listener);
};

const noChanges = (): (() => void) => () => undefined;

/**
 * Puts the whole page in full screen, where the game zooms up to fill it. Hidden while already in
 * full screen (Escape leaves it) and on browsers that do not allow it, such as Safari on iPhone.
 */
export function FullscreenButton() {
  const language = useSyncExternalStore(onLanguageChange, currentLanguage, () => DEFAULT_LANGUAGE);
  const active = useSyncExternalStore(
    onFullscreenChange,
    () => document.fullscreenElement !== null,
    () => false,
  );
  const supported = useSyncExternalStore(
    noChanges,
    () => document.fullscreenEnabled,
    () => false,
  );
  if (!supported || active) return null;

  return (
    <button
      className={styles.button}
      type="button"
      onClick={() => {
        document.documentElement.requestFullscreen().catch(reportError);
      }}
    >
      {MESSAGES[language].page.fullScreen}
    </button>
  );
}
