import type { GameObjects } from "phaser";
import { getMove, getSpecies } from "@/content/catalog";
import { statsOf, type Creature } from "@/domain/creature/creature";
import { xpForLevel } from "@/domain/creature/experience";
import { stageAt } from "@/domain/creature/species";
import { MAX_LEVEL } from "@/domain/creature/stats";
import { creatureKey, PLACEHOLDER_TEXTURE } from "../../assets";
import { creatureFrame } from "../../sprites/creatureFrame";
import { controlHints } from "../../i18n/controlHints";
import { moveEffectName, moveName, t, typeName, typeNames } from "../../i18n/language";
import { creatureName } from "../../text/names";
import { addText } from "../../text/pixelFont";
import { UI_COLORS } from "../../ui/colors";
import { addWindow } from "../../ui/window";
import type { MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const PAGE = MENU_LAYOUT.page;
const PORTRAIT = { x: PAGE.x + 14, y: PAGE.y + 14, width: 172, height: 172 } as const;
const INFO_X = PORTRAIT.x + PORTRAIT.width + 20;
const RIGHT_X = INFO_X + 210;
const MOVES_Y = PORTRAIT.y + PORTRAIT.height + 16;

/** Full-page details of one team member. Up and down flip through the team. */
export class SummaryScreen {
  private readonly container: GameObjects.Container;
  private readonly sprite: GameObjects.Sprite;
  private readonly header: GameObjects.BitmapText;
  private readonly identity: GameObjects.BitmapText;
  private readonly stats: GameObjects.BitmapText;
  private readonly growth: GameObjects.BitmapText;
  private readonly moves: GameObjects.BitmapText;

  constructor(private readonly context: MenuContext) {
    const { scene } = context;
    this.sprite = scene.add
      .sprite(
        PORTRAIT.x + PORTRAIT.width / 2,
        PORTRAIT.y + PORTRAIT.height - 16,
        PLACEHOLDER_TEXTURE,
      )
      .setOrigin(0.5, 1);
    this.header = addText(scene, INFO_X, PORTRAIT.y + 8, "");
    this.identity = addText(scene, INFO_X, PORTRAIT.y + 32, "");
    this.stats = addText(scene, INFO_X, PORTRAIT.y + 84, "");
    this.growth = addText(scene, RIGHT_X, PORTRAIT.y + 84, "");
    this.moves = addText(scene, PORTRAIT.x + 6, MOVES_Y + 24, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, PAGE.x, PAGE.y, PAGE.width, PAGE.height),
        addWindow(scene, PORTRAIT.x, PORTRAIT.y, PORTRAIT.width, PORTRAIT.height),
        this.sprite,
        this.header,
        this.identity,
        this.stats,
        this.growth,
        addText(scene, PORTRAIT.x + 6, MOVES_Y, t().menu.summary.moves),
        this.moves,
        addText(
          scene,
          PORTRAIT.x + 6,
          PAGE.y + PAGE.height - 24,
          controlHints([
            ["upDown", t().common.hints.team],
            ["b", t().common.back],
          ]),
          UI_COLORS.muted,
        ),
      ])
      .setDepth(MENU_DEPTH.pages)
      .setVisible(false);
  }

  /** Resolves with the index of the member shown last, so the team list can follow along. */
  async open(index: number): Promise<number> {
    const { flow, controls, session } = this.context;
    let shown = index;
    this.render(shown);
    this.container.setVisible(true);
    await flow.until(() => {
      if (controls.confirmPressed() || controls.justPressed("b")) return true;
      const count = session.data.party.length;
      const step = controls.justPressed("down") ? 1 : controls.justPressed("up") ? -1 : 0;
      if (step !== 0 && count > 1) {
        shown = (shown + step + count) % count;
        this.render(shown);
      }
      return false;
    });
    this.container.setVisible(false);
    return shown;
  }

  private render(index: number): void {
    const creature = this.context.session.data.party[index];
    if (creature === undefined) throw new Error(`No team member at index ${index}`);
    const species = getSpecies(creature.speciesId);
    const stats = statsOf(creature, species);

    this.sprite.setTexture(creatureKey(species.id), creatureFrame(species.id, creature.level));
    this.header.setText(`${creatureName(creature)}   ${t().common.level(creature.level)}`);
    this.identity.setText(
      [
        t().menu.summary.stageAndSpecies(
          t().stage(stageAt(species, creature.level).stage),
          species.name,
        ),
        typeNames(species.types),
      ].join("\n"),
    );
    this.stats.setText(
      t().menu.summary.stats(
        `${creature.hp}/${stats.hp}`,
        `${creature.stamina}/${stats.stamina}`,
        stats.attack,
        stats.defense,
        stats.speed,
      ),
    );
    this.growth.setText(t().menu.summary.growth(creature.xp, this.xpToNext(creature)));
    this.moves.setText(
      creature.moves
        .map((id) => {
          const move = getMove(id);
          const type = move.type === null ? "-" : typeName(move.type);
          return t().menu.summary.move(
            moveName(id),
            type,
            move.power,
            move.staminaCost,
            moveEffectName(id),
          );
        })
        .join("\n"),
    );
  }

  private xpToNext(creature: Creature): string {
    return creature.level >= MAX_LEVEL ? "-" : String(xpForLevel(creature.level + 1) - creature.xp);
  }
}
