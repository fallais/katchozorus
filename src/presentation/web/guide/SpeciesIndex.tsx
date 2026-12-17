import Link from "next/link";
import type { ReactNode } from "react";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { SPECIES } from "@/content/species";
import { GEOLOGIC_UNITS } from "@/domain/creature/geologicTime";
import { MESSAGES } from "@/presentation/game/i18n/language";
import { CreatureSprite } from "../site/CreatureSprite";
import { SiteFrame } from "../site/SiteFrame";
import { GUIDE_TEXT } from "./guideText";
import styles from "./guide.module.css";

const BY_AGE = GEOLOGIC_UNITS.map((unit) => ({
  unit,
  species: SPECIES.filter((species) => species.dex.period.unit === unit).sort(
    (a, b) => b.dex.period.fromMa - a.dex.period.fromMa || a.dexNumber - b.dexNumber,
  ),
})).filter((age) => age.species.length > 0);

/** Every species of the game, by the age it lived in. */
export function SpeciesIndex({
  assetsBaseUrl,
  languageSwitch,
}: {
  readonly assetsBaseUrl: string;
  readonly languageSwitch: ReactNode;
}) {
  return (
    <SiteFrame section="species" languageSwitch={languageSwitch}>
      {(language) => {
        const text = GUIDE_TEXT[language];
        const messages = MESSAGES[language];
        return (
          <>
            <h1 className={styles.title}>{text.speciesTitle}</h1>
            <p className={styles.lead}>{text.speciesCount(SPECIES.length)}</p>
            <nav className={styles.ageNav}>
              {BY_AGE.map(({ unit }) => (
                <a key={unit} href={`#${language}-${unit}`}>
                  {messages.geologicUnit(unit, null)}
                </a>
              ))}
            </nav>
            {BY_AGE.map(({ unit, species }) => (
              <section key={unit} id={`${language}-${unit}`} className={styles.age}>
                <h2 className={styles.ageTitle}>{messages.geologicUnit(unit, null)}</h2>
                <ul className={styles.cards}>
                  {species.map((entry) => (
                    <li key={entry.id}>
                      <Link href={`/species/${entry.id}`} className={styles.card}>
                        <CreatureSprite
                          assetsBaseUrl={assetsBaseUrl}
                          speciesId={entry.id}
                          name={entry.name}
                        />
                        <span className={styles.cardName}>{entry.name}</span>
                        <span className={styles.cardTypes}>
                          {entry.types
                            .map((type) => CREATURE_TYPE_NAMES[type][language])
                            .join(" · ")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        );
      }}
    </SiteFrame>
  );
}
