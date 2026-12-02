import { GameMount } from "@/presentation/web/GameMount";
import styles from "./page.module.css";

export default function PlayPage() {
  return (
    <main className={styles.screen}>
      <GameMount />
    </main>
  );
}
