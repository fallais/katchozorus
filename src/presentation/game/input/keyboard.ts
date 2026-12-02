import type { Button, InputController } from "./InputController";

const KEY_BINDINGS: Readonly<Record<string, Button>> = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  KeyZ: "a",
  Space: "a",
  KeyX: "b",
  Escape: "b",
  Backspace: "b",
  Enter: "start",
};

const isEditable = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

export function bindKeyboard(input: InputController, target: Window = window): () => void {
  const onKeyDown = (event: KeyboardEvent): void => {
    const button = KEY_BINDINGS[event.code];
    if (!button || isEditable(event.target) || event.ctrlKey || event.metaKey || event.altKey)
      return;
    event.preventDefault();
    if (!event.repeat) input.press(button, "keyboard");
  };
  const onKeyUp = (event: KeyboardEvent): void => {
    const button = KEY_BINDINGS[event.code];
    if (button) input.release(button, "keyboard");
  };
  // Keys released while the window is unfocused never fire keyup, which would leave them stuck.
  const onBlur = (): void => input.releaseAll("keyboard");

  target.addEventListener("keydown", onKeyDown);
  target.addEventListener("keyup", onKeyUp);
  target.addEventListener("blur", onBlur);
  return () => {
    target.removeEventListener("keydown", onKeyDown);
    target.removeEventListener("keyup", onKeyUp);
    target.removeEventListener("blur", onBlur);
    input.releaseAll("keyboard");
  };
}
