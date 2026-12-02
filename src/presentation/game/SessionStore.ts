import type { GameSession } from "@/application/game/GameSession";

/** Holds the running game so every scene works on the same session. */
export class SessionStore {
  private session: GameSession | null = null;

  set(session: GameSession): void {
    this.session = session;
  }

  /** The running game, or `null` before one is started or loaded. */
  get active(): GameSession | null {
    return this.session;
  }

  get current(): GameSession {
    if (this.session === null) throw new Error("No game in progress");
    return this.session;
  }
}
