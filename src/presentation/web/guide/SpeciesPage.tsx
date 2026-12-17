import Link from "next/link";
import type { ReactNode } from "react";
import type { Whereabouts } from "@/application/guide/whereabouts";
import { getGatherNode, getMove, getQuest } from "@/content/catalog";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { SPECIES } from "@/content/species";
import type { SpeciesContent } from "@/content/species/define";
import { WORLD } from "@/content/world";
import { GROWTH_STAGES } from "@/domain/creature/species";
import type { Stats } from "@/domain/creature/stats";
import { findRegion } from "@/domain/world/continent";
import { MESSAGES, periodText } from "@/presentation/game/i18n/language";
import { CreatureSprite } from "../site/CreatureSprite";
import { SiteFrame } from "../site/SiteFrame";
import { GUIDE_TEXT } from "./guideText";
import styles from "./guide.module.css";

const STAT_KEYS = [
  "hp",
  "attack",
  "defense",
  "speed",
  "stamina",
] as const satisfies readonly (keyof Stats)[];

/** The highest adult stat of any species, so every bar reads on the same scale. */
const STAT_SCALE = Math.max(
  ...SPECIES.flatMap((entry) => STAT_KEYS.map((key) => entry.stages[2].baseStats[key])),
);

export interface SpeciesPageProps {
  readonly species: SpeciesContent;
  readonly whereabouts: Whereabouts;
  readonly previous: SpeciesContent | null;
  readonly next: SpeciesContent | null;
  readonly assetsBaseUrl: string;
  readonly languageSwitch: ReactNode;
}

const percent = (share: number): string => `${Math.max(1, Math.round(share * 100))}%`;

/** One species: what it was, how it grows, where to meet it and what it learns. */
export function SpeciesPage({
  species,
  whereabouts,
  previous,
  next,
  assetsBaseUrl,
  languageSwitch,
}: SpeciesPageProps) {
  const adult = species.stages[2].baseStats;
  const met = whereabouts.wild.length + whereabouts.setBattles.length + whereabouts.digs.length > 0;
  return (
    <SiteFrame section="species" languageSwitch={languageSwitch}>
      {(language) => {
        const text = GUIDE_TEXT[language];
        const messages = MESSAGES[language];
        const dex = messages.menu.dex;
        const words = species.text[language];
        return (
          <article className={styles.species}>
            <Link href="/species" className={styles.back}>
              ← {text.allSpecies}
            </Link>
            <header className={styles.speciesHead}>
              <div className={styles.portrait}>
                <CreatureSprite
                  assetsBaseUrl={assetsBaseUrl}
                  speciesId={species.id}
                  name={species.name}
                />
              </div>
              <div>
                <p className={styles.number}>
                  {dex.number(String(species.dexNumber).padStart(3, "0"))}
                </p>
                <h1 className={styles.title}>{species.name}</h1>
                <p className={styles.meaning}>{words.meaning}</p>
                <p className={styles.types}>
                  {species.types.map((type) => (
                    <span key={type} className={styles.type}>
                      {CREATURE_TYPE_NAMES[type][language]}
                    </span>
                  ))}
                </p>
                <dl className={styles.facts}>
                  <dt>{text.period}</dt>
                  <dd>{periodText(species.dex.period, messages)}</dd>
                  <dt>{species.dex.size.kind === "length" ? dex.length : dex.wingspan}</dt>
                  <dd>{dex.meters(messages.number(species.dex.size.meters))}</dd>
                  <dt>{text.weight}</dt>
                  <dd>{dex.kilograms(messages.number(species.dex.weightKg))}</dd>
                </dl>
              </div>
            </header>

            <p className={styles.description}>{words.description}</p>
            <p className={styles.fact}>{words.funFact}</p>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>{text.growth}</h2>
              <ol className={styles.stages}>
                {GROWTH_STAGES.map((stage, index) => (
                  <li key={stage}>
                    <CreatureSprite
                      assetsBaseUrl={assetsBaseUrl}
                      speciesId={species.id}
                      name={`${species.name}, ${messages.stage(stage)}`}
                      stage={stage}
                    />
                    <span>{messages.stage(stage)}</span>
                    <span className={styles.dim}>
                      {text.level(species.stages[index]?.minLevel ?? 1)}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>{text.where}</h2>
              {met ? (
                <ul className={styles.where}>
                  {whereabouts.wild.map((sighting) => {
                    const region = findRegion(WORLD, sighting.mapId);
                    return (
                      <li key={`${sighting.mapId}/${sighting.area ?? ""}`}>
                        <Link href={`/world#${language}-${sighting.mapId}`}>
                          {region?.name ?? sighting.mapId}
                        </Link>
                        <span>{sighting.area ?? text.openGround}</span>
                        <span>{text.levels(sighting.minLevel, sighting.maxLevel)}</span>
                        <span className={styles.dim}>{percent(sighting.share)}</span>
                      </li>
                    );
                  })}
                  {whereabouts.setBattles.map((battle) => (
                    <li key={battle.id}>
                      <span>{text.setBattle(getQuest(battle.questId).text[language].title)}</span>
                      <span />
                      <span>{text.level(battle.level)}</span>
                      <span />
                    </li>
                  ))}
                  {whereabouts.digs.map((dig) => (
                    <li key={dig.nodeId}>
                      <span>{text.dug(getGatherNode(dig.nodeId).name[language])}</span>
                      <span />
                      <span />
                      <span className={styles.dim}>{percent(dig.share)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.dim}>{text.nowhere}</p>
              )}
            </section>

            <div className={styles.pair}>
              <section className={styles.block}>
                <h2 className={styles.blockTitle}>{text.stats}</h2>
                <dl className={styles.stats}>
                  {STAT_KEYS.map((key) => (
                    <div key={key}>
                      <dt>{text.statNames[key]}</dt>
                      <dd>
                        <span
                          className={styles.bar}
                          style={{ width: `${Math.min(100, (adult[key] / STAT_SCALE) * 100)}%` }}
                        />
                        <span>{adult[key]}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className={styles.block}>
                <h2 className={styles.blockTitle}>{text.moves}</h2>
                <ul className={styles.moves}>
                  {species.learnset.map(({ level, moveId }) => {
                    const move = getMove(moveId);
                    return (
                      <li key={`${level}-${moveId}`}>
                        <span className={styles.dim}>{text.level(level)}</span>
                        <span>{move.name[language]}</span>
                        <span className={styles.dim}>
                          {move.type === null ? "" : CREATURE_TYPE_NAMES[move.type][language]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <nav className={styles.pager}>
              {previous === null ? (
                <span />
              ) : (
                <Link href={`/species/${previous.id}`}>← {previous.name}</Link>
              )}
              {next === null ? <span /> : <Link href={`/species/${next.id}`}>{next.name} →</Link>}
            </nav>
          </article>
        );
      }}
    </SiteFrame>
  );
}
