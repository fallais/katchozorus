import { getSpecies } from "@/content/catalog";
import type { Language } from "@/domain/shared/language";
import { MESSAGES, periodText } from "@/presentation/game/i18n/language";

/** A creature's name, what the name means and when it lived. */
export function SpeciesCard({
  speciesId,
  language,
}: {
  readonly speciesId: string;
  readonly language: Language;
}) {
  const species = getSpecies(speciesId);
  return (
    <>
      <strong>{species.name}</strong>
      <em>{species.text[language].meaning}</em>
      <span>{periodText(species.dex.period, MESSAGES[language])}</span>
    </>
  );
}
