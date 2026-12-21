import type { GameObjects, Scene } from "phaser";
import { getSpecies } from "@/content/catalog";
import { statsOf, type Creature } from "@/domain/creature/creature";
import { xpForLevel } from "@/domain/creature/experience";
import { MAX_LEVEL, type Stats } from "@/domain/creature/stats";
import { t } from "../i18n/language";
import { creatureName } from "../text/names";
import { addText } from "../text/pixelFont";
import { Bar, HP_COLOR } from "../ui/Bar";
import { UI_COLORS } from "../ui/colors";
import { addWindow } from "../ui/window";

const WIDTH = 236;
const PAD = 14;
const BAR_X = 44;
const BAR_WIDTH = WIDTH - BAR_X - PAD - 4;
const HEIGHT = { wild: 58, player: 100 } as const;
const NAME_Y = 12;
const MARK_GAP = 5;
/** Rows down the name's glyph cell, so the mark sits on the same baseline as its capitals. */
const MARK_DROP = 2;

/** A drop of amber, the lure's stone, drawn row by row: outline, amber, then a glint. */
const AMBER_DROP = [
  "...o...",
  "..oao..",
  ".oaaao.",
  "oagaaao",
  "oagaaao",
  "oaaaaao",
  ".oaaao.",
  "..ooo..",
] as const;
const DROP_COLORS = { o: UI_COLORS.ink, a: UI_COLORS.amber, g: UI_COLORS.paperLight } as const;

function addAmberDrop(scene: Scene): GameObjects.Graphics {
  const graphics = scene.add.graphics();
  AMBER_DROP.forEach((row, y) => {
    [...row].forEach((pixel, x) => {
      if (pixel === "o" || pixel === "a" || pixel === "g") {
        graphics.fillStyle(DROP_COLORS[pixel]).fillRect(x, y, 1, 1);
      }
    });
  });
  return graphics;
}

export type HudVariant = keyof typeof HEIGHT;

/** Name, level and gauges for one side of the battle. The player's side also shows SP and XP. */
export class CreatureHud {
  readonly container: GameObjects.Container;
  private readonly name: GameObjects.BitmapText;
  private readonly level: GameObjects.BitmapText;
  private readonly hpBar: Bar;
  private readonly hpText: GameObjects.BitmapText | null;
  private readonly staminaBar: Bar | null;
  private readonly xpBar: Bar | null;
  /** On the wild side only: shown when the player has already tamed one of its kind. */
  private readonly tamedMark: GameObjects.Graphics | null;
  private creature: Creature | null = null;
  private max: Stats | null = null;

  constructor(scene: Scene, x: number, y: number, variant: HudVariant) {
    const label = (text: string, row: number) => addText(scene, PAD, row - 4, text);
    this.name = addText(scene, PAD, NAME_Y, "");
    this.level = addText(scene, 0, NAME_Y, "");
    this.hpBar = new Bar(scene, BAR_X, 36, BAR_WIDTH, 6, HP_COLOR);
    const parts: GameObjects.GameObject[] = [
      addWindow(scene, 0, 0, WIDTH, HEIGHT[variant]),
      this.name,
      this.level,
      label(t().common.hp, 36),
      this.hpBar.graphics,
    ];

    if (variant === "player") {
      this.hpText = addText(scene, 0, 46, "");
      this.staminaBar = new Bar(scene, BAR_X, 68, BAR_WIDTH, 4, () => UI_COLORS.stamina);
      this.xpBar = new Bar(scene, BAR_X, 84, BAR_WIDTH, 3, () => UI_COLORS.xp);
      parts.push(
        this.hpText,
        label(t().common.sp, 68),
        this.staminaBar.graphics,
        label(t().common.xp, 84),
        this.xpBar.graphics,
      );
    } else {
      this.hpText = null;
      this.staminaBar = null;
      this.xpBar = null;
    }
    this.tamedMark = variant === "wild" ? addAmberDrop(scene).setVisible(false) : null;
    if (this.tamedMark) parts.push(this.tamedMark);
    this.container = scene.add.container(x, y, parts);
  }

  get current(): Creature {
    if (this.creature === null) throw new Error("HUD has no creature");
    return this.creature;
  }

  /** `tamed`: the player already has one of its kind, so the wild side marks it. */
  show(creature: Creature, tamed = false): void {
    this.creature = creature;
    this.max = statsOf(creature, getSpecies(creature.speciesId));
    this.name.setText(creatureName(creature));
    this.level.setText(t().common.level(creature.level));
    this.level.setX(WIDTH - PAD - Math.ceil(this.level.width));
    this.tamedMark
      ?.setPosition(PAD + Math.ceil(this.name.width) + MARK_GAP, NAME_Y + MARK_DROP)
      .setVisible(tamed);
    this.setHp(creature.hp);
    this.setStamina(creature.stamina);
    this.setXp(creature.xp);
  }

  /** Moves to a new level mid-animation: the XP bar restarts and maximums grow. */
  setLevel(level: number): void {
    const { creature } = this.require();
    this.creature = { ...creature, level };
    this.max = statsOf(this.creature, getSpecies(creature.speciesId));
    this.level.setText(t().common.level(level));
    this.level.setX(WIDTH - PAD - Math.ceil(this.level.width));
    this.setHp(Math.min(creature.hp, this.max.hp));
    this.setXp(xpForLevel(level));
  }

  setHp(hp: number): void {
    const { creature, max } = this.require();
    this.creature = { ...creature, hp };
    this.hpBar.set(hp / max.hp);
    if (this.hpText) {
      this.hpText.setText(`${hp}/${max.hp}`);
      this.hpText.setX(WIDTH - PAD - 4 - Math.ceil(this.hpText.width));
    }
  }

  setStamina(stamina: number): void {
    const { creature, max } = this.require();
    this.creature = { ...creature, stamina };
    this.staminaBar?.set(stamina / max.stamina);
  }

  /** Fills the XP bar within the creature's current level. */
  setXp(xp: number): void {
    const { creature } = this.require();
    this.creature = { ...creature, xp };
    if (!this.xpBar) return;
    if (creature.level >= MAX_LEVEL) {
      this.xpBar.set(1);
      return;
    }
    const floor = xpForLevel(creature.level);
    this.xpBar.set((xp - floor) / (xpForLevel(creature.level + 1) - floor));
  }

  private require(): { creature: Creature; max: Stats } {
    if (this.creature === null || this.max === null) throw new Error("HUD has no creature");
    return { creature: this.creature, max: this.max };
  }
}
