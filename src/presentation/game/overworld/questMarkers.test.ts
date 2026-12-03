import { describe, expect, it } from "vitest";
import type { Quest } from "@/domain/quest/quest";
import { questMarker } from "./questMarkers";

const quest = (giverId: string, turnInId: string): Quest => ({
  id: `${giverId}-${turnInId}`,
  giverId,
  turnInId,
  requires: [],
  level: 1,
  objectives: [],
  reward: { xp: 1, money: 0, items: {} },
});

describe("questMarker", () => {
  const errand = quest("tavo", "ysa");

  it("puts hand-ins before offers, and offers before waiting", () => {
    expect(questMarker({ ready: [errand], offers: [errand], pending: [] }, "ysa")).toBe("ready");
    expect(questMarker({ ready: [], offers: [errand], pending: [errand] }, "ysa")).toBe("offer");
    expect(questMarker({ ready: [], offers: [], pending: [errand] }, "ysa")).toBe("pending");
  });

  it("shows nothing over a giver whose quest is handed in to someone else", () => {
    expect(questMarker({ ready: [], offers: [], pending: [errand] }, "tavo")).toBeNull();
    expect(questMarker({ ready: [], offers: [], pending: [] }, "tavo")).toBeNull();
  });
});
