import type { Metadata } from "next";
import { LoginRoot } from "@/composition/web/LoginRoot";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sign in · Katchozorus",
  description: "Sign in with your email to back your Katchozorus game up online.",
};

export default function LoginPage() {
  return (
    <main className={styles.screen}>
      <LoginRoot />
    </main>
  );
}
