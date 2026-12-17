import { isLanguage, type Language } from "@/domain/shared/language";
import { LANGUAGE_ATTRIBUTE } from "@/infrastructure/settings/languageBootScript";

/** The language the page shows, as the boot script or the language switch set it. */
export const pageLanguage = (): Language | null => {
  const value = document.documentElement.getAttribute(LANGUAGE_ATTRIBUTE);
  return isLanguage(value) ? value : null;
};

export const watchPageLanguage = (changed: () => void): (() => void) => {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: [LANGUAGE_ATTRIBUTE] });
  return () => observer.disconnect();
};
