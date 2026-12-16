"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { AccountGateway, AccountError } from "@/application/ports/AccountGateway";
import type { Language } from "@/domain/shared/language";
import { MESSAGES } from "@/presentation/game/i18n/language";
import { LOGIN_TEXT } from "./loginText";
import styles from "./LoginPanel.module.css";

type AccountState =
  | { readonly kind: "checking" }
  | { readonly kind: "signedOut" }
  | { readonly kind: "signedIn"; readonly email: string }
  | { readonly kind: "failed"; readonly error: AccountError };

type Request =
  | { readonly kind: "idle" }
  | { readonly kind: "sending" }
  | { readonly kind: "sent"; readonly email: string }
  | { readonly kind: "refused"; readonly message: string };

export interface LoginPanelProps {
  /** `null` in an edition with no server behind it. */
  readonly account: AccountGateway | null;
  readonly language: Language;
}

export function LoginPanel({ account, language }: LoginPanelProps) {
  const text = LOGIN_TEXT[language];
  const accountText = MESSAGES[language].account;
  const [state, setState] = useState<AccountState>({ kind: "checking" });
  const [request, setRequest] = useState<Request>({ kind: "idle" });
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (account === null) return;
    let live = true;
    void account.current().then((current) => {
      if (!live) return;
      if (!current.ok) setState({ kind: "failed", error: current.error });
      else if (current.value === null) setState({ kind: "signedOut" });
      else setState({ kind: "signedIn", email: current.value.email });
    });
    return () => {
      live = false;
    };
  }, [account]);

  if (account === null) {
    return (
      <Panel title={text.title} home={text.home}>
        <p>{text.unavailable}</p>
        <Link href="/play" className={styles.primary}>
          {text.play}
        </Link>
      </Panel>
    );
  }

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (address === "") return;
    setRequest({ kind: "sending" });
    const sent = await account.sendSignInLink(address, language);
    setRequest(
      sent.ok
        ? { kind: "sent", email: address }
        : { kind: "refused", message: accountText[sent.error.kind] },
    );
  };

  const signOut = async () => {
    const result = await account.signOut();
    if (result.ok) setState({ kind: "signedOut" });
    else setState({ kind: "failed", error: result.error });
  };

  return (
    <Panel title={text.title} home={text.home}>
      {state.kind === "checking" ? <p className={styles.muted}>{text.checking}</p> : null}
      {state.kind === "failed" ? (
        <p className={styles.error}>{accountText[state.error.kind]}</p>
      ) : null}
      {state.kind === "signedIn" ? (
        <>
          <p>{text.signedInAs(state.email)}</p>
          <div className={styles.actions}>
            <Link href="/play" className={styles.primary}>
              {text.play}
            </Link>
            <button type="button" className={styles.secondary} onClick={() => void signOut()}>
              {accountText.signOut}
            </button>
          </div>
        </>
      ) : null}
      {state.kind === "signedOut" ? (
        <>
          <p>{text.intro}</p>
          {request.kind === "sent" ? (
            <p className={styles.success} role="status">
              {accountText.linkSent(request.email)}
            </p>
          ) : (
            <form className={styles.form} onSubmit={(event) => void send(event)}>
              <label className={styles.label} htmlFor="login-email">
                {accountText.email}
              </label>
              <input
                id="login-email"
                className={styles.input}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={request.kind === "sending"}
              />
              <button
                type="submit"
                className={styles.primary}
                disabled={request.kind === "sending"}
              >
                {request.kind === "sending" ? accountText.sending : accountText.send}
              </button>
              <p className={styles.error} role="alert">
                {request.kind === "refused" ? request.message : ""}
              </p>
            </form>
          )}
          <Link href="/play" className={styles.link}>
            {text.playAsGuest}
          </Link>
        </>
      ) : null}
    </Panel>
  );
}

function Panel({
  title,
  home,
  children,
}: {
  readonly title: string;
  readonly home: string;
  readonly children: ReactNode;
}) {
  return (
    <section className={styles.panel}>
      <h1 className={styles.title}>{title}</h1>
      {children}
      <Link href="/" className={styles.link}>
        {home}
      </Link>
    </section>
  );
}
