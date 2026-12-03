/** Buttons a hint can name, drawn the same way in every language. */
export const HINT_BUTTONS = {
  upDown: "▲▼",
  leftRight: "◀▶",
  a: "A",
  b: "B",
} as const;

export type HintButton = keyof typeof HINT_BUTTONS;

/** A button and what pressing it does, in the player's language. */
export type ControlHint = readonly [button: HintButton, action: string];

const SEPARATOR = "   ";

/** The line of button hints shown at the foot of a screen, e.g. "▲▼ Choose   B Back". */
export const controlHints = (hints: readonly ControlHint[]): string =>
  hints.map(([button, action]) => `${HINT_BUTTONS[button]} ${action}`).join(SEPARATOR);
