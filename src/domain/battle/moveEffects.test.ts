import { describe, expect, it } from "vitest";
import { createCreature, statsOf, type Creature } from "../creature/creature";
import type { Move, MoveEffect } from "../creature/move";
import type { Species } from "../creature/species";
import { constantRng, makeCatalog, makeMove, makeSpecies } from "../testing/fixtures";
import { startWildBattle, type BattleEvent, type TurnResult } from "./battle";
import { resolveTurn } from "./turn";

const species = (id: string, speed: number, moveId: string): Species => {
  const baseStats = { hp: 60, attack: 60, defense: 60, speed, stamina: 60 };
  return makeSpecies({
    id,
    stages: [
      { stage: "hatchling", minLevel: 1, baseStats },
      { stage: "juvenile", minLevel: 30, baseStats },
      { stage: "adult", minLevel: 60, baseStats },
    ],
    learnset: [{ level: 1, moveId }],
  });
};

const PLAIN = makeMove({ id: "plain", power: 40, staminaCost: 2 });

/** One turn where the player's creature uses a move with the effect and the wild one a plain move. */
function exchange(
  effect: MoveEffect,
  options: { playerSpeed?: number; playerHp?: number; wildHp?: number; power?: number } = {},
): { turn: TurnResult; player: Creature; wild: Creature; move: Move; maxHp: number } {
  const move = makeMove({ id: "special", power: options.power ?? 40, staminaCost: 2, effect });
  const mine = species("mine", options.playerSpeed ?? 200, move.id);
  const theirs = species("theirs", 100, PLAIN.id);
  const catalog = makeCatalog({ species: [mine, theirs], moves: [move, PLAIN] });
  const fresh = createCreature({ uid: "a", species: mine, level: 20, originalTrainerId: "me" });
  const player = { ...fresh, hp: options.playerHp ?? fresh.hp };
  const freshWild = createCreature({
    uid: "wild",
    species: theirs,
    level: 20,
    originalTrainerId: "nobody",
  });
  const wild = { ...freshWild, hp: options.wildHp ?? freshWild.hp };
  const state = startWildBattle({ trainerId: "me", party: [player], inventory: {}, wild });
  const result = resolveTurn(
    state,
    { kind: "fight", moveId: move.id },
    { catalog, rng: constantRng(0.5) },
  );
  if (!result.ok) throw new Error(result.error);
  return { turn: result.value, player, wild, move, maxHp: statsOf(fresh, mine).hp };
}

const find = <K extends BattleEvent["kind"]>(events: readonly BattleEvent[], kind: K) =>
  events.find((event): event is Extract<BattleEvent, { kind: K }> => event.kind === kind);
const dealtTo = (events: readonly BattleEvent[], side: "player" | "wild"): number => {
  const hit = events.find((event) => event.kind === "damaged" && event.side === side);
  return hit?.kind === "damaged" ? hit.amount : 0;
};

describe("recoil", () => {
  it("hurts the attacker by a share of the damage it dealt", () => {
    const { turn } = exchange({ kind: "recoil", share: 0.25 });
    const recoil = find(turn.events, "recoiled");
    expect(recoil?.side).toBe("player");
    expect(recoil?.amount).toBe(Math.round(dealtTo(turn.events, "wild") * 0.25));
  });

  it("never brings the attacker down", () => {
    const { turn } = exchange({ kind: "recoil", share: 1 }, { playerHp: 2, wildHp: 1 });
    expect(find(turn.events, "recoiled")?.hp).toBe(1);
    expect(turn.state.outcome).toBe("won");
  });
});

describe("drain", () => {
  it("gives the attacker back a share of the damage, up to full health", () => {
    const hurt = exchange({ kind: "drain", share: 0.5 }, { playerHp: 10 });
    expect(find(hurt.turn.events, "drained")?.amount).toBe(
      Math.round(dealtTo(hurt.turn.events, "wild") * 0.5),
    );
    const whole = exchange({ kind: "drain", share: 0.5 });
    expect(find(whole.turn.events, "drained")).toBeUndefined();
  });
});

describe("quick", () => {
  const order = (events: readonly BattleEvent[]) =>
    events.flatMap((event) => (event.kind === "moveUsed" ? [event.side] : []));

  it("strikes before a faster creature's ordinary move", () => {
    expect(order(exchange({ kind: "quick" }, { playerSpeed: 20 }).turn.events)).toEqual([
      "player",
      "wild",
    ]);
    expect(order(exchange({ kind: "wind", stamina: 1 }, { playerSpeed: 20 }).turn.events)).toEqual([
      "wild",
      "player",
    ]);
  });
});

describe("wind", () => {
  it("takes stamina from a target left standing", () => {
    const { turn, wild } = exchange({ kind: "wind", stamina: 6 });
    const winded = find(turn.events, "winded");
    expect(winded).toMatchObject({ side: "wild", amount: 6, stamina: wild.stamina - 6 });
  });

  it("does nothing to a target it fells", () => {
    const { turn } = exchange({ kind: "wind", stamina: 6 }, { wildHp: 1 });
    expect(find(turn.events, "winded")).toBeUndefined();
  });
});

describe("last stand", () => {
  it("hits harder from a creature close to collapsing", () => {
    const effect: MoveEffect = { kind: "lastStand", maxBonus: 1 };
    const whole = dealtTo(exchange(effect).turn.events, "wild");
    const failing = dealtTo(exchange(effect, { playerHp: 1 }).turn.events, "wild");
    expect(failing).toBeGreaterThan(whole * 1.8);
  });
});
