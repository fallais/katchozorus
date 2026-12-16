import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import battle from "./battle.png";
import cave from "./cave.png";
import overworld from "./overworld.png";
import styles from "./LandingPage.module.css";

export interface SiteFacts {
  readonly continents: number;
  readonly regions: number;
  /** Species the player can meet: wild, in a set battle, or dug out of the stone. */
  readonly species: number;
  /** Whether this edition has a server behind it for online accounts. */
  readonly accounts: boolean;
}

interface Feature {
  readonly title: string;
  readonly body: string;
}

const features = ({ species, continents, regions }: SiteFacts): readonly Feature[] => [
  {
    title: "Real animals",
    body: `${species} real species to tame or dig out of the stone, from the Cambrian seas to the last dinosaurs, each with its true period, size and a fact from the fossils.`,
  },
  {
    title: "Lost worlds",
    body: `${continents} continents and ${regions} regions: the Jurassic of Laurasia, the Permian and Triassic of Pangaea, the Cretaceous of Laramidia.`,
  },
  {
    title: "A story to follow",
    body: "An Allosaurus has come down from the red cliffs. Follow it from village to village, and learn why the land is waking.",
  },
  {
    title: "Trades",
    body: "Gather herbs, mine flint and amber, dig up creatures kept in stone, and find the masters who teach past the first ranks.",
  },
];

interface Shot {
  readonly image: StaticImageData;
  readonly alt: string;
}

const SHOTS: readonly Shot[] = [
  { image: overworld, alt: "The player outside their cave, next to Fernhollow camp" },
  { image: cave, alt: "The torchlit cave where the journey starts" },
  { image: battle, alt: "A battle against a wild Pteranodon" },
];

export function LandingPage({ facts }: { readonly facts: SiteFacts }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.brand}>KATCHOZORUS</span>
        <nav className={styles.nav}>
          {facts.accounts ? <Link href="/login">Sign in</Link> : null}
          <Link href="/play" className={styles.navPlay}>
            Play
          </Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <h1 className={styles.title}>Walk among the animals the stone remembers.</h1>
          <p className={styles.lead}>
            A handheld-style creature-collecting RPG in your browser, where every creature is a real
            prehistoric animal.
          </p>
          <div className={styles.actions}>
            <Link href="/play" className={styles.primary}>
              Play now
            </Link>
            {facts.accounts ? (
              <Link href="/login" className={styles.secondary}>
                Back up your game
              </Link>
            ) : null}
          </div>
          <p className={styles.note}>
            No account needed: your game is saved in this browser.
            {facts.accounts ? " Sign in with your email to keep a copy online." : ""}
          </p>
        </section>

        <section className={styles.shots} aria-label="Screenshots">
          {SHOTS.map((shot, index) => (
            <Image
              key={shot.alt}
              src={shot.image}
              alt={shot.alt}
              className={index === 0 ? styles.shotWide : styles.shot}
              sizes={
                index === 0 ? "(max-width: 900px) 100vw, 900px" : "(max-width: 900px) 100vw, 450px"
              }
              priority={index === 0}
              unoptimized
            />
          ))}
        </section>

        <section className={styles.features}>
          {features(facts).map((feature) => (
            <article key={feature.title} className={styles.feature}>
              <h2>{feature.title}</h2>
              <p>{feature.body}</p>
            </article>
          ))}
        </section>

        <section className={styles.closing}>
          <p>
            Plays with a keyboard or on-screen touch controls, on a phone, a tablet or a computer.
          </p>
          <Link href="/play" className={styles.primary}>
            Start in the cave
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>Katchozorus · katchozorus.com</footer>
    </div>
  );
}
