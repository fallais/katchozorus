import { describe, expect, it } from "vitest";
import { InputController } from "./InputController";

describe("InputController", () => {
  it("reports just-pressed only on the first frame", () => {
    const input = new InputController();
    input.press("a", "keyboard");
    input.update();
    expect(input.justPressed("a")).toBe(true);
    input.update();
    expect(input.justPressed("a")).toBe(false);
    expect(input.isDown("a")).toBe(true);
  });

  it("does not change state between updates", () => {
    const input = new InputController();
    input.update();
    input.press("b", "touch");
    expect(input.isDown("b")).toBe(false);
  });

  it("confirms with A or Start, once per press", () => {
    const input = new InputController();
    input.press("start", "keyboard");
    input.update();
    expect(input.confirmPressed()).toBe(true);
    input.update();
    expect(input.confirmPressed()).toBe(false);
    input.release("start", "keyboard");
    input.press("a", "touch");
    input.update();
    expect(input.confirmPressed()).toBe(true);
  });

  it("registers taps that start and end within one frame", () => {
    const input = new InputController();
    input.press("start", "touch");
    input.release("start", "touch");
    input.update();
    expect(input.justPressed("start")).toBe(true);
    input.update();
    expect(input.isDown("start")).toBe(false);
  });

  it("keeps a button held while any source holds it", () => {
    const input = new InputController();
    input.press("up", "keyboard");
    input.press("up", "touch");
    input.release("up", "keyboard");
    input.update();
    expect(input.isDown("up")).toBe(true);
    input.releaseAll("touch");
    input.update();
    expect(input.isDown("up")).toBe(false);
  });

  it("prefers the most recently pressed held direction", () => {
    const input = new InputController();
    input.press("left", "keyboard");
    input.press("up", "keyboard");
    input.update();
    expect(input.heldDirection()).toBe("up");
    input.release("up", "keyboard");
    input.update();
    expect(input.heldDirection()).toBe("left");
    input.release("left", "keyboard");
    input.update();
    expect(input.heldDirection()).toBeNull();
  });
});
