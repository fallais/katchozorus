import { GameRoot } from "@/composition/game/GameRoot";
import styles from "./page.module.css";

export default function PlayPage() {
  return (
    <main className={styles.screen}>
      <GameRoot />
    </main>
  );
}
