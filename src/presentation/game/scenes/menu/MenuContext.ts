import type { Scene } from "phaser";
import type { GameSession } from "@/application/game/GameSession";
import { getSpecies } from "@/content/catalog";
import { statsOf, type Creature } from "@/domain/creature/creature";
import type { InputController } from "../../input/InputController";
import type { MessageBox } from "../../ui/MessageBox";
import type { PartyList } from "../../ui/PartyList";
import type { SceneFlow } from "../../ui/SceneFlow";
import type { YesNoPanel } from "../../ui/YesNoPanel";

/** What every start menu screen shares: the scene, its flow, the game and the common widgets. */
export interface MenuContext {
  readonly scene: Scene;
  readonly flow: SceneFlow;
  readonly controls: InputController;
  readonly session: GameSession;
  readonly message: MessageBox;
  readonly team: PartyList;
  readonly yesNo: YesNoPanel;
}

export function say(context: MenuContext, text: string): Promise<void> {
  return context.flow.say(context.message.typewriter, text);
}

export function prompt(context: MenuContext, text: string): void {
  context.message.typewriter.showInstantly(text);
}

export const maxHpOf = (creature: Creature): number =>
  statsOf(creature, getSpecies(creature.speciesId)).hp;
