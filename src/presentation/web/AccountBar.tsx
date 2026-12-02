"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import type { AccountGateway, SignInLinkError } from "@/application/ports/AccountGateway";
import { DEFAULT_LANGUAGE } from "@/domain/shared/language";
import { currentLanguage, MESSAGES, onLanguageChange } from "@/presentation/game/i18n/language";
import styles from "./AccountBar.module.css";

interface AccountBarProps {
  readonly account: AccountGateway;
  /** Set when the player came back from a sign-in link that no longer works. */
  readonly signInFailed: boolean;
  /** Page controls shown at the start of the bar, before the account controls. */
  readonly leading?: ReactNode;
}

type View =
  | { readonly kind: "checking" }
  | { readonly kind: "signedOut" }
  | { readonly kind: "form"; readonly sending: boolean }
  | { readonly kind: "linkSent"; readonly email: string }
  | { readonly kind: "signedIn"; readonly email: string };

type Notice = "linkFailed" | SignInLinkError["kind"] | null;

export function AccountBar({ account, signInFailed, leading }: AccountBarProps) {
  const language = useSyncExternalStore(onLanguageChange, currentLanguage, () => DEFAULT_LANGUAGE);
  const text = MESSAGES[language].account;
  const [view, setView] = useState<View>({ kind: "checking" });
  const [notice, setNotice] = useState<Notice>(signInFailed ? "linkFailed" : null);
  const [email, setEmail] = useState("");

  useEffect(() => {
    let active = true;
    account
      .current()
      .then((result) => {
        if (!active) return;
        if (result.ok && result.value !== null) {
          setView({ kind: "signedIn", email: result.value.email });
          return;
        }
        setView({ kind: "signedOut" });
        if (!result.ok) setNotice(result.error.kind);
      })
      .catch(reportError);
    return () => {
      active = false;
    };
  }, [account]);

  const sendLink = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const address = email.trim();
    setNotice(null);
    setView({ kind: "form", sending: true });
    const sent = await account.sendSignInLink(address, language);
    if (sent.ok) {
      setView({ kind: "linkSent", email: address });
    } else {
      setNotice(sent.error.kind);
      setView({ kind: "form", sending: false });
    }
  };

  const signOut = async (): Promise<void> => {
    setNotice(null);
    const result = await account.signOut();
    if (result.ok) setView({ kind: "signedOut" });
    else setNotice(result.error.kind);
  };

  return (
    <header className={styles.bar}>
      {leading !== undefined && <div className={styles.leading}>{leading}</div>}
      {view.kind === "signedOut" && (
        <>
          <span className={styles.status}>{text.deviceOnly}</span>
          <button
            className={styles.button}
            onClick={() => setView({ kind: "form", sending: false })}
          >
            {text.signIn}
          </button>
        </>
      )}
      {view.kind === "form" && (
        <form className={styles.form} onSubmit={(event) => void sendLink(event)}>
          <input
            className={styles.input}
            type="email"
            required
            autoFocus
            autoComplete="email"
            aria-label={text.email}
            placeholder={text.email}
            value={email}
            disabled={view.sending}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button className={styles.button} type="submit" disabled={view.sending}>
            {view.sending ? text.sending : text.send}
          </button>
          <button
            className={styles.button}
            type="button"
            disabled={view.sending}
            onClick={() => {
              setNotice(null);
              setView({ kind: "signedOut" });
            }}
          >
            {text.cancel}
          </button>
        </form>
      )}
      {view.kind === "linkSent" && (
        <span className={styles.status}>{text.linkSent(view.email)}</span>
      )}
      {view.kind === "signedIn" && (
        <>
          <span className={styles.status}>{text.signedIn(view.email)}</span>
          <button className={styles.button} onClick={() => void signOut()}>
            {text.signOut}
          </button>
        </>
      )}
      <span className={styles.notice} role="status" aria-live="polite">
        {notice === null ? "" : text[notice]}
      </span>
    </header>
  );
}
