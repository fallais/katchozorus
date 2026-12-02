import { DEFAULT_LANGUAGE, isLanguage, type Language } from "@/domain/shared/language";

/** First supported language in the browser's preference list, matching on the primary subtag. */
export function preferredLanguage(browserLanguages: readonly string[]): Language {
  for (const tag of browserLanguages) {
    const primary = tag.split("-")[0]?.toLowerCase();
    if (isLanguage(primary)) return primary;
  }
  return DEFAULT_LANGUAGE;
}
