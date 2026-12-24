import { Scene } from "phaser";
import type { BoardLine } from "@/application/game/GameSession";
import { getSpecies } from "@/content/catalog";
import { TASKS_PER_BOARD } from "@/domain/quest/dailyTasks";
import type { GameServices } from "../GameServices";
import type { InputController } from "../input/InputController";
import type { SessionStore } from "../SessionStore";
import { t } from "../i18n/language";
import { FONT_LAYOUT } from "../text/fontLayout";
import { addText } from "../text/pixelFont";
import { UI_COLORS } from "../ui/colors";
import { Menu } from "../ui/Menu";
import { addMessageBox, type MessageBox } from "../ui/MessageBox";
import { SceneFlow } from "../ui/SceneFlow";
import { centreStage } from "../ui/stage";
import { addWindow } from "../ui/window";
import { MENU_LAYOUT } from "./menu/menuLayout";
import { MAX_FRAME_DELTA_MS, SCENE_KEYS } from "./sceneKeys";

export interface TaskBoardData {
  readonly mapId: string;
  readonly encounterTableId: string;
  /** The paused scene to hand back to once the player turns away from the board. */
  readonly returnTo: string;
}

const PANEL = { x: 60, y: 60, width: 520, height: 170, padding: 24 } as const;
const ROW_HEIGHT = 30;
/** Columns of a line, in characters: what to do, how far along, what it pays. */
const COLUMNS = { task: 38, state: 12 } as const;

/**
 * A camp's board, over the paused overworld: the day's tasks, each to take on, follow or hand in
 * for its pay.
 */
export class TaskBoardScene extends Scene {
  private flow!: SceneFlow;
  private message!: MessageBox;
  private menu!: Menu;
  private lines: readonly BoardLine[] = [];

  constructor(
    private readonly services: GameServices,
    private readonly controls: InputController,
    private readonly sessions: SessionStore,
  ) {
    super(SCENE_KEYS.taskBoard);
  }

  create(data: TaskBoardData): void {
    centreStage(this);
    this.scene.bringToTop();
    this.flow = new SceneFlow(this, this.controls, this.services.sounds);
    const heading = t().board.title;
    this.menu = new Menu(this, {
      x: PANEL.x + PANEL.padding + 2 * FONT_LAYOUT.cellWidth,
      y: PANEL.y + 56,
      columns: 1,
      columnWidth: 0,
      rowHeight: ROW_HEIGHT,
      capacity: TASKS_PER_BOARD,
    });
    this.add.container(0, 0, [
      addWindow(this, PANEL.x, PANEL.y, PANEL.width, PANEL.height),
      addText(
        this,
        PANEL.x + Math.floor((PANEL.width - heading.length * FONT_LAYOUT.cellWidth) / 2),
        PANEL.y + 18,
        heading,
      ),
      ...this.menu.objects,
      addText(
        this,
        PANEL.x + PANEL.padding,
        PANEL.y + PANEL.height - 28,
        t().board.wiped,
        UI_COLORS.muted,
      ),
    ]);
    this.message = addMessageBox(this, MENU_LAYOUT.message);
    this.run(data).catch(reportError);
  }

  override update(_time: number, rawDelta: number): void {
    this.flow.update(Math.min(rawDelta, MAX_FRAME_DELTA_MS));
  }

  private async run(data: TaskBoardData): Promise<void> {
    const session = this.sessions.current;
    const describe = () => {
      const line = this.lines[this.menu.index];
      if (line !== undefined) this.message.typewriter.showInstantly(this.hint(line));
    };
    this.menu.select(0);
    for (;;) {
      this.lines = session.dailyBoard(data.mapId, data.encounterTableId);
      this.menu.setItems(this.lines.map((line) => this.row(line)));
      describe();
      const index = await this.flow.choose(this.menu, true, describe);
      const line = index === null ? undefined : this.lines[index];
      if (index === null || line === undefined) break;
      if (line.status === "open") {
        session.takeDailyTask(data.mapId, data.encounterTableId, index);
        await this.say(t().board.taken);
      } else if (line.status === "ready") {
        const paid = session.claimDailyTask(data.mapId, index);
        this.services.sounds.play("questDone");
        await this.say(t().board.done);
        if (paid > 0) await this.say(t().quests.money(t().number(paid)));
      }
    }
    this.scene.resume(data.returnTo);
    this.scene.stop();
  }

  private row(line: BoardLine): string {
    const { task } = line;
    const species = getSpecies(task.speciesId).name;
    const what =
      task.kind === "catch" ? t().board.tame(species) : t().board.beat(task.count, species);
    const state =
      line.status === "active" ? `${line.progress}/${task.count}` : t().board.states[line.status];
    return `${what.padEnd(COLUMNS.task)}${state.padEnd(COLUMNS.state)}${t().number(line.reward)}`;
  }

  private hint(line: BoardLine): string {
    const pay = t().number(line.reward);
    switch (line.status) {
      case "open":
        return t().board.hints.open(pay);
      case "active":
        return t().board.hints.active;
      case "ready":
        return t().board.hints.ready(pay);
      case "claimed":
        return t().board.hints.claimed;
    }
  }

  private say(text: string): Promise<void> {
    return this.flow.say(this.message.typewriter, text);
  }
}
