import Link from "next/link";
import type { ReactNode } from "react";
import { LANGUAGES, type Language } from "@/domain/shared/language";
import { pixelFont } from "../fonts/pixelFont";
import { SITE_TEXT } from "./siteText";
import styles from "./SiteFrame.module.css";

export type SiteSection = "species" | "world" | "guide";

/**
 * The guide's pages: header, footer, and the body once per language, the one matching
 * `<html data-language>` showing (see globals.css), so each page stays one static file.
 */
export function SiteFrame({
  section,
  languageSwitch,
  children,
}: {
  readonly section: SiteSection;
  readonly languageSwitch: ReactNode;
  readonly children: (language: Language) => ReactNode;
}) {
  return (
    <div className={`${styles.site} ${pixelFont.variable}`}>
      {LANGUAGES.map((language) => {
        const text = SITE_TEXT[language];
        const link = (to: SiteSection) => (
          <Link
            href={`/${to}`}
            className={to === section ? styles.current : styles.navLink}
            aria-current={to === section ? "page" : undefined}
          >
            {text[to]}
          </Link>
        );
        return (
          <div key={language} lang={language} data-copy={language} className={styles.copy}>
            <header className={styles.header}>
              <Link href="/" className={styles.brand}>
                Katchozorus
              </Link>
              <nav className={styles.nav}>
                {link("species")}
                {link("world")}
                {link("guide")}
                <Link href="/play" className={styles.play}>
                  {text.play}
                </Link>
              </nav>
            </header>
            <main className={styles.main}>{children(language)}</main>
          </div>
        );
      })}
      <footer className={styles.footer}>
        <span>Katchozorus · katchozorus.com</span>
        {languageSwitch}
      </footer>
    </div>
  );
}
