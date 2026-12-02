export interface TextEntryRequest {
  readonly label: string;
  readonly submit: string;
  readonly cancel: string;
}

/**
 * Lets the game ask the player to type text. The canvas cannot host a real text field, so the page
 * draws one over the game while a request is open and answers it here.
 */
export class TextEntry {
  private request: TextEntryRequest | null = null;
  private resolve: ((answer: string | null) => void) | null = null;
  private readonly listeners = new Set<() => void>();

  /** Resolves with the trimmed text, or `null` when the player cancels or another request replaces it. */
  ask(request: TextEntryRequest): Promise<string | null> {
    this.answer(null);
    return new Promise((resolve) => {
      this.request = request;
      this.resolve = resolve;
      this.notify();
    });
  }

  current(): TextEntryRequest | null {
    return this.request;
  }

  answer(text: string | null): void {
    const resolve = this.resolve;
    if (resolve === null) return;
    this.request = null;
    this.resolve = null;
    this.notify();
    resolve(text === null ? null : text.trim());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
