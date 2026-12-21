import type { Localized } from "@/domain/shared/language";

export interface SiteText {
  readonly species: string;
  readonly world: string;
  readonly guide: string;
  readonly play: string;
}

export const SITE_TEXT: Localized<SiteText> = {
  en: { species: "Species", world: "World", guide: "Guide", play: "Play" },
  fr: { species: "Espèces", world: "Monde", guide: "Guide", play: "Jouer" },
};
