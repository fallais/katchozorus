import { describe, expect, it } from "vitest";
import { MAX_MONEY } from "../save/saveData";
import type { EncounterTable } from "../world/encounter";
import {
  boardTasks,
  claimTask,
  DAY_MS,
  dayOf,
  HUNT_SIZE,
  NO_DAILY_TASKS,
  recordDailyEvent,
  takeTask,
  taskKey,
  taskReward,
  taskStatus,
  type DailyTask,
} from "./dailyTasks";

const slot = (speciesId: string, minLevel: number, maxLevel: number) => ({
  speciesId,
  minLevel,
  maxLevel,
  weight: 1,
});
const TABLE: EncounterTable = {
  rate: 0.1,
  slots: [slot("a", 10, 12), slot("b", 10, 14), slot("c", 12, 14)],
  habitats: { Shore: [slot("d", 14, 16), slot("a", 14, 16)] },
};
const HUNT: DailyTask = { kind: "defeat", speciesId: "a", mapId: "flats", count: 2, level: 12 };
const KEY = taskKey("flats", 0);
const beaten = (speciesId: string, mapId = "flats") =>
  ({ kind: "defeat", speciesId, mapId }) as const;

describe("dayOf", () => {
  it("counts whole days since the epoch", () => {
    expect(dayOf(0)).toBe(0);
    expect(dayOf(DAY_MS - 1)).toBe(0);
    expect(dayOf(DAY_MS * 3 + 5)).toBe(3);
  });
});

describe("boardTasks", () => {
  it("asks for hunts of different local creatures and one taming, the same all day", () => {
    const tasks = boardTasks("flats", TABLE, 100);
    expect(tasks).toEqual(boardTasks("flats", TABLE, 100));
    expect(tasks.map((task) => task.kind)).toEqual(["defeat", "defeat", "catch"]);
    expect(new Set(tasks.map((task) => task.speciesId)).size).toBe(3);
    for (const task of tasks) {
      expect(["a", "b", "c", "d"]).toContain(task.speciesId);
      expect(task.mapId).toBe("flats");
      if (task.kind === "catch") expect(task.count).toBe(1);
      else {
        expect(task.count).toBeGreaterThanOrEqual(HUNT_SIZE.min);
        expect(task.count).toBeLessThanOrEqual(HUNT_SIZE.max);
      }
    }
  });

  it("changes from day to day and from board to board", () => {
    const days = new Set(
      Array.from({ length: 12 }, (_, day) => JSON.stringify(boardTasks("flats", TABLE, day))),
    );
    expect(days.size).toBeGreaterThan(6);
    const here = boardTasks("flats", TABLE, 7).map((task) => ({ ...task, mapId: "" }));
    const there = boardTasks("fens", TABLE, 7).map((task) => ({ ...task, mapId: "" }));
    const elsewhere = boardTasks("coast", TABLE, 7).map((task) => ({ ...task, mapId: "" }));
    expect(new Set([here, there, elsewhere].map((tasks) => JSON.stringify(tasks))).size).toBe(3);
  });

  it("sets a task's level from everywhere its creature lives on the map", () => {
    const everyDay = Array.from({ length: 30 }, (_, day) => boardTasks("flats", TABLE, day)).flat();
    const levels = new Set(everyDay.filter((task) => task.speciesId === "a").map((t) => t.level));
    expect([...levels]).toEqual([13]);
  });

  it("asks for less where little lives, and nothing where nothing does", () => {
    const lonely = boardTasks("flats", { rate: 0.1, slots: [slot("a", 5, 5)] }, 1);
    expect(lonely).toMatchObject([{ kind: "defeat", speciesId: "a", level: 5 }]);
    expect(boardTasks("flats", { rate: 0.1, slots: [] }, 1)).toEqual([]);
  });
});

describe("taskReward", () => {
  it("pays a hunt by the creature and a taming like a hunt of four", () => {
    expect(taskReward(HUNT)).toBe(2 * (10 + 2 * 12));
    expect(taskReward({ ...HUNT, kind: "catch", count: 1 })).toBe(4 * (10 + 2 * 12));
  });
});

describe("a day's tasks", () => {
  const taken = takeTask(NO_DAILY_TASKS, 5, KEY, HUNT);

  it("go from open to active to ready to claimed", () => {
    expect(taskStatus(NO_DAILY_TASKS, 5, KEY)).toBe("open");
    expect(taskStatus(taken, 5, KEY)).toBe("active");
    const once = recordDailyEvent(taken, 5, beaten("a"));
    expect(taskStatus(once, 5, KEY)).toBe("active");
    const twice = recordDailyEvent(once, 5, beaten("a"));
    expect(taskStatus(twice, 5, KEY)).toBe("ready");
    const claimed = claimTask(twice, 5, KEY, 100);
    expect(claimed).toMatchObject({ money: 68, paid: 68 });
    expect(taskStatus(claimed.log, 5, KEY)).toBe("claimed");
    expect(() => claimTask(claimed.log, 5, KEY, 100)).toThrow();
  });

  it("count only the right creature, beaten the right way on the right map", () => {
    expect(recordDailyEvent(taken, 5, beaten("b"))).toBe(taken);
    expect(recordDailyEvent(taken, 5, beaten("a", "fens"))).toBe(taken);
    expect(recordDailyEvent(taken, 5, { kind: "catch", speciesId: "a", mapId: "flats" })).toBe(
      taken,
    );
    expect(recordDailyEvent(taken, 5, { kind: "visit", mapId: "flats", area: "x" })).toBe(taken);
  });

  it("stop counting once done", () => {
    let log = taken;
    for (let i = 0; i < 4; i += 1) log = recordDailyEvent(log, 5, beaten("a"));
    expect(log.taken[KEY]?.progress).toBe(2);
  });

  it("cannot be taken twice or handed in unfinished", () => {
    expect(() => takeTask(taken, 5, KEY, HUNT)).toThrow();
    expect(() => claimTask(taken, 5, KEY, 0)).toThrow();
  });

  it("are wiped off when the day ends", () => {
    const done = recordDailyEvent(recordDailyEvent(taken, 5, beaten("a")), 5, beaten("a"));
    expect(taskStatus(done, 6, KEY)).toBe("open");
    expect(() => claimTask(done, 6, KEY, 0)).toThrow();
    expect(recordDailyEvent(done, 6, beaten("a"))).toBe(done);
    expect(takeTask(done, 6, taskKey("flats", 1), HUNT).taken[KEY]).toBeUndefined();
  });

  it("pay no more than the purse can hold", () => {
    const done = recordDailyEvent(recordDailyEvent(taken, 5, beaten("a")), 5, beaten("a"));
    expect(claimTask(done, 5, KEY, MAX_MONEY - 10).paid).toBe(10);
  });
});
