import { describe, expect, it } from "vitest";
import { retrying, type RetryPolicy } from "./migrateDatabase";

function policy(attempts: number) {
  const waits: number[] = [];
  const retried: number[] = [];
  const settings: RetryPolicy = {
    attempts,
    delayMs: 50,
    sleep: async (ms) => {
      waits.push(ms);
    },
    onRetry: (attempt) => {
      retried.push(attempt);
    },
  };
  return { settings, waits, retried };
}

const failingTimes = (failures: number) => {
  let calls = 0;
  return async () => {
    calls += 1;
    if (calls <= failures) throw new Error(`down ${calls}`);
    return calls;
  };
};

describe("retrying", () => {
  it("returns the first success, waiting between failed attempts", async () => {
    const { settings, waits, retried } = policy(5);
    expect(await retrying(failingTimes(2), settings)).toBe(3);
    expect(waits).toEqual([50, 50]);
    expect(retried).toEqual([1, 2]);
  });

  it("gives up with the last error once the attempts run out", async () => {
    const { settings, retried } = policy(3);
    await expect(retrying(failingTimes(10), settings)).rejects.toThrow("down 3");
    expect(retried).toEqual([1, 2]);
  });
});
