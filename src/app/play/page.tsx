import type { Metadata } from "next";
import { GameRoot } from "@/composition/game/GameRoot";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Play · Katchozorus" };

export default function PlayPage() {
  return (
    <main className={styles.screen}>
      <GameRoot />
    </main>
  );
}
