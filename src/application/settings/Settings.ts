import type { Language } from "@/domain/shared/language";

/** Player preferences, kept apart from save files so they apply before any game is loaded. */
export interface Settings {
  readonly language: Language;
}
