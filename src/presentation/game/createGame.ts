import { AUTO, Game, Scale } from "phaser";
import type { GameServices } from "./GameServices";
import { integerZoom, SCREEN_HEIGHT, SCREEN_WIDTH } from "./display";
import { BootScene } from "./scenes/BootScene";
import { OverworldScene } from "./scenes/OverworldScene";
import { UI_COLORS } from "./ui/colors";
import { watchViewport } from "./watchViewport";

export interface GameHandle {
  destroy(): void;
}

export function createGame(parent: HTMLElement, services: GameServices): GameHandle {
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
    scene: [new BootScene(), new OverworldScene(services)],
  });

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
      game.destroy(true);
    },
  };
}
