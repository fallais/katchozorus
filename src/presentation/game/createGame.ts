import { AUTO, Core, Game, Scale } from "phaser";
import type { GameServices } from "./GameServices";
import { integerZoom, SCREEN_HEIGHT, SCREEN_WIDTH } from "./display";
import type { InputController } from "./input/InputController";
import { bindKeyboard } from "./input/keyboard";
import { BootScene } from "./scenes/BootScene";
import { OverworldScene } from "./scenes/OverworldScene";
import { TitleScene } from "./scenes/TitleScene";
import { UI_COLORS } from "./ui/colors";
import { watchViewport } from "./watchViewport";

export interface GameHandle {
  destroy(): void;
}

export function createGame(
  parent: HTMLElement,
  services: GameServices,
  input: InputController,
): GameHandle {
  const game = new Game({
    type: AUTO,
    parent,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: UI_COLORS.background,
    pixelArt: true,
    banner: false,
    disableContextMenu: true,
    audio: { noAudio: true },
    scale: { mode: Scale.NONE, autoCenter: Scale.NO_CENTER },
    scene: [new BootScene(), new TitleScene(input), new OverworldScene(services, input)],
  });

  game.events.on(Core.Events.PRE_STEP, input.update, input);
  const unbindKeyboard = bindKeyboard(input);

  const fit = (): void => {
    game.scale.setZoom(
      integerZoom(parent.clientWidth, parent.clientHeight, window.devicePixelRatio),
    );
  };
  const stopWatching = watchViewport(parent, fit);
  fit();

  return {
    destroy() {
      stopWatching();
      unbindKeyboard();
      game.events.off(Core.Events.PRE_STEP, input.update, input);
      game.destroy(true);
    },
  };
}
