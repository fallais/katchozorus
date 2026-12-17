import type { Localized } from "@/domain/shared/language";

export interface SiteText {
  readonly species: string;
  readonly world: string;
  readonly play: string;
}

export const SITE_TEXT: Localized<SiteText> = {
  en: { species: "Species", world: "World", play: "Play" },
  fr: { species: "Espèces", world: "Monde", play: "Jouer" },
};
