import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getSpecies } from "@/content/catalog";
import { LANGUAGES, type Language } from "@/domain/shared/language";
import { MESSAGES } from "@/presentation/game/i18n/language";
import { pixelFont } from "../fonts/pixelFont";
import { SITE_TEXT } from "../site/siteText";
import battle from "./battle.png";
import cave from "./cave.png";
import { LANDING_TEXT, type LandingFacts, type LandingText } from "./landingText";
import overworld from "./overworld.png";
import shore from "./shore.webp";
import styles from "./LandingPage.module.css";

export interface SiteFacts extends LandingFacts {
  /** Whether this edition has a server behind it for online accounts. */
  readonly accounts: boolean;
}

export interface LandingPageProps {
  readonly facts: SiteFacts;
  /** Where the game's public assets are served from, ending with a slash. */
  readonly assetsBaseUrl: string;
  /** The footer's language picker; the page itself stays static. */
  readonly languageSwitch: ReactNode;
  /** The live scene drawn over the hero's still, where the browser can. */
  readonly hero: ReactNode;
}

const SHOTS: readonly {
  readonly key: keyof LandingText["shots"];
  readonly image: StaticImageData;
}[] = [
  { key: "overworld", image: overworld },
  { key: "cave", image: cave },
  { key: "battle", image: battle },
];

/** One creature for each age the game reaches, oldest first. */
const THROUGH_TIME = [
  "anomalocaris",
  "dunkleosteus",
  "meganeura",
  "dimetrodon",
  "coelophysis",
  "stegosaurus",
  "triceratops",
  "mammuthus",
] as const;

/**
 * Every language's copy is in the page, and the one matching `<html data-language>` shows (see
 * globals.css). The page stays one static file that reads right before any script has run.
 */
export function LandingPage({ facts, assetsBaseUrl, languageSwitch, hero }: LandingPageProps) {
  return (
    <div className={`${styles.page} ${pixelFont.variable}`}>
      <div className={styles.backdrop}>
        <Image
          src={shore}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.poster}
          unoptimized
        />
        {hero}
      </div>
      {LANGUAGES.map((language) => (
        <LandingCopy
          key={language}
          language={language}
          facts={facts}
          assetsBaseUrl={assetsBaseUrl}
        />
      ))}
      <footer className={styles.footer}>
        <span>Katchozorus · katchozorus.com</span>
        {languageSwitch}
      </footer>
    </div>
  );
}

function LandingCopy({
  language,
  facts,
  assetsBaseUrl,
}: {
  readonly language: Language;
  readonly facts: SiteFacts;
  readonly assetsBaseUrl: string;
}) {
  const text = LANDING_TEXT[language];
  const messages = MESSAGES[language];
  return (
    <div lang={language} data-copy={language} className={styles.copy}>
      <div className={styles.top}>
        <header className={styles.header}>
          <span className={styles.brand}>Katchozorus</span>
          <nav className={styles.nav}>
            <Link href="/species" className={styles.navLink}>
              {SITE_TEXT[language].species}
            </Link>
            <Link href="/world" className={styles.navLink}>
              {SITE_TEXT[language].world}
            </Link>
            <Link href="/guide" className={styles.navLink}>
              {SITE_TEXT[language].guide}
            </Link>
            {facts.accounts ? (
              <Link href="/login" className={styles.navLink}>
                {text.signIn}
              </Link>
            ) : null}
            <Link href="/play" className={styles.navPlay}>
              {text.play}
            </Link>
          </nav>
        </header>
        <a href={`#more-${language}`} className={styles.more} aria-label={text.more} />
      </div>

      <main id={`more-${language}`} className={styles.rest}>
        <section className={styles.intro}>
          <h1 className={styles.title}>{text.title}</h1>
          <p className={styles.lead}>{text.lead}</p>
          <div className={styles.actions}>
            <Link href="/play" className={styles.primary}>
              {text.playNow}
            </Link>
            {facts.accounts ? (
              <Link href="/login" className={styles.secondary}>
                {text.backUp}
              </Link>
            ) : null}
          </div>
          <p className={styles.note}>
            {text.guestNote}
            {facts.accounts ? ` ${text.accountNote}` : ""}
          </p>
        </section>

        <ul className={styles.figures}>
          {text.figures(facts).map((figure) => (
            <li key={figure.label}>
              <strong>{figure.value}</strong>
              <span>{figure.label}</span>
            </li>
          ))}
        </ul>

        <section className={styles.time}>
          <h2 className={styles.heading}>{text.timeTitle}</h2>
          <ol className={styles.ages}>
            {THROUGH_TIME.map((speciesId) => {
              const species = getSpecies(speciesId);
              const { unit, fromMa } = species.dex.period;
              const when = messages.number(fromMa);
              return (
                <li key={speciesId} className={styles.age}>
                  <span
                    role="img"
                    aria-label={species.name}
                    className={styles.sprite}
                    style={{
                      backgroundImage: `url(${assetsBaseUrl}assets/sprites/creatures/${speciesId}.png)`,
                    }}
                  />
                  <span className={styles.era}>{messages.geologicUnit(unit, null)}</span>
                  <span className={styles.species}>{species.name}</span>
                  <span className={styles.ago}>{messages.millionYearsAgo(when, when)}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={styles.shots}>
          <h2 className={styles.heading}>{text.screenshots}</h2>
          <div className={styles.shotGrid}>
            {SHOTS.map((shot, index) => (
              <figure key={shot.key} className={index === 0 ? styles.shotWide : styles.shot}>
                <Image
                  src={shot.image}
                  alt={text.shots[shot.key]}
                  sizes={
                    index === 0
                      ? "(max-width: 1000px) 100vw, 1000px"
                      : "(max-width: 1000px) 100vw, 500px"
                  }
                  unoptimized
                />
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          {text.features(facts).map((feature) => (
            <article key={feature.title} className={styles.feature}>
              <h2>{feature.title}</h2>
              <p>{feature.body}</p>
            </article>
          ))}
        </section>

        <section className={styles.closing}>
          <p>{text.controls}</p>
          <Link href="/play" className={styles.primary}>
            {text.start}
          </Link>
        </section>
      </main>
    </div>
  );
}
