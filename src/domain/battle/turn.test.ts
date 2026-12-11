import { describe, expect, it } from "vitest";
import { createCreature, statsOf, type Creature } from "../creature/creature";
import type { Species } from "../creature/species";
import type { Stats } from "../creature/stats";
import type { Item } from "../item/item";
import {
  constantRng,
  EXHAUSTED_MOVE,
  makeCatalog,
  makeMove,
  makeSpecies,
  sequenceRng,
} from "../testing/fixtures";
import type { Rng } from "../shared/random";
import {
  setBattleToughness,
  startSetBattle,
  startWildBattle,
  teachMove,
  type BattleAction,
  type BattleEvent,
  type BattleState,
  type TurnResult,
} from "./battle";
import { levelGapFactor } from "../creature/experience";
import { resolveTurn } from "./turn";

const stats = (speed: number, hp = 60): Stats => ({
  hp,
  attack: 60,
  defense: 60,
  speed,
  stamina: 60,
});

const speciesWith = (id: string, speed: number, overrides: Partial<Species> = {}): Species =>
  makeSpecies({
    id,
    types: ["predator"],
    stages: [
      { stage: "hatchling", minLevel: 1, baseStats: stats(speed) },
      { stage: "juvenile", minLevel: 30, baseStats: stats(speed) },
      { stage: "adult", minLevel: 60, baseStats: stats(speed) },
    ],
    learnset: [
      { level: 1, moveId: "nibble" },
      { level: 1, moveId: "bite" },
    ],
    ...overrides,
  });

const FAST = speciesWith("fast", 200);
const SLOW = speciesWith("slow", 20);
const nibble = makeMove({ id: "nibble", power: 20, staminaCost: 3 });
const bite = makeMove({ id: "bite", power: 60, staminaCost: 5 });
const lure: Item = {
  id: "lure",
  price: 0,
  effect: { kind: "lure", bonus: 1 },
};
const salve: Item = {
  id: "salve",
  price: 0,
  effect: { kind: "restoreHp", amount: 10 },
};
const nut: Item = {
  id: "nut",
  price: 0,
  effect: { kind: "restoreStamina", amount: 4 },
};
const tonic: Item = {
  id: "tonic",
  price: 0,
  effect: { kind: "revive", hpShare: 0.5 },
};
const frond: Item = {
  id: "frond",
  price: 0,
  effect: { kind: "material" },
};
const catalog = makeCatalog({
  species: [FAST, SLOW],
  moves: [nibble, bite],
  items: [lure, salve, nut, tonic, frond],
});

const creature = (species: Species, uid: string, level = 5): Creature =>
  createCreature({ uid, species, level, originalTrainerId: uid === "wild" ? "nobody" : "me" });

const maxOf = (c: Creature) => statsOf(c, catalog.species(c.speciesId));

function battle(
  party: readonly Creature[],
  wild: Creature,
  inventory: Readonly<Record<string, number>> = {},
): BattleState {
  return startWildBattle({ trainerId: "me", party, inventory, wild });
}

function play(state: BattleState, action: BattleAction, rng: Rng = constantRng(0.5)): TurnResult {
  const result = resolveTurn(state, action, { catalog, rng });
  if (!result.ok) throw new Error(`Unexpected rejection: ${result.error}`);
  return result.value;
}

const kinds = (events: readonly BattleEvent[]) => events.map((event) => event.kind);
const sidesUsingMoves = (events: readonly BattleEvent[]) =>
  events.flatMap((event) => (event.kind === "moveUsed" ? [event.side] : []));

describe("startWildBattle", () => {
  it("sends out the first creature able to fight", () => {
    const party = [{ ...creature(SLOW, "a"), hp: 0 }, creature(SLOW, "b")];
    const state = battle(party, creature(SLOW, "wild"));
    expect(state.activeIndex).toBe(1);
    expect(state.participants).toEqual(["b"]);
    expect(state.phase).toBe("choose");
  });

  it("refuses to start when every creature has collapsed", () => {
    expect(() => battle([{ ...creature(SLOW, "a"), hp: 0 }], creature(SLOW, "wild"))).toThrow();
  });

  it("is a wild encounter, not a set battle", () => {
    const state = battle([creature(SLOW, "a"), creature(SLOW, "b")], creature(SLOW, "wild"));
    expect(state.setBattleId).toBeNull();
    expect(state.wildToughness).toBe(1);
  });
});

describe("resolveTurn: fighting", () => {
  it("lets the faster creature strike first", () => {
    const fastWild = play(battle([creature(SLOW, "a")], creature(FAST, "wild")), {
      kind: "fight",
      moveId: "nibble",
    });
    expect(sidesUsingMoves(fastWild.events)).toEqual(["wild", "player"]);

    const fastPlayer = play(battle([creature(FAST, "a")], creature(SLOW, "wild")), {
      kind: "fight",
      moveId: "nibble",
    });
    expect(sidesUsingMoves(fastPlayer.events)).toEqual(["player", "wild"]);
  });

  it("breaks speed ties with a coin flip", () => {
    const state = battle([creature(SLOW, "a")], creature(SLOW, "wild"));
    // Rolls: wild move pick, tie flip, then crit and spread for each attack.
    const playerWins = play(
      state,
      { kind: "fight", moveId: "nibble" },
      sequenceRng(0, 0.1, 0.9, 0.5, 0.9, 0.5),
    );
    expect(sidesUsingMoves(playerWins.events)).toEqual(["player", "wild"]);
    const wildWins = play(
      state,
      { kind: "fight", moveId: "nibble" },
      sequenceRng(0, 0.9, 0.9, 0.5, 0.9, 0.5),
    );
    expect(sidesUsingMoves(wildWins.events)).toEqual(["wild", "player"]);
  });

  it("spends stamina on moves and recovers some at the end of the turn", () => {
    const start = battle([creature(FAST, "a")], creature(SLOW, "wild"));
    const before = start.party[0]?.stamina ?? 0;
    const { state, events } = play(start, { kind: "fight", moveId: "bite" });

    const used = events.find((e) => e.kind === "moveUsed" && e.side === "player");
    expect(used).toMatchObject({ stamina: before - bite.staminaCost, exhausted: false });
    const recovered = events.find((e) => e.kind === "staminaRecovered" && e.side === "player");
    expect(recovered).toBeDefined();
    expect(state.party[0]?.stamina).toBeGreaterThan(before - bite.staminaCost);
    expect(state.party[0]?.stamina).toBeLessThanOrEqual(
      maxOf(start.party[0] ?? creature(FAST, "x")).stamina,
    );
  });

  it("rejects moves the creature cannot afford or does not know", () => {
    const tired = { ...creature(FAST, "a"), stamina: 4 };
    const state = battle([tired], creature(SLOW, "wild"));
    const reject = (moveId: string) =>
      resolveTurn(state, { kind: "fight", moveId }, { catalog, rng: constantRng(0.5) });
    expect(reject("bite")).toEqual({ ok: false, error: "notEnoughStamina" });
    expect(reject("unknown")).toEqual({ ok: false, error: "unknownMove" });
    expect(reject(EXHAUSTED_MOVE.id)).toEqual({ ok: false, error: "notEnoughStamina" });
  });

  it("falls back to the exhausted move only when nothing is affordable", () => {
    const drained = { ...creature(FAST, "a"), stamina: 0 };
    const { events } = play(battle([drained], creature(SLOW, "wild")), {
      kind: "fight",
      moveId: EXHAUSTED_MOVE.id,
    });
    expect(events[0]).toMatchObject({
      kind: "moveUsed",
      side: "player",
      exhausted: true,
      stamina: 0,
    });
  });

  it("wins when the wild creature collapses and shares experience among standing participants", () => {
    const wild = { ...creature(SLOW, "wild"), hp: 1 };
    const first = creature(FAST, "a");
    const second = creature(FAST, "b");
    const benched = creature(FAST, "c");
    const switched = play(battle([first, second, benched], { ...wild, hp: 999 }), {
      kind: "switch",
      partyIndex: 1,
    }).state;
    const { state, events } = play({ ...switched, wild }, { kind: "fight", moveId: "nibble" });

    expect(state.phase).toBe("ended");
    expect(state.outcome).toBe("won");
    expect(kinds(events)).toEqual([
      "moveUsed",
      "damaged",
      "collapsed",
      "experience",
      "experience",
      "ended",
    ]);
    const gains = events.flatMap((e) =>
      e.kind === "experience" ? [[e.partyIndex, e.amount]] : [],
    );
    expect(gains.map(([index]) => index)).toEqual([0, 1]);
    expect(gains[0]?.[1]).toBe(gains[1]?.[1]);
    expect(state.party[2]?.xp).toBe(benched.xp);
  });

  it("teaches a creature far above the wild one less than one of its level", () => {
    const wild = { ...creature(SLOW, "wild", 10), hp: 1 };
    const gain = (level: number): number => {
      const { events } = play(battle([creature(FAST, "a", level)], wild), {
        kind: "fight",
        moveId: "nibble",
      });
      const earned = events.find((event) => event.kind === "experience");
      return earned?.kind === "experience" ? earned.amount : 0;
    };
    expect(gain(12)).toBe(Math.floor(gain(10) * levelGapFactor(10, 12)));
    expect(gain(12)).toBeLessThan(gain(10));
  });

  it("asks for a replacement when the active creature collapses and others can fight", () => {
    const fragile = { ...creature(SLOW, "a"), hp: 1 };
    const start = battle([fragile, creature(SLOW, "b")], creature(FAST, "wild"));
    const { state, events } = play(start, { kind: "fight", moveId: "nibble" });

    expect(state.phase).toBe("replace");
    expect(sidesUsingMoves(events)).toEqual(["wild"]);
    expect(resolveTurn(state, { kind: "run" }, { catalog, rng: constantRng(0) })).toEqual({
      ok: false,
      error: "mustReplace",
    });
    expect(
      resolveTurn(state, { kind: "switch", partyIndex: 0 }, { catalog, rng: constantRng(0) }),
    ).toEqual({
      ok: false,
      error: "invalidSwitch",
    });

    const replaced = play(state, { kind: "switch", partyIndex: 1 });
    expect(replaced.events).toEqual([{ kind: "switched", partyIndex: 1 }]);
    expect(replaced.state.phase).toBe("choose");
  });

  it("loses when the last creature collapses", () => {
    const fragile = { ...creature(SLOW, "a"), hp: 1 };
    const { state, events } = play(battle([fragile], creature(FAST, "wild")), {
      kind: "fight",
      moveId: "nibble",
    });
    expect(state.outcome).toBe("lost");
    expect(events.at(-1)).toEqual({ kind: "ended", outcome: "lost" });
  });
});

describe("resolveTurn: running", () => {
  it("escapes when the roll succeeds", () => {
    const { state, events } = play(
      battle([creature(FAST, "a")], creature(SLOW, "wild")),
      { kind: "run" },
      constantRng(0),
    );
    expect(state.outcome).toBe("fled");
    expect(kinds(events)).toEqual(["fleeAttempt", "ended"]);
  });

  it("gives the wild creature a free attack and better odds next time after a failure", () => {
    const { state, events } = play(
      battle([creature(SLOW, "a")], creature(FAST, "wild")),
      { kind: "run" },
      constantRng(0.99),
    );
    expect(events[0]).toEqual({ kind: "fleeAttempt", escaped: false });
    expect(sidesUsingMoves(events)).toEqual(["wild"]);
    expect(state.failedFlees).toBe(1);
  });
});

describe("resolveTurn: set battles", () => {
  const setBattle = startSetBattle(
    {
      trainerId: "me",
      party: [creature(FAST, "a")],
      inventory: { lure: 1 },
      wild: creature(SLOW, "wild"),
    },
    "beast",
  );

  it("cannot be fled", () => {
    expect(resolveTurn(setBattle, { kind: "run" }, { catalog, rng: constantRng(0) })).toEqual({
      ok: false,
      error: "cannotFlee",
    });
  });

  it("can still be won or end in taming", () => {
    expect(setBattle.setBattleId).toBe("beast");
    expect(
      play(setBattle, { kind: "item", itemId: "lure", targetIndex: null }, constantRng(0)).state
        .outcome,
    ).toBe("caught");
  });
});

describe("setBattleToughness", () => {
  it("counts every member able to fight", () => {
    const party = [creature(SLOW, "a", 20), creature(SLOW, "b", 20), creature(SLOW, "c", 20)];
    expect(setBattleToughness(party)).toBe(3);
    expect(setBattleToughness([...party, { ...creature(SLOW, "d", 20), hp: 0 }])).toBe(3);
  });

  it("counts members less the further they stand below the team's best", () => {
    const lead = creature(SLOW, "a", 30);
    expect(setBattleToughness([lead, creature(SLOW, "b", 25)])).toBeCloseTo(1.5);
    expect(setBattleToughness([lead, creature(SLOW, "b", 20)])).toBe(1);
    expect(setBattleToughness([lead, creature(SLOW, "b", 5)])).toBe(1);
  });

  it("is never below one", () => {
    expect(setBattleToughness([creature(SLOW, "a", 30)])).toBe(1);
  });
});

describe("resolveTurn: a set creature against a team", () => {
  const party = [creature(FAST, "a"), creature(FAST, "b"), creature(FAST, "c")];
  const wild = creature(SLOW, "wild");
  const hitTaken = (state: BattleState): number => {
    const { events } = play(state, { kind: "fight", moveId: "bite" });
    const hit = events.find((event) => event.kind === "damaged" && event.side === "wild");
    if (hit?.kind !== "damaged") throw new Error("Expected the wild creature to be hit");
    return hit.amount;
  };

  it("takes each hit divided by its toughness", () => {
    const start = (team: readonly Creature[]) =>
      startSetBattle({ trainerId: "me", party: team, inventory: {}, wild }, "beast");
    const alone = hitTaken(start(party.slice(0, 1)));
    expect(start(party).wildToughness).toBe(3);
    expect(hitTaken(start(party))).toBe(Math.max(1, Math.round(alone / 3)));
    expect(hitTaken(start(party))).toBeLessThan(alone);
    expect(hitTaken(battle(party, wild))).toBe(alone);
  });

  it("deals its own blows as hard as ever", () => {
    const team = startSetBattle({ trainerId: "me", party, inventory: {}, wild }, "beast");
    const { events } = play(team, { kind: "fight", moveId: "bite" });
    const wildHit = events.find((event) => event.kind === "damaged" && event.side === "player");
    const { events: alone } = play(battle(party, wild), { kind: "fight", moveId: "bite" });
    const wildHitAlone = alone.find((event) => event.kind === "damaged" && event.side === "player");
    expect(wildHit).toEqual(wildHitAlone);
  });
});

describe("resolveTurn: items", () => {
  it("tames the wild creature with a successful lure and hands it to the player", () => {
    const start = battle([creature(FAST, "a")], creature(SLOW, "wild"), { lure: 1 });
    const { state, events } = play(
      start,
      { kind: "item", itemId: "lure", targetIndex: null },
      constantRng(0),
    );
    expect(kinds(events)).toEqual(["itemUsed", "catchAttempt", "ended"]);
    expect(state.outcome).toBe("caught");
    expect(state.wild.originalTrainerId).toBe("me");
    expect(state.inventory).toEqual({});
  });

  it("lets the wild creature act after it shakes off a lure", () => {
    const start = battle([creature(FAST, "a")], creature(SLOW, "wild"), { lure: 2 });
    const { state, events } = play(
      start,
      { kind: "item", itemId: "lure", targetIndex: null },
      constantRng(0.99),
    );
    expect(events[1]).toEqual({ kind: "catchAttempt", wobbles: 0, caught: false });
    expect(sidesUsingMoves(events)).toEqual(["wild"]);
    expect(state.inventory).toEqual({ lure: 1 });
  });

  it("heals up to the maximum", () => {
    const member = creature(FAST, "a");
    const max = maxOf(member).hp;
    const start = battle([{ ...member, hp: max - 4 }], creature(SLOW, "wild"), { salve: 3 });
    const { events } = play(start, { kind: "item", itemId: "salve", targetIndex: 0 });
    expect(events[1]).toEqual({ kind: "healed", partyIndex: 0, amount: 4, hp: max });
  });

  it("restores stamina", () => {
    const member = { ...creature(FAST, "a"), stamina: 0 };
    const start = battle([member], creature(SLOW, "wild"), { nut: 1 });
    const { events } = play(start, { kind: "item", itemId: "nut", targetIndex: 0 });
    expect(events[1]).toEqual({ kind: "staminaRestored", partyIndex: 0, amount: 4, stamina: 4 });
  });

  it("revives a worn-out team member waiting on the bench", () => {
    const resting = { ...creature(FAST, "b"), hp: 0 };
    const start = battle([creature(FAST, "a"), resting], creature(SLOW, "wild"), { tonic: 1 });
    const { state, events } = play(start, { kind: "item", itemId: "tonic", targetIndex: 1 });
    const hp = Math.floor(maxOf(resting).hp / 2);
    expect(events[1]).toEqual({ kind: "revived", partyIndex: 1, hp });
    expect(state.party[1]?.hp).toBe(hp);
    expect(state.inventory).toEqual({});
  });

  it("refuses revivals of creatures still standing and materials", () => {
    const start = battle([creature(FAST, "a")], creature(SLOW, "wild"), { tonic: 1, frond: 1 });
    const attempt = (action: BattleAction) =>
      resolveTurn(start, action, { catalog, rng: constantRng(0.5) });
    expect(attempt({ kind: "item", itemId: "tonic", targetIndex: 0 })).toEqual({
      ok: false,
      error: "noEffect",
    });
    expect(attempt({ kind: "item", itemId: "frond", targetIndex: 0 })).toEqual({
      ok: false,
      error: "itemNotUsable",
    });
  });

  it("refuses items that are missing, wasted or aimed at a collapsed creature", () => {
    const resting = { ...creature(FAST, "b"), hp: 0 };
    const start = battle([creature(FAST, "a"), resting], creature(SLOW, "wild"), { salve: 1 });
    const attempt = (action: BattleAction) =>
      resolveTurn(start, action, { catalog, rng: constantRng(0.5) });
    expect(attempt({ kind: "item", itemId: "lure", targetIndex: null })).toEqual({
      ok: false,
      error: "itemNotOwned",
    });
    expect(attempt({ kind: "item", itemId: "salve", targetIndex: 0 })).toEqual({
      ok: false,
      error: "noEffect",
    });
    expect(attempt({ kind: "item", itemId: "salve", targetIndex: 1 })).toEqual({
      ok: false,
      error: "invalidTarget",
    });
  });
});

describe("resolveTurn: switching", () => {
  it("brings in the new creature, which then takes the wild creature's attack", () => {
    const start = battle([creature(SLOW, "a"), creature(SLOW, "b")], creature(FAST, "wild"));
    const { state, events } = play(start, { kind: "switch", partyIndex: 1 });
    expect(events[0]).toEqual({ kind: "switched", partyIndex: 1 });
    expect(state.activeIndex).toBe(1);
    expect(state.participants).toEqual(["a", "b"]);
    expect(state.party[1]?.hp).toBeLessThan(start.party[1]?.hp ?? 0);
    expect(state.party[0]?.hp).toBe(start.party[0]?.hp);
  });

  it("refuses to switch to the active or a collapsed creature", () => {
    const start = battle(
      [creature(SLOW, "a"), { ...creature(SLOW, "b"), hp: 0 }],
      creature(FAST, "wild"),
    );
    for (const partyIndex of [0, 1, 5]) {
      expect(
        resolveTurn(start, { kind: "switch", partyIndex }, { catalog, rng: constantRng(0.5) }),
      ).toEqual({
        ok: false,
        error: "invalidSwitch",
      });
    }
  });
});

it("rejects any action once the battle is over", () => {
  const ended = play(
    battle([creature(FAST, "a")], creature(SLOW, "wild")),
    { kind: "run" },
    constantRng(0),
  ).state;
  expect(resolveTurn(ended, { kind: "run" }, { catalog, rng: constantRng(0) })).toEqual({
    ok: false,
    error: "battleOver",
  });
});

it("teachMove replaces the chosen slot of a party member", () => {
  const state = battle([creature(FAST, "a")], creature(SLOW, "wild"));
  expect(teachMove(state, 0, 1, "tail-whip").party[0]?.moves).toEqual(["nibble", "tail-whip"]);
});
