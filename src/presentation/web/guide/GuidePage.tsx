import Link from "next/link";
import type { ReactNode } from "react";
import { getItem, getSpecies } from "@/content/catalog";
import { CREATURE_TYPE_NAMES } from "@/content/creatureTypes";
import { FULL_HEALTH_FACTOR } from "@/domain/battle/catching";
import { AFFINITY_BONUS } from "@/domain/battle/damage";
import { typeMultiplier, type CreatureType } from "@/domain/creature/creatureType";
import type { Language } from "@/domain/shared/language";
import type { LureGuideEntry } from "@/application/guide/lures";
import { tamingOdds } from "@/application/guide/taming";
import type { TypeGuideEntry } from "@/application/guide/typeChart";
import { MESSAGES } from "@/presentation/game/i18n/language";
import { CreatureSprite } from "../site/CreatureSprite";
import { SiteFrame } from "../site/SiteFrame";
import { GUIDE_TEXT, type GuideText } from "./guideText";
import styles from "./guide.module.css";

/** The health shares the odds table shows, matching `healthLeft` in the guide's text. */
const HEALTH_SHARES = [1, 0.5, 0.25, 0.05] as const;
/** An early creature most players meet, to show the odds on. */
const EXAMPLE_SPECIES = "dryosaurus";
/** One of the hardest to tame, to show what the best lure can and can't do. */
const HARD_SPECIES = "tyrannosaurus";

const strength = (bonus: number, language: Language): string =>
  `×${MESSAGES[language].number(bonus)}`;
const multiplierLabel = (multiplier: number, language: Language): string =>
  multiplier === 1 ? "" : `×${MESSAGES[language].number(multiplier)}`;

export interface GuidePageProps {
  readonly types: readonly TypeGuideEntry[];
  readonly starterLoop: readonly CreatureType[];
  readonly lures: readonly LureGuideEntry[];
  readonly assetsBaseUrl: string;
  readonly languageSwitch: ReactNode;
}

/** How battles and taming work: the type chart, then which lure to throw. */
export function GuidePage({
  types,
  starterLoop,
  lures,
  assetsBaseUrl,
  languageSwitch,
}: GuidePageProps) {
  return (
    <SiteFrame section="guide" languageSwitch={languageSwitch}>
      {(language) => {
        const text = GUIDE_TEXT[language];
        return (
          <>
            <h1 className={styles.title}>{text.guideTitle}</h1>
            <nav className={styles.ageNav}>
              <a href={`#${language}-types`}>{text.typesTitle}</a>
              <a href={`#${language}-lures`}>{text.luresTitle}</a>
            </nav>
            <TypesSection
              language={language}
              text={text}
              types={types}
              starterLoop={starterLoop}
              assetsBaseUrl={assetsBaseUrl}
            />
            <LuresSection language={language} text={text} lures={lures} />
          </>
        );
      }}
    </SiteFrame>
  );
}

function TypesSection({
  language,
  text,
  types,
  starterLoop,
  assetsBaseUrl,
}: {
  readonly language: Language;
  readonly text: GuideText;
  readonly types: readonly TypeGuideEntry[];
  readonly starterLoop: readonly CreatureType[];
  readonly assetsBaseUrl: string;
}) {
  const name = (type: CreatureType) => CREATURE_TYPE_NAMES[type][language];
  const names = (list: readonly CreatureType[]) =>
    list.length === 0 ? text.none : text.list(list.map(name));
  return (
    <section id={`${language}-types`} className={styles.age}>
      <h2 className={styles.ageTitle}>{text.typesTitle}</h2>
      <div className={styles.prose}>
        {text.typesIntro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>{text.affinity(Math.round((AFFINITY_BONUS - 1) * 100))}</p>
        <p>{text.starters(starterLoop.map(name))}</p>
      </div>

      <figure className={styles.chart}>
        <table>
          <thead>
            <tr>
              <td />
              {types.map(({ type }) => (
                <th key={type} scope="col">
                  <span>{name(type)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {types.map(({ type: attack }) => (
              <tr key={attack}>
                <th scope="row">{name(attack)}</th>
                {types.map(({ type: defend }) => {
                  const multiplier = typeMultiplier(attack, defend);
                  return (
                    <td
                      key={defend}
                      className={
                        multiplier > 1 ? styles.strong : multiplier < 1 ? styles.weak : undefined
                      }
                    >
                      {multiplierLabel(multiplier, language)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className={styles.dim}>
          {text.chartCaption} {text.chartLegend}
        </figcaption>
      </figure>

      <ul className={styles.typeCards}>
        {types.map((entry) => (
          <li key={entry.type} className={styles.block}>
            <h3 className={styles.blockTitle}>{name(entry.type)}</h3>
            <dl className={styles.facts}>
              <dt>{text.hitsHard}</dt>
              <dd>{names(entry.strongAgainst)}</dd>
              <dt>{text.barelyHurts}</dt>
              <dd>{names(entry.weakAgainst)}</dd>
              <dt>{text.hurtMostBy}</dt>
              <dd>{names(entry.hurtMostBy)}</dd>
              <dt>{text.shrugsOff}</dt>
              <dd>{names(entry.shrugsOff)}</dd>
            </dl>
            <p className={styles.dim}>{text.firstMet}</p>
            <ul className={styles.residents}>
              {entry.firstMet.map((speciesId) => {
                const species = getSpecies(speciesId);
                return (
                  <li key={speciesId}>
                    <Link href={`/species/${speciesId}`}>
                      <CreatureSprite
                        assetsBaseUrl={assetsBaseUrl}
                        speciesId={speciesId}
                        name={species.name}
                      />
                      <span>{species.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LuresSection({
  language,
  text,
  lures,
}: {
  readonly language: Language;
  readonly text: GuideText;
  readonly lures: readonly LureGuideEntry[];
}) {
  const messages = MESSAGES[language];
  const lureName = (itemId: string) => getItem(itemId).text[language].name;
  const [amber, bone] = ["amber-lure", "bone-lure"].map((id) =>
    lures.find((lure) => lure.itemId === id),
  );
  const strongest = lures.at(-1);
  if (amber === undefined || bone === undefined || strongest === undefined) {
    throw new Error("The guide needs the amber, bone and strongest lures");
  }
  const example = getSpecies(EXAMPLE_SPECIES);
  const hard = getSpecies(HARD_SPECIES);
  const [hardOdds] = tamingOdds(hard.catchRate, strongest.bonus, [HEALTH_SHARES[3]]);
  const made = (lure: LureGuideEntry) =>
    lure.recipe === null
      ? "—"
      : text.craft(messages.professions[lure.recipe.profession], lure.recipe.level);
  const sold = (lure: LureGuideEntry) =>
    lure.sale === "never" ? text.sale.never : text.sale[lure.sale](lure.price);
  return (
    <section id={`${language}-lures`} className={styles.age}>
      <h2 className={styles.ageTitle}>{text.luresTitle}</h2>
      <div className={styles.prose}>
        <p>{text.luresIntro}</p>
        <p>{text.wearDown(Math.round(1 / FULL_HEALTH_FACTOR))}</p>
      </div>

      <figure className={styles.chart}>
        <table>
          <thead>
            <tr>
              <td />
              {text.healthLeft.map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[amber, bone].map((lure) => (
              <tr key={lure.itemId}>
                <th scope="row">{lureName(lure.itemId)}</th>
                {tamingOdds(example.catchRate, lure.bonus, HEALTH_SHARES).map((odds, index) => (
                  <td key={HEALTH_SHARES[index]}>{text.percent(Math.round(odds * 100))}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className={styles.dim}>{text.oddsCaption(example.name)}</figcaption>
      </figure>

      <div className={styles.prose}>
        <p>
          {text.hardKinds(hard.name, lureName(strongest.itemId), Math.round(1 / (hardOdds ?? 1)))}
        </p>
      </div>

      <section className={styles.block}>
        <h3 className={styles.blockTitle}>{text.amberOrBone}</h3>
        <div className={styles.prose}>
          <p>
            {text.betterBy(
              lureName(bone.itemId),
              lureName(amber.itemId),
              Math.round((bone.bonus / amber.bonus - 1) * 100),
            )}{" "}
            {text.soldBy(lureName(amber.itemId), amber.price, amber.soldEverywhere)}
          </p>
          {bone.recipe === null || bone.sale !== "never" ? null : (
            <p>
              {text.madeBy(
                lureName(bone.itemId),
                messages.professions[bone.recipe.profession],
                bone.recipe.level,
                text.list(
                  bone.recipe.ingredients.map(
                    ({ itemId, count }) => `${getItem(itemId).text[language].name} ×${count}`,
                  ),
                ),
              )}
            </p>
          )}
          <p>{text.verdict}</p>
        </div>
      </section>

      <figure className={styles.chart}>
        <figcaption className={styles.dim}>{text.allLures}</figcaption>
        <table className={styles.lures}>
          <thead>
            <tr>
              <th scope="col">{text.lureColumns.lure}</th>
              <th scope="col">{text.lureColumns.strength}</th>
              <th scope="col">{text.lureColumns.made}</th>
              <th scope="col">{text.lureColumns.sold}</th>
            </tr>
          </thead>
          <tbody>
            {lures.map((lure) => (
              <tr key={lure.itemId}>
                <th scope="row">{lureName(lure.itemId)}</th>
                <td>{strength(lure.bonus, language)}</td>
                <td>{made(lure)}</td>
                <td>{sold(lure)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </section>
  );
}
