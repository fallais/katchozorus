import { describe, expect, it } from "vitest";
import { startWildBattle, type BattleState } from "../battle/battle";
import { battlePrize } from "../battle/prize";
import { createCreature, statsOf, type Creature } from "../creature/creature";
import { makeCatalog, makeMove, makeSpecies } from "../testing/fixtures";
import type { PlayerLocation } from "../world/location";
import {
  concludeBattle,
  isLinkedTo,
  linkTo,
  markCaught,
  markSeen,
  receiveCreature,
  restParty,
  swapPartyMembers,
} from "./progress";
import { MAX_MONEY, MAX_PARTY_SIZE, type SaveData } from "./saveData";

const species = makeSpecies({ id: "dino" });
const other = makeSpecies({ id: "other" });
const catalog = makeCatalog({
  species: [species, other],
  moves: ["a", "b", "c", "d", "e"].map((id) => makeMove({ id })),
});
const make = (uid: string, speciesId = "dino"): Creature =>
  createCreature({ uid, species: catalog.species(speciesId), level: 5, originalTrainerId: "me" });
const HOME: PlayerLocation = { mapId: "home", x: 1, y: 2, facing: "down" };

const save = (party: readonly Creature[]): SaveData => ({
  savedAt: 0,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "me", mapId: "route", x: 9, y: 9, facing: "up" },
  continents: ["land"],
  party,
  storage: [],
  dex: { seen: ["dino"], caught: ["dino"], fossils: {} },
  inventory: { lure: 2 },
  money: 0,
  badges: [],
  flags: {},
  quests: {},
  professions: { herbalism: 0, mining: 0, digging: 0 },
  professionCaps: { herbalism: 10, mining: 10, digging: 10 },
  gathered: {},
  linkedRest: null,
  daily: { day: 0, taken: {} },
});

const ended = (battle: BattleState, outcome: BattleState["outcome"]): BattleState => ({
  ...battle,
  phase: "ended",
  outcome,
});

describe("dex records", () => {
  it("marks species as seen once", () => {
    const data = markSeen(markSeen(save([]), "other"), "other");
    expect(data.dex.seen).toEqual(["dino", "other"]);
  });

  it("marks caught species as seen too", () => {
    const data = markCaught(save([]), "other");
    expect(data.dex).toEqual({ seen: ["dino", "other"], caught: ["dino", "other"], fossils: {} });
  });
});

describe("swapPartyMembers", () => {
  it("swaps two team slots and leaves the rest in place", () => {
    const data = save([make("a"), make("b"), make("c")]);
    expect(swapPartyMembers(data, 0, 2).party.map((c) => c.uid)).toEqual(["c", "b", "a"]);
    expect(swapPartyMembers(data, 1, 1)).toBe(data);
  });

  it("rejects empty slots", () => {
    expect(() => swapPartyMembers(save([make("a")]), 0, 1)).toThrow(RangeError);
  });
});

describe("receiveCreature", () => {
  it("fills the party first, then storage", () => {
    const full = save(Array.from({ length: MAX_PARTY_SIZE }, (_, i) => make(`p${i}`)));
    expect(receiveCreature(save([]), make("n")).destination).toBe("party");
    const stored = receiveCreature(full, make("n"));
    expect(stored.destination).toBe("storage");
    expect(stored.data.storage.map((c) => c.uid)).toEqual(["n"]);
  });
});

it("restParty restores HP and stamina", () => {
  const hurt = { ...make("a"), hp: 1, stamina: 0 };
  const [rested] = restParty(save([hurt]), catalog).party;
  expect(rested).toMatchObject({
    hp: statsOf(hurt, species).hp,
    stamina: statsOf(hurt, species).stamina,
  });
});

describe("concludeBattle", () => {
  const member = { ...make("a"), hp: 3, stamina: 1 };
  const battle = startWildBattle({
    trainerId: "me",
    party: [member],
    inventory: { lure: 1 },
    wild: make("w", "other"),
  });

  it("refuses an unfinished battle", () => {
    expect(() => concludeBattle(save([member]), battle, catalog, HOME)).toThrow();
  });

  it("keeps HP damage, refills stamina and takes the battle's inventory", () => {
    const { data, outcome, caughtTo } = concludeBattle(
      save([member]),
      ended(battle, "won"),
      catalog,
      HOME,
    );
    expect(outcome).toBe("won");
    expect(caughtTo).toBeNull();
    expect(data.party[0]).toMatchObject({ hp: 3, stamina: statsOf(member, species).stamina });
    expect(data.inventory).toEqual({ lure: 1 });
  });

  it("pays a prize for the beaten creature, and none for taming, fleeing or losing", () => {
    const won = concludeBattle(save([member]), ended(battle, "won"), catalog, HOME);
    expect(won.prize).toBe(battlePrize(5));
    expect(won.data.money).toBe(battlePrize(5));
    for (const outcome of ["caught", "fled", "lost"] as const) {
      const other = concludeBattle(save([member]), ended(battle, outcome), catalog, HOME);
      expect(other.prize, outcome).toBe(0);
      expect(other.data.money, outcome).toBe(0);
    }
  });

  it("pays no more than the purse can hold", () => {
    const nearlyFull = { ...save([member]), money: MAX_MONEY - 3 };
    const { data, prize } = concludeBattle(nearlyFull, ended(battle, "won"), catalog, HOME);
    expect(prize).toBe(3);
    expect(data.money).toBe(MAX_MONEY);
  });

  it("adds a tamed creature to the collection and the dex", () => {
    const { data, caughtTo } = concludeBattle(
      save([member]),
      ended(battle, "caught"),
      catalog,
      HOME,
    );
    expect(caughtTo).toBe("party");
    expect(data.party.map((c) => c.uid)).toEqual(["a", "w"]);
    expect(data.dex.caught).toContain("other");
  });

  it("sends the player home with a rested team after a loss", () => {
    const { data } = concludeBattle(save([member]), ended(battle, "lost"), catalog, HOME);
    expect(data.player).toMatchObject(HOME);
    expect(data.player.name).toBe("Ari");
    expect(data.party[0]?.hp).toBe(statsOf(member, species).hp);
  });

  it("wakes the player at the shelter they linked to after a loss", () => {
    const shelter: PlayerLocation = { mapId: "camp", x: 4, y: 7, facing: "down" };
    const linked = linkTo(save([member]), shelter);
    const { data } = concludeBattle(linked, ended(battle, "lost"), catalog, HOME);
    expect(data.player).toMatchObject(shelter);
    expect(data.linkedRest).toEqual(shelter);
    expect(data.party[0]?.hp).toBe(statsOf(member, species).hp);
  });
});

describe("linkTo", () => {
  const shelter: PlayerLocation = { mapId: "camp", x: 4, y: 7, facing: "down" };

  it("links to one shelter at a time", () => {
    const other: PlayerLocation = { mapId: "camp", x: 12, y: 3, facing: "left" };
    const data = linkTo(linkTo(save([]), shelter), other);
    expect(isLinkedTo(data, other)).toBe(true);
    expect(isLinkedTo(data, shelter)).toBe(false);
  });

  it("knows a shelter by where it is, whichever way the player faces", () => {
    const data = linkTo(save([]), shelter);
    expect(isLinkedTo(data, { ...shelter, facing: "up" })).toBe(true);
    expect(isLinkedTo(data, { ...shelter, mapId: "elsewhere" })).toBe(false);
  });

  it("is linked nowhere at first", () => {
    expect(isLinkedTo(save([]), shelter)).toBe(false);
  });
});
