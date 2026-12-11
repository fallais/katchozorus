import type { GameObjects } from "phaser";
import { RECIPES, type RecipeContent } from "@/content/recipes";
import { timesCraftable, type CraftError } from "@/domain/profession/crafting";
import { PROFESSIONS, professionLevel, professionProgress } from "@/domain/profession/profession";
import { countOf } from "@/domain/item/inventory";
import { controlHints } from "../../i18n/controlHints";
import { itemList, itemName, itemText, professionName, t } from "../../i18n/language";
import { FONT_LAYOUT } from "../../text/fontLayout";
import { addText } from "../../text/pixelFont";
import { wrapText } from "../../text/wrap";
import { Menu } from "../../ui/Menu";
import { addWindow } from "../../ui/window";
import { prompt, say, type MenuContext } from "./MenuContext";
import { MENU_DEPTH, MENU_LAYOUT } from "./menuLayout";

const MAIN = MENU_LAYOUT.main;
const LIST = { x: MAIN.x + 18, y: MAIN.y + 60, rowHeight: 22, rows: 8 } as const;
const SKILLS = { x: MAIN.x + 250, y: MAIN.y + 12 } as const;
const DETAIL = { x: MAIN.x + 250, y: MAIN.y + 66, width: 360, height: 186, padding: 16 } as const;
const DETAIL_CHARS = Math.floor((DETAIL.width - 2 * DETAIL.padding) / FONT_LAYOUT.cellWidth);
/** Wide enough for the longest item name in every language, then the count or level. */
const NAME_COLUMN = 24;

/** The player's trades: how far each has come, and what they can make from what they carry. */
export class CraftsScreen {
  private readonly container: GameObjects.Container;
  private readonly list: Menu;
  private readonly skills: GameObjects.BitmapText;
  private readonly detail: GameObjects.BitmapText;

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
        x: DETAIL.x - 24,
        top: LIST.y,
        bottom: LIST.y + (LIST.rows - 1) * LIST.rowHeight,
      },
    });
    this.skills = addText(scene, SKILLS.x, SKILLS.y, "");
    this.detail = addText(scene, DETAIL.x + DETAIL.padding, DETAIL.y + DETAIL.padding, "");
    this.container = scene.add
      .container(0, 0, [
        addWindow(scene, MAIN.x, MAIN.y, MAIN.width, MAIN.height),
        addText(scene, LIST.x, MAIN.y + 16, t().menu.crafts.title),
        this.skills,
        ...this.list.objects,
        addWindow(scene, DETAIL.x, DETAIL.y, DETAIL.width, DETAIL.height),
        this.detail,
      ])
      .setDepth(MENU_DEPTH.screens)
      .setVisible(false);
  }

  async open(): Promise<void> {
    const { flow } = this.context;
    this.list.select(0);
    this.refresh();
    this.container.setVisible(true);
    try {
      for (;;) {
        this.showHints();
        const index = await flow.choose(this.list, true, () => this.describe());
        if (index === null) return;
        const recipe = RECIPES[index];
        if (recipe !== undefined) await this.craft(recipe);
        this.refresh();
      }
    } finally {
      this.container.setVisible(false);
    }
  }

  private async craft(recipe: RecipeContent): Promise<void> {
    const crafted = this.context.session.craft(recipe.id);
    if (!crafted.ok) {
      this.context.flow.play("denied");
      await say(this.context, this.problem(recipe, crafted.error));
      return;
    }
    const { items, levelBefore, levelAfter, needsMaster, questAdvanced } = crafted.value;
    this.refresh();
    await say(this.context, t().menu.crafts.made(itemList(items)));
    if (levelAfter > levelBefore) {
      const profession = professionName(recipe.profession);
      await say(this.context, t().overworld.gather.levelUp(profession, levelAfter));
      if (needsMaster) await say(this.context, t().overworld.gather.needsMaster(profession));
    }
    if (questAdvanced) await say(this.context, t().quests.placeReached);
  }

  private problem(recipe: RecipeContent, error: CraftError): string {
    const crafts = t().menu.crafts;
    switch (error) {
      case "skillTooLow":
        return crafts.skillTooLow(professionName(recipe.profession), recipe.level);
      case "missingIngredients":
        return crafts.missingIngredients;
      case "bagFull":
        return crafts.bagFull;
    }
  }

  private refresh(): void {
    const { session } = this.context;
    const { inventory, professions, professionCaps } = session.data;
    this.skills.setText(
      PROFESSIONS.map((profession) => {
        const progress = professionProgress(professions[profession], professionCaps[profession]);
        const { level, into, span, needsMaster } = progress;
        return t().menu.crafts.skill(professionName(profession), level, into, span, needsMaster);
      }).join("\n"),
    );
    this.list.setItems(
      RECIPES.map((recipe) => {
        const name = itemName(recipe.output.itemId).padEnd(NAME_COLUMN);
        const level = professionLevel(professions[recipe.profession]);
        return level < recipe.level
          ? `${name}${t().common.level(recipe.level)}`
          : `${name}x${timesCraftable(inventory, recipe)}`;
      }),
      RECIPES.map((recipe) => session.craftError(recipe.id) === null),
    );
    this.describe();
  }

  private describe(): void {
    const recipe = RECIPES[this.list.index];
    if (recipe === undefined) return;
    const { inventory } = this.context.session.data;
    const crafts = t().menu.crafts;
    const lines = [
      `${professionName(recipe.profession)} ${t().common.level(recipe.level)}`,
      `${crafts.needs}:`,
      ...Object.entries(recipe.ingredients).map(
        ([itemId, needed]) => `  ${itemName(itemId)} ${countOf(inventory, itemId)}/${needed}`,
      ),
      "",
      `${crafts.makes}: ${itemList({ [recipe.output.itemId]: recipe.output.count })}`,
      ...wrapText(itemText(recipe.output.itemId).description, DETAIL_CHARS),
    ];
    this.detail.setText(lines.join("\n"));
  }

  private showHints(): void {
    prompt(
      this.context,
      controlHints([
        ["upDown", t().common.hints.choose],
        ["a", t().menu.crafts.make],
        ["b", t().common.back],
      ]),
    );
  }
}
