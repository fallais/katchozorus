import type { GameObjects } from "phaser";
import { getSpecies } from "@/content/catalog";
import { MAX_PARTY_SIZE, MAX_STORAGE_SIZE } from "@/domain/save/saveData";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { creatureFrame } from "../../sprites/creatureFrame";
import { t, typeNames } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { addText } from "../../text/pixelFont";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { ChoicePopup } from "./ChoicePopup";
import { maxHpOf, prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 44, rowHeight: 22, rows: 9 } as const;
const PREVIEW = { x: MAIN.x + 328, y: MAIN.y + 38, width: 282, height: 206 } as const;
const OPTIONS = ["take", "back"] as const;

/**
 * Creatures kept out of the team. One can join the team while it has room, or take a member's
 * place once it is full.
 */
export class StorageScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly count: GameObjects.BitmapText;
  private readonly sprite: GameObjects.Sprite;
  private readonly name: GameObjects.BitmapText;
  private readonly details: GameObjects.BitmapText;
  private readonly options: ChoicePopup;

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    this.list = new Menu(scene, {
      x: LIST.x,
      y: LIST.y,
      columns: 1,
      columnWidth: 0,
      rowHeight: LIST.rowHeight,
      capacity: LIST.rows,
      scrollMarkers: {
        x: PREVIEW.x - 24,
        top: LIST.y,
        bottom: LIST.y + (LIST.rows - 1) * LIST.rowHeight,
      },
    });
    this.count = addText(scene, 0, MAIN.y + 16, "");
    this.sprite = scene.add
      .sprite(PREVIEW.x + PREVIEW.width / 2, PREVIEW.y + 128, PLACEHOLDER_TEXTURE)
      .setOrigin(0.5, 1);
    this.name = addText(scene, 0, PREVIEW.y + 138, "");
    this.details = addText(scene, 0, PREVIEW.y + 160, "").setCenterAlign();
    this.options = new ChoicePopup(context, OPTIONS.length);
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MAIN.x, MAIN.y, MAIN.width, MAIN.height),
        addText(scene, LIST.x, MAIN.y + 16, t().menu.storage.title),
        this.count,
        ...this.list.objects,
        addWindow(scene, PREVIEW.x, PREVIEW.y, PREVIEW.width, PREVIEW.height),
        this.sprite,
        this.name,
        this.details,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    this.refresh();
    this.list.select(0);
    this.preview();
    this.container.setVisible(true);
    try {
      for (;;) {
        const index = await this.context.flow.choose(this.list, true, () => this.preview());
        if (index === null) return;
        const report = (await this.chooseTake(index)) ? await this.bringIn(index) : null;
        this.refresh();
        this.preview();
        if (report !== null) {
          await say(this.context, report);
          this.preview();
        }
      }
    } finally {
      this.container.setVisible(false);
    }
  }

  private refresh(): void {
    const { storage } = this.context.session.data;
    this.list.setItems(
      storage.map((c) => `${creatureName(c).padEnd(16)}${t().common.level(c.level)}`),
    );
    this.count.setText(t().menu.storage.count(storage.length, MAX_STORAGE_SIZE));
    this.count.setX(MAIN.x + MAIN.width - 18 - this.count.width);
  }

  private preview(): void {
    const creature = this.context.session.data.storage[this.list.index];
    this.sprite.setVisible(creature !== undefined);
    if (creature === undefined) {
      this.name.setText("");
      this.details.setText("");
      prompt(this.context, t().menu.storage.empty);
      return;
    }
    const species = getSpecies(creature.speciesId);
    this.sprite.setTexture(creatureKey(species.id), creatureFrame(species.id, creature.level));
    this.name.setText(`${creatureName(creature)}  ${t().common.level(creature.level)}`);
    this.details.setText(
      `${typeNames(species.types)}\n${t().common.hp} ${creature.hp}/${maxHpOf(creature)}`,
    );
    for (const text of [this.name, this.details]) {
      text.setX(PREVIEW.x + Math.floor((PREVIEW.width - text.width) / 2));
    }
    prompt(this.context, t().menu.storage.choose);
  }

  private async chooseTake(index: number): Promise<boolean> {
    const creature = this.context.session.data.storage[index];
    if (creature === undefined) return false;
    prompt(this.context, t().menu.team.whatAbout(creatureName(creature)));
    const full = this.context.session.data.party.length >= MAX_PARTY_SIZE;
    const labels = t().menu.storage.options;
    const choice = await this.options.choose([full ? labels.swap : labels.take, labels.back], []);
    return choice !== null && OPTIONS[choice] === "take";
  }

  /** Resolves with what to tell the player, or `null` if they backed out. */
  private async bringIn(index: number): Promise<string | null> {
    const { session } = this.context;
    const creature = session.data.storage[index];
    if (creature === undefined) return null;
    const name = creatureName(creature);
    if (session.data.party.length < MAX_PARTY_SIZE) {
      const taken = session.takeFromStorage(index);
      return taken.ok ? t().menu.storage.taken(name) : t().menu.storage.errors[taken.error];
    }
    const partyIndex = await this.chooseMember(name);
    if (partyIndex === null) return null;
    const leaving = session.data.party[partyIndex];
    if (leaving === undefined) return null;
    const swapped = session.swapWithStorage(partyIndex, index);
    return swapped.ok
      ? t().menu.storage.swapped(name, creatureName(leaving))
      : t().menu.storage.errors[swapped.error];
  }

  /** Shows the team over the storage list so the player can pick who goes to storage. */
  private async chooseMember(name: string): Promise<number | null> {
    const { team, flow, session } = this.context;
    team.show(session.data.party, maxHpOf);
    team.menu.select(0);
    this.container.setVisible(false);
    team.container.setVisible(true);
    prompt(this.context, t().menu.storage.swapWith(name));
    try {
      return await flow.choose(team.menu, true);
    } finally {
      team.container.setVisible(false);
      this.container.setVisible(true);
    }
  }
}
