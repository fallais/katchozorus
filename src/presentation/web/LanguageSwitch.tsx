"use client";

import { LANGUAGES, type Language } from "@/domain/shared/language";
import { MESSAGES } from "@/presentation/game/i18n/language";
import styles from "./LanguageSwitch.module.css";

export interface LanguageSwitchProps {
  /** `null` until the browser has said which language the page is in. */
  readonly current: Language | null;
  readonly onChoose: (language: Language) => void;
}

/** Each language is named in itself, so a reader lost in the wrong one still finds theirs. */
export function LanguageSwitch({ current, onChoose }: LanguageSwitchProps) {
  return (
    <div className={styles.switch} role="group" aria-label="Language · Langue">
      {LANGUAGES.map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          data-option={language}
          className={styles.option}
          aria-pressed={current === language}
          onClick={() => onChoose(language)}
        >
          {MESSAGES[language].languageName}
        </button>
      ))}
    </div>
  );
}
