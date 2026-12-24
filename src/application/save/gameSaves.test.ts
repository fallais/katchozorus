import { describe, expect, it } from "vitest";
import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import type {
  CloudSaveError,
  CloudSaveRepository,
  CloudUploadError,
} from "../ports/CloudSaveRepository";
import type { SaveLoadError, SaveRepository, SaveWriteError } from "../ports/SaveRepository";
import { createGameSaves } from "./gameSaves";

const saveAt = (savedAt: number): SaveData => ({
  savedAt,
  playtimeMs: 0,
  player: { name: "Ari", trainerId: "t-1", mapId: "town", x: 1, y: 1, facing: "down" },
  continents: ["laurasia"],
  party: [],
  storage: [],
  dex: { seen: [], caught: [], fossils: {} },
  inventory: {},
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

class FakeDevice implements SaveRepository {
  loaded: Result<SaveData | null, SaveLoadError> = ok(null);
  written: SaveData[] = [];
  writeError: SaveWriteError | null = null;

  load() {
    return Promise.resolve(this.loaded);
  }

  save(data: SaveData): Promise<Result<void, SaveWriteError>> {
    if (this.writeError) return Promise.resolve(err(this.writeError));
    this.written.push(data);
    return Promise.resolve(ok(undefined));
  }
}

class FakeCloud implements CloudSaveRepository {
  loaded: Result<SaveData | null, CloudSaveError> = ok(null);
  uploadError: CloudUploadError | null = null;
  uploaded: SaveData[] = [];

  load() {
    return Promise.resolve(this.loaded);
  }

  save(data: SaveData): Promise<Result<void, CloudUploadError>> {
    if (this.uploadError) return Promise.resolve(err(this.uploadError));
    this.uploaded.push(data);
    return Promise.resolve(ok(undefined));
  }
}

const setup = () => {
  const device = new FakeDevice();
  const cloud = new FakeCloud();
  return { device, cloud, saves: createGameSaves(device, cloud) };
};

const BLOCKED: SaveWriteError = { kind: "unavailable", detail: "blocked" };

describe("game saves", () => {
  describe("loading", () => {
    it("uses the device copy when signed out or offline", async () => {
      const { device, cloud, saves } = setup();
      device.loaded = ok(saveAt(10));
      cloud.loaded = err({ kind: "signedOut" });
      expect(await saves.load()).toEqual(ok(saveAt(10)));
      cloud.loaded = err({ kind: "unreachable", detail: "offline" });
      expect(await saves.load()).toEqual(ok(saveAt(10)));
    });

    it("keeps the device copy when it is at least as new as the account copy", async () => {
      const { device, cloud, saves } = setup();
      device.loaded = ok(saveAt(20));
      cloud.loaded = ok(saveAt(20));
      expect(await saves.load()).toEqual(ok(saveAt(20)));
      expect(device.written).toEqual([]);
    });

    it("takes the newer account copy and keeps it on the device", async () => {
      const { device, cloud, saves } = setup();
      device.loaded = ok(saveAt(10));
      cloud.loaded = ok(saveAt(30));
      expect(await saves.load()).toEqual(ok(saveAt(30)));
      expect(device.written).toEqual([saveAt(30)]);
    });

    it("recovers from a damaged or blocked device copy with the account copy", async () => {
      const { device, cloud, saves } = setup();
      device.loaded = err({ kind: "unreadable", detail: "corrupt" });
      device.writeError = BLOCKED;
      cloud.loaded = ok(saveAt(5));
      expect(await saves.load()).toEqual(ok(saveAt(5)));
    });

    it("reports a damaged device copy when the account has nothing", async () => {
      const { device, saves } = setup();
      device.loaded = err({ kind: "unreadable", detail: "corrupt" });
      expect(await saves.load()).toEqual(err({ kind: "unreadable", detail: "corrupt" }));
    });

    it("finds nothing on a fresh device with no account save", async () => {
      expect(await setup().saves.load()).toEqual(ok(null));
    });
  });

  describe("saving", () => {
    it("writes to both copies", async () => {
      const { device, cloud, saves } = setup();
      expect(await saves.save(saveAt(1))).toEqual(ok({ cloud: "synced" }));
      expect(device.written).toEqual([saveAt(1)]);
      expect(cloud.uploaded).toEqual([saveAt(1)]);
    });

    it.each([
      [{ kind: "signedOut" }, "signedOut"],
      [{ kind: "unreachable", detail: "offline" }, "unreachable"],
      [{ kind: "rejected", detail: "invalid" }, "rejected"],
      [{ kind: "newerExists", savedAt: 99 }, "newerElsewhere"],
    ] as const)("still saves on the device when the upload fails with %o", async (error, cloud) => {
      const setupResult = setup();
      setupResult.cloud.uploadError = error;
      expect(await setupResult.saves.save(saveAt(1))).toEqual(ok({ cloud }));
      expect(setupResult.device.written).toEqual([saveAt(1)]);
    });

    it("succeeds through the account alone when the device blocks storage", async () => {
      const { device, saves } = setup();
      device.writeError = BLOCKED;
      expect(await saves.save(saveAt(1))).toEqual(ok({ cloud: "synced" }));
    });

    it("fails when neither copy could be written", async () => {
      const { device, cloud, saves } = setup();
      device.writeError = BLOCKED;
      cloud.uploadError = { kind: "signedOut" };
      expect(await saves.save(saveAt(1))).toEqual(err(BLOCKED));
    });
  });

  describe("without online accounts", () => {
    it("loads the device copy", async () => {
      const device = new FakeDevice();
      device.loaded = ok(saveAt(3));
      expect(await createGameSaves(device, null).load()).toEqual(ok(saveAt(3)));
    });

    it("saves on the device only", async () => {
      const device = new FakeDevice();
      expect(await createGameSaves(device, null).save(saveAt(1))).toEqual(
        ok({ cloud: "signedOut" }),
      );
      expect(device.written).toEqual([saveAt(1)]);
    });

    it("fails when the device blocks storage", async () => {
      const device = new FakeDevice();
      device.writeError = BLOCKED;
      expect(await createGameSaves(device, null).save(saveAt(1))).toEqual(err(BLOCKED));
    });
  });
});
