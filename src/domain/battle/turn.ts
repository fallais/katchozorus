import type { Catalog } from "../catalog";
import { gainExperience, isFainted, statsOf, type Creature } from "../creature/creature";
import { scaledXp, xpReward } from "../creature/experience";
import { consumeItem } from "../item/inventory";
import { isTending } from "../item/item";
import { applyRestore } from "../item/restore";
import { isQuick, type Move } from "../creature/move";
import type { Stats } from "../creature/stats";
import { err, ok, type Result } from "../shared/result";
import { chance, type Rng } from "../shared/random";
import {
  activeCreature,
  canFlee,
  affordableMoves,
  canSwitchTo,
  itemUseError,
  type BattleAction,
  type BattleActionError,
  type BattleEvent,
  type BattleOutcome,
  type BattleSide,
  type BattleState,
  type TurnResult,
} from "./battle";
import { attemptCatch } from "./catching";
import { computeDamage, rollAccuracy } from "./damage";
import { fleeChance } from "./fleeing";
import { staminaRegen } from "./stamina";
import { chooseWildMove } from "./wildAi";

export interface BattleContext {
  readonly catalog: Catalog;
  readonly rng: Rng;
}

export function validateAction(
  state: BattleState,
  action: BattleAction,
  catalog: Catalog,
): BattleActionError | null {
  if (state.phase === "ended") return "battleOver";
  if (state.phase === "replace") {
    if (action.kind !== "switch") return "mustReplace";
    return canSwitchTo(state, action.partyIndex) ? null : "invalidSwitch";
  }

  switch (action.kind) {
    case "fight": {
      const active = activeCreature(state);
      const affordable = affordableMoves(active, catalog);
      if (action.moveId === catalog.exhaustedMoveId) {
        return affordable.length === 0 ? null : "notEnoughStamina";
      }
      if (!active.moves.includes(action.moveId)) return "unknownMove";
      return affordable.some((move) => move.id === action.moveId) ? null : "notEnoughStamina";
    }
    case "item":
      return itemUseError(state, action.itemId, action.targetIndex, catalog);
    case "switch":
      return canSwitchTo(state, action.partyIndex) ? null : "invalidSwitch";
    case "run":
      return canFlee(state) ? null : "cannotFlee";
  }
}

/**
 * Plays one turn. Fleeing, switching and items always go before the wild creature acts;
 * when both sides attack, a quick move goes before one that is not, then the faster creature
 * strikes first and speed ties are a coin flip.
 */
export function resolveTurn(
  state: BattleState,
  action: BattleAction,
  context: BattleContext,
): Result<TurnResult, BattleActionError> {
  const error = validateAction(state, action, context.catalog);
  if (error !== null) return err(error);
  const turn = new Turn(state, context);
  turn.play(action);
  return ok({ state: turn.state, events: turn.events });
}

/** A hit that lands always takes something off, however tough the target. */
const toughened = (damage: number, toughness: number): number =>
  damage === 0 ? 0 : Math.max(1, Math.round(damage / toughness));

class Turn {
  readonly events: BattleEvent[] = [];
  private readonly catalog: Catalog;
  private readonly rng: Rng;

  constructor(
    public state: BattleState,
    context: BattleContext,
  ) {
    this.catalog = context.catalog;
    this.rng = context.rng;
  }

  play(action: BattleAction): void {
    if (this.state.phase === "replace") {
      if (action.kind === "switch") this.switchTo(action.partyIndex);
      return;
    }

    switch (action.kind) {
      case "run":
        if (this.tryToFlee()) return;
        this.wildAttacks();
        break;
      case "switch":
        this.switchTo(action.partyIndex);
        this.wildAttacks();
        break;
      case "item":
        this.useItem(action.itemId, action.targetIndex);
        if (this.state.phase === "choose") this.wildAttacks();
        break;
      case "fight":
        this.exchangeBlows(action.moveId);
        break;
    }
    this.recoverStamina();
  }

  private exchangeBlows(playerMoveId: string): void {
    const wildMoveId = chooseWildMove(
      this.state.wild,
      activeCreature(this.state),
      this.catalog,
      this.rng,
    );
    const playerSpeed = this.stats(activeCreature(this.state)).speed;
    const wildSpeed = this.stats(this.state.wild).speed;
    const playerQuick = isQuick(this.catalog.move(playerMoveId));
    const playerFirst =
      playerQuick !== isQuick(this.catalog.move(wildMoveId))
        ? playerQuick
        : playerSpeed === wildSpeed
          ? chance(this.rng, 0.5)
          : playerSpeed > wildSpeed;

    if (playerFirst) {
      this.attack("player", playerMoveId);
      if (this.state.phase === "choose") this.attack("wild", wildMoveId);
    } else {
      this.attack("wild", wildMoveId);
      if (this.state.phase === "choose") this.attack("player", playerMoveId);
    }
  }

  private wildAttacks(): void {
    const moveId = chooseWildMove(
      this.state.wild,
      activeCreature(this.state),
      this.catalog,
      this.rng,
    );
    this.attack("wild", moveId);
  }

  private attack(side: BattleSide, moveId: string): void {
    const targetSide: BattleSide = side === "player" ? "wild" : "player";
    const attacker = this.creature(side);
    const move = this.catalog.move(moveId);
    const stamina = Math.max(0, attacker.stamina - move.staminaCost);
    this.setCreature(side, { ...attacker, stamina });
    this.events.push({
      kind: "moveUsed",
      side,
      moveId,
      exhausted: moveId === this.catalog.exhaustedMoveId,
      stamina,
    });

    if (!rollAccuracy(move, this.rng)) {
      this.events.push({ kind: "missed", side });
      return;
    }

    const defender = this.creature(targetSide);
    const result = computeDamage(
      {
        move,
        attackerLevel: attacker.level,
        attackerTypes: this.catalog.species(attacker.speciesId).types,
        attack: this.stats(attacker).attack,
        defense: this.stats(defender).defense,
        defenderTypes: this.catalog.species(defender.speciesId).types,
        attackerHpShare: attacker.hp / this.stats(attacker).hp,
      },
      this.rng,
    );
    const damage =
      targetSide === "wild" ? toughened(result.damage, this.state.wildToughness) : result.damage;
    const hp = Math.max(0, defender.hp - damage);
    this.setCreature(targetSide, { ...defender, hp });
    this.events.push({
      kind: "damaged",
      side: targetSide,
      amount: defender.hp - hp,
      hp,
      effectiveness: result.effectiveness,
      critical: result.critical,
    });
    this.afterBlow(side, move, defender.hp - hp);
    if (hp === 0) this.collapse(targetSide);
  }

  /** What a move's effect does once its blow has landed, before anyone collapses from it. */
  private afterBlow(side: BattleSide, move: Move, dealt: number): void {
    const { effect } = move;
    if (effect === undefined || dealt === 0) return;
    const attacker = this.creature(side);
    switch (effect.kind) {
      case "recoil": {
        const hp = Math.max(1, attacker.hp - Math.max(1, Math.round(dealt * effect.share)));
        if (hp === attacker.hp) return;
        this.setCreature(side, { ...attacker, hp });
        this.events.push({ kind: "recoiled", side, amount: attacker.hp - hp, hp });
        return;
      }
      case "drain": {
        const regained = Math.max(1, Math.round(dealt * effect.share));
        const hp = Math.min(this.stats(attacker).hp, attacker.hp + regained);
        if (hp === attacker.hp) return;
        this.setCreature(side, { ...attacker, hp });
        this.events.push({ kind: "drained", side, amount: hp - attacker.hp, hp });
        return;
      }
      case "wind": {
        const targetSide: BattleSide = side === "player" ? "wild" : "player";
        const target = this.creature(targetSide);
        const stamina = Math.max(0, target.stamina - effect.stamina);
        if (isFainted(target) || stamina === target.stamina) return;
        this.setCreature(targetSide, { ...target, stamina });
        this.events.push({
          kind: "winded",
          side: targetSide,
          amount: target.stamina - stamina,
          stamina,
        });
        return;
      }
      case "quick":
      case "keen":
      case "lastStand":
        return;
    }
  }

  private collapse(side: BattleSide): void {
    this.events.push({ kind: "collapsed", side });
    if (side === "wild") {
      this.awardExperience();
      this.end("won");
      return;
    }
    const canContinue = this.state.party.some((_, index) => canSwitchTo(this.state, index));
    if (canContinue) this.state = { ...this.state, phase: "replace" };
    else this.end("lost");
  }

  private awardExperience(): void {
    const { wild, participants } = this.state;
    const earners = this.state.party.flatMap((creature, index) =>
      participants.includes(creature.uid) && !isFainted(creature) ? [index] : [],
    );
    if (earners.length === 0) return;

    const reward = xpReward(this.catalog.species(wild.speciesId), wild.level);
    const share = Math.max(1, Math.floor(reward / earners.length));
    const party = [...this.state.party];
    for (const index of earners) {
      const before = party[index];
      if (before === undefined) continue;
      const earned = scaledXp(share, wild.level, before.level);
      const growth = gainExperience(before, this.catalog.species(before.speciesId), earned);
      party[index] = growth.creature;
      this.events.push({
        kind: "experience",
        partyIndex: index,
        amount: growth.creature.xp - before.xp,
        before,
        after: growth.creature,
        growth: growth.events,
      });
    }
    this.state = { ...this.state, party };
  }

  private tryToFlee(): boolean {
    const odds = fleeChance(
      this.stats(activeCreature(this.state)).speed,
      this.stats(this.state.wild).speed,
      this.state.failedFlees,
    );
    const escaped = chance(this.rng, odds);
    this.events.push({ kind: "fleeAttempt", escaped });
    if (escaped) this.end("fled");
    else this.state = { ...this.state, failedFlees: this.state.failedFlees + 1 };
    return escaped;
  }

  private switchTo(partyIndex: number): void {
    const incoming = this.state.party[partyIndex];
    if (incoming === undefined) throw new Error(`No party member at index ${partyIndex}`);
    const { participants } = this.state;
    this.state = {
      ...this.state,
      activeIndex: partyIndex,
      phase: "choose",
      participants: participants.includes(incoming.uid)
        ? participants
        : [...participants, incoming.uid],
    };
    this.events.push({ kind: "switched", partyIndex });
  }

  private useItem(itemId: string, targetIndex: number | null): void {
    this.consume(itemId);
    this.events.push({ kind: "itemUsed", itemId, targetIndex });
    const { effect } = this.catalog.item(itemId);

    if (effect.kind === "lure") {
      const { wild } = this.state;
      const result = attemptCatch(
        {
          catchRate: this.catalog.species(wild.speciesId).catchRate,
          hp: wild.hp,
          maxHp: this.stats(wild).hp,
          lureBonus: effect.bonus,
        },
        this.rng,
      );
      this.events.push({ kind: "catchAttempt", wobbles: result.wobbles, caught: result.caught });
      if (result.caught) {
        this.state = { ...this.state, wild: { ...wild, originalTrainerId: this.state.trainerId } };
        this.end("caught");
      }
      return;
    }

    if (!isTending(effect)) throw new Error(`Item ${itemId} cannot be used in battle`);
    if (targetIndex === null) throw new Error(`Item ${itemId} needs a target`);
    const target = this.state.party[targetIndex];
    if (target === undefined) throw new Error(`No party member at index ${targetIndex}`);
    const restored = applyRestore(target, this.catalog.species(target.speciesId), effect);
    if (!restored.ok) throw new Error(`Validated item use failed: ${restored.error}`);
    const { creature, amount } = restored.value;
    this.setPartyMember(targetIndex, creature);
    switch (effect.kind) {
      case "restoreHp":
        this.events.push({ kind: "healed", partyIndex: targetIndex, amount, hp: creature.hp });
        return;
      case "restoreStamina":
        this.events.push({
          kind: "staminaRestored",
          partyIndex: targetIndex,
          amount,
          stamina: creature.stamina,
        });
        return;
      case "revive":
        this.events.push({ kind: "revived", partyIndex: targetIndex, hp: creature.hp });
        return;
    }
  }

  private consume(itemId: string): void {
    this.state = { ...this.state, inventory: consumeItem(this.state.inventory, itemId) };
  }

  private recoverStamina(): void {
    if (this.state.phase === "ended") return;
    for (const side of ["player", "wild"] as const) {
      const creature = this.creature(side);
      if (isFainted(creature)) continue;
      const max = this.stats(creature).stamina;
      const stamina = Math.min(max, creature.stamina + staminaRegen(max));
      if (stamina === creature.stamina) continue;
      this.setCreature(side, { ...creature, stamina });
      this.events.push({ kind: "staminaRecovered", side, stamina });
    }
  }

  private end(outcome: BattleOutcome): void {
    this.state = { ...this.state, phase: "ended", outcome };
    this.events.push({ kind: "ended", outcome });
  }

  private creature(side: BattleSide): Creature {
    return side === "player" ? activeCreature(this.state) : this.state.wild;
  }

  private setCreature(side: BattleSide, creature: Creature): void {
    if (side === "wild") this.state = { ...this.state, wild: creature };
    else this.setPartyMember(this.state.activeIndex, creature);
  }

  private setPartyMember(index: number, creature: Creature): void {
    this.state = {
      ...this.state,
      party: this.state.party.map((member, i) => (i === index ? creature : member)),
    };
  }

  private stats(creature: Creature): Stats {
    return statsOf(creature, this.catalog.species(creature.speciesId));
  }
}
