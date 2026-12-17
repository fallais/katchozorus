import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LANGUAGES, type Language } from "@/domain/shared/language";
import { pixelFont } from "../fonts/pixelFont";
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

/**
 * Every language's copy is in the page, and the one matching `<html data-language>` shows (see
 * globals.css). The page stays one static file that reads right before any script has run.
 */
export function LandingPage({ facts, languageSwitch, hero }: LandingPageProps) {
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
        <LandingCopy key={language} language={language} facts={facts} />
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
}: {
  readonly language: Language;
  readonly facts: SiteFacts;
}) {
  const text = LANDING_TEXT[language];
  return (
    <div lang={language} data-copy={language} className={styles.copy}>
      <div className={styles.top}>
        <header className={styles.header}>
          <span className={styles.brand}>Katchozorus</span>
          <nav className={styles.nav}>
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

        <main className={styles.main}>
          <section className={styles.hero}>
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
          </section>
          <a href={`#more-${language}`} className={styles.more} aria-label={text.more} />
        </main>
      </div>

      <div className={styles.rest}>
        <p className={styles.note}>
          {text.guestNote}
          {facts.accounts ? ` ${text.accountNote}` : ""}
        </p>
        <section id={`more-${language}`} className={styles.shots} aria-label={text.screenshots}>
          {SHOTS.map((shot, index) => (
            <Image
              key={shot.key}
              src={shot.image}
              alt={text.shots[shot.key]}
              className={index === 0 ? styles.shotWide : styles.shot}
              sizes={
                index === 0 ? "(max-width: 900px) 100vw, 900px" : "(max-width: 900px) 100vw, 450px"
              }
              unoptimized
            />
          ))}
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
      </div>
    </div>
  );
}
