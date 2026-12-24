import { describe, expect, it } from "vitest";
import { getSpecies } from "@/content/catalog";
import { createCreature, type Creature } from "@/domain/creature/creature";
import type { SaveData } from "@/domain/save/saveData";
import { professionXpForLevel } from "@/domain/profession/profession";
import { decodeSave, encodeSave } from "./saveCodec";
import { CURRENT_SAVE_VERSION } from "./saveSchema";

const starter = createCreature({
  uid: "uid-1",
  species: getSpecies("baryonyx"),
  level: 5,
  originalTrainerId: "trainer-1",
});

const save: SaveData = {
  savedAt: 1_764_000_000_000,
  playtimeMs: 3_600_000,
  player: { name: "Ada", trainerId: "trainer-1", mapId: "town", x: 4, y: 7, facing: "down" },
  continents: ["laurasia", "pangaea"],
  party: [starter],
  storage: [],
  dex: { seen: ["baryonyx", "compsognathus"], caught: ["baryonyx"], fossils: {} },
  inventory: { "amber-lure": 5 },
  money: 3000,
  badges: [],
  flags: { "intro-done": true },
  quests: {
    "before-dawn": { state: "completed" },
    "small-teeth": { state: "active", progress: [2] },
  },
  professions: { herbalism: 140, mining: 25, digging: 25 },
  professionCaps: { herbalism: 10, mining: 10, digging: 10 },
  gathered: { "verdant-hollow/fern-1": 3_000_000 },
  linkedRest: null,
  daily: { day: 0, taken: {} },
};

const roundTrip = (data: unknown) => decodeSave(JSON.parse(JSON.stringify(data)));
const withCreature = (patch: Partial<Creature>) => ({
  ...encodeSave(save),
  party: [{ ...starter, ...patch }],
});

const expectInvalid = (raw: unknown, path: string) => {
  const result = decodeSave(raw);
  expect(result.ok).toBe(false);
  if (result.ok) return;
  expect(result.error.kind).toBe("invalid");
  if (result.error.kind !== "invalid") return;
  expect(result.error.issues.some((issue) => issue.startsWith(path))).toBe(true);
};

const CAVE = { mapId: "fernhollow-cave", x: 3, y: 5, facing: "up" } as const;

describe("save codec", () => {
  it("stamps the current version when encoding", () => {
    expect(encodeSave(save).version).toBe(CURRENT_SAVE_VERSION);
  });

  it("moves version-1 saves home, since the old maps are gone", () => {
    const legacy = {
      ...encodeSave(save),
      version: 1,
      player: { ...save.player, mapId: "route-1", x: 12, y: 3, facing: "up" },
    };
    const result = roundTrip(legacy);
    expect(result.ok && result.value.player).toEqual({ ...save.player, ...CAVE });
  });

  it("starts version-2 saves with no quests", () => {
    const { quests: _quests, ...withoutQuests } = encodeSave(save);
    const result = roundTrip({ ...withoutQuests, version: 2 });
    expect(result.ok && result.value.quests).toEqual({});
  });

  it("starts version-3 saves with no profession skill and nothing gathered", () => {
    const { professions: _professions, gathered: _gathered, ...older } = encodeSave(save);
    const result = roundTrip({ ...older, version: 3 });
    expect(result.ok && result.value.professions).toEqual({ herbalism: 0, mining: 0, digging: 0 });
    expect(result.ok && result.value.gathered).toEqual({});
  });

  it("moves version-4 saves home and caps their professions at the rank they reached", () => {
    const { professionCaps: _caps, ...older } = encodeSave(save);
    const result = roundTrip({
      ...older,
      version: 4,
      player: { ...save.player, x: 60, y: 40 },
      professions: { herbalism: professionXpForLevel(14), mining: 25 },
      gathered: { "verdant-hollow/fern-1": 1000 },
    });
    expect(result.ok && result.value.player).toEqual({ ...save.player, ...CAVE });
    expect(result.ok && result.value.professionCaps).toEqual({
      herbalism: 20,
      mining: 10,
      digging: 10,
    });
    expect(result.ok && result.value.gathered).toEqual({});
  });

  it("starts version-5 saves with no digging skill and nothing found in stone", () => {
    const { professions, professionCaps, dex, ...rest } = encodeSave(save);
    const result = roundTrip({
      ...rest,
      version: 5,
      dex: { seen: dex.seen, caught: dex.caught },
      professions: { herbalism: professions.herbalism, mining: professions.mining },
      professionCaps: { herbalism: 20, mining: professionCaps.mining },
    });
    expect(result.ok && result.value.dex).toEqual({ ...dex, fossils: {} });
    expect(result.ok && result.value.professions).toEqual({ ...professions, digging: 0 });
    expect(result.ok && result.value.professionCaps).toEqual({
      herbalism: 20,
      mining: professionCaps.mining,
      digging: 10,
    });
  });

  it("remembers only Laurasia as visited in version-6 saves", () => {
    const { continents: _, ...rest } = encodeSave(save);
    const result = roundTrip({ ...rest, version: 6 });
    expect(result.ok && result.value.continents).toEqual(["laurasia"]);
  });

  it("gives version-8 saves an empty day of tasks", () => {
    const { daily: _, ...rest } = encodeSave(save);
    const result = roundTrip({ ...rest, version: 8 });
    expect(result.ok && result.value.daily).toEqual({ day: 0, taken: {} });
  });

  it("keeps the day's tasks and rejects ones that cannot be", () => {
    const task = {
      kind: "defeat",
      speciesId: save.party[0]?.speciesId,
      mapId: "x",
      count: 3,
      level: 5,
    };
    const daily = { day: 20000, taken: { "x/0": { task, progress: 2, claimed: false } } };
    const result = roundTrip({ ...encodeSave(save), daily });
    expect(result.ok && result.value.daily).toEqual(daily);
    const broken = (entry: object) => ({
      ...encodeSave(save),
      daily: { day: 20000, taken: { "x/0": { task, progress: 2, claimed: false, ...entry } } },
    });
    expectInvalid(broken({ progress: 4 }), "daily");
    expectInvalid(broken({ task: { ...task, speciesId: "not-a-species" } }), "daily");
    expectInvalid(broken({ task: { ...task, count: 99 } }), "daily");
  });

  it("links version-7 saves to no shelter, so they wake at home", () => {
    const { linkedRest: _, ...rest } = encodeSave(save);
    const result = roundTrip({ ...rest, version: 7 });
    expect(result.ok && result.value.linkedRest).toBeNull();
  });

  it("keeps the shelter the player linked to, and rejects a malformed one", () => {
    const shelter = { mapId: "cinder-gate", x: 40, y: 22, facing: "down" } as const;
    const result = roundTrip({ ...encodeSave(save), linkedRest: shelter });
    expect(result.ok && result.value.linkedRest).toEqual(shelter);
    expectInvalid({ ...encodeSave(save), linkedRest: { ...shelter, x: -1 } }, "linkedRest");
    expectInvalid(
      { ...encodeSave(save), linkedRest: { ...shelter, facing: "up-ish" } },
      "linkedRest",
    );
  });

  it("rejects unknown, repeated or missing continents", () => {
    expectInvalid({ ...encodeSave(save), continents: ["atlantis"] }, "continents");
    expectInvalid({ ...encodeSave(save), continents: ["laurasia", "laurasia"] }, "continents");
    expectInvalid({ ...encodeSave(save), continents: [] }, "continents");
  });

  it("rejects impossible profession and gathering state", () => {
    expectInvalid(
      {
        ...encodeSave(save),
        professions: { herbalism: professionXpForLevel(10) + 1, mining: 0, digging: 0 },
      },
      "professions.herbalism",
    );
    expectInvalid(
      { ...encodeSave(save), professionCaps: { herbalism: 9, mining: 10, digging: 10 } },
      "professionCaps.herbalism",
    );
    expectInvalid(
      { ...encodeSave(save), professionCaps: { herbalism: 10 } },
      "professionCaps.mining",
    );
    expectInvalid(
      { ...encodeSave(save), professions: { herbalism: -1, mining: 0, digging: 0 } },
      "professions.herbalism",
    );
    expectInvalid({ ...encodeSave(save), professions: { herbalism: 0 } }, "professions.mining");
    expectInvalid(
      { ...encodeSave(save), professions: { herbalism: 99_999_999, mining: 0, digging: 0 } },
      "professions.herbalism",
    );
    expectInvalid(
      { ...encodeSave(save), gathered: { "verdant-hollow/fern-1": 9_000_000 } },
      "gathered",
    );
  });

  it("rejects unknown quests and progress the quest does not have room for", () => {
    expectInvalid(
      { ...encodeSave(save), quests: { "slay-dragon": { state: "completed" } } },
      "quests",
    );
    const overdone = { "small-teeth": { state: "active", progress: [9] } };
    expectInvalid({ ...encodeSave(save), quests: overdone }, "quests.small-teeth");
    const misshapen = { "small-teeth": { state: "active", progress: [1, 1] } };
    expectInvalid({ ...encodeSave(save), quests: misshapen }, "quests.small-teeth");
  });

  it("round-trips through JSON", () => {
    expect(roundTrip(encodeSave(save))).toEqual({ ok: true, value: save });
  });

  it("rejects unknown species, moves and items", () => {
    expectInvalid(withCreature({ speciesId: "velocimon" }), "party.0.speciesId");
    expectInvalid(withCreature({ moves: ["laser-eyes"] }), "party.0.moves.0");
    expectInvalid({ ...encodeSave(save), inventory: { "master-key": 1 } }, "inventory");
  });

  it("rejects impossible creature state", () => {
    expectInvalid(withCreature({ hp: 999 }), "party.0.hp");
    expectInvalid(withCreature({ stamina: 999 }), "party.0.stamina");
    expectInvalid(withCreature({ xp: 0 }), "party.0.xp");
    expectInvalid(withCreature({ moves: ["snap-jaw", "snap-jaw"] }), "party.0.moves");
    expectInvalid(withCreature({ level: 101 }), "party.0.level");
  });

  it("rejects inconsistent save state", () => {
    expectInvalid({ ...encodeSave(save), storage: [starter] }, "party");
    expectInvalid(
      {
        ...encodeSave(save),
        party: Array.from({ length: 7 }, (_, i) => ({ ...starter, uid: `uid-${i}` })),
      },
      "party",
    );
    expectInvalid(
      { ...encodeSave(save), dex: { seen: [], caught: ["baryonyx"], fossils: {} } },
      "dex.caught",
    );
    expectInvalid({ ...encodeSave(save), money: -1 }, "money");
  });

  it("rejects saves from a newer build", () => {
    expect(decodeSave({ ...encodeSave(save), version: CURRENT_SAVE_VERSION + 1 })).toEqual({
      ok: false,
      error: { kind: "unsupportedVersion", version: CURRENT_SAVE_VERSION + 1 },
    });
  });

  it("rejects payloads without a version", () => {
    expect(decodeSave(save)).toEqual({ ok: false, error: { kind: "malformed" } });
  });
});
