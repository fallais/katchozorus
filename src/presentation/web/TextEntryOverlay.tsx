"use client";

import { useState, useSyncExternalStore, type FormEvent, type KeyboardEvent } from "react";
import type { TextEntry, TextEntryRequest } from "@/presentation/game/ui/TextEntry";
import styles from "./TextEntryOverlay.module.css";

interface TextEntryOverlayProps {
  readonly entry: TextEntry;
}

/** The email field the game asks for, drawn by the page over the canvas while a request is open. */
export function TextEntryOverlay({ entry }: TextEntryOverlayProps) {
  const request = useSyncExternalStore(
    (listener) => entry.subscribe(listener),
    () => entry.current(),
    () => null,
  );
  if (request === null) return null;
  return <EmailForm key={request.label} entry={entry} request={request} />;
}

function EmailForm({ entry, request }: { entry: TextEntry; request: TextEntryRequest }) {
  const [email, setEmail] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    entry.answer(email);
  };
  const cancelOnEscape = (event: KeyboardEvent<HTMLFormElement>): void => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    entry.answer(null);
  };

  return (
    <div className={styles.backdrop}>
      <form className={styles.window} onSubmit={submit} onKeyDown={cancelOnEscape}>
        <label className={styles.label}>
          {request.label}
          <input
            className={styles.input}
            type="email"
            required
            autoFocus
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <div className={styles.actions}>
          <button className={styles.button} type="button" onClick={() => entry.answer(null)}>
            {request.cancel}
          </button>
          <button className={styles.button} type="submit">
            {request.submit}
          </button>
        </div>
      </form>
    </div>
  );
}
