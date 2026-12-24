import { AUTO, Core, Game, Scale } from "phaser";
import type { Settings } from "@/application/settings/Settings";
import type { GameServices } from "./GameServices";
import { setLanguage } from "./i18n/language";
import { fitViewport, SCREEN_HEIGHT, SCREEN_WIDTH } from "./display";
import type { InputController } from "./input/InputController";
import { bindKeyboard } from "./input/keyboard";
import { SessionStore } from "./SessionStore";
import { SettingsStore } from "./SettingsStore";
import { BattleScene } from "./scenes/BattleScene";
import { BootScene } from "./scenes/BootScene";
import { ConversationScene } from "./scenes/ConversationScene";
import { StartMenuScene } from "./scenes/menu/StartMenuScene";
import { OverworldScene } from "./scenes/OverworldScene";
import { StarterScene } from "./scenes/StarterScene";
import { TitleScene } from "./scenes/TitleScene";
import { TaskBoardScene } from "./scenes/TaskBoardScene";
import { TuneScene } from "./scenes/TuneScene";
import { WorldMapScene } from "./scenes/WorldMapScene";
import { UI_COLORS } from "./ui/colors";
import type { TextEntry } from "./ui/TextEntry";
import { watchViewport } from "./watchViewport";

/** A stalled frame (e.g. after the tab was hidden) should not count as minutes of play. */
const MAX_PLAYTIME_STEP_MS = 1000;

export interface GameHandle {
  destroy(): void;
}

export function createGame(
  parent: HTMLElement,
  services: GameServices,
  input: InputController,
  textEntry: TextEntry,
  settings: Settings,
): GameHandle {
  setLanguage(settings.language);
  const sessions = new SessionStore();
  const preferences = new SettingsStore(settings, services);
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
    loader: { baseURL: services.assetsBaseUrl },
    scale: { mode: Scale.NONE, autoCenter: Scale.NO_CENTER },
    scene: [
      new BootScene(),
      new TitleScene(services, input, sessions, preferences),
      new StarterScene(services, input, sessions),
      new OverworldScene(services, input, sessions),
      new BattleScene(input, sessions, services.sounds),
      new StartMenuScene(services, input, sessions, preferences, textEntry),
      new WorldMapScene(input, sessions),
      new ConversationScene(input, sessions, services.sounds),
      new TuneScene(services, input, sessions),
      new TaskBoardScene(services, input, sessions),
    ],
  });

  const countPlaytime = (_time: number, delta: number): void => {
    sessions.active?.addPlaytime(Math.min(delta, MAX_PLAYTIME_STEP_MS));
  };
  game.events.on(Core.Events.PRE_STEP, input.update, input);
  game.events.on(Core.Events.STEP, countPlaytime);
  const unbindKeyboard = bindKeyboard(input);

  const fit = (): void => {
    const view = fitViewport(parent.clientWidth, parent.clientHeight, window.devicePixelRatio);
    if (game.scale.width !== view.width || game.scale.height !== view.height) {
      game.scale.resize(view.width, view.height);
    }
    game.scale.setZoom(view.zoom);
  };
  const stopWatching = watchViewport(parent, fit);
  fit();

  return {
    destroy() {
      services.music.play(null);
      stopWatching();
      unbindKeyboard();
      game.events.off(Core.Events.PRE_STEP, input.update, input);
      game.events.off(Core.Events.STEP, countPlaytime);
      game.destroy(true);
    },
  };
}
