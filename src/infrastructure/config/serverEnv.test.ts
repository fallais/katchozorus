import { describe, expect, it } from "vitest";
import { readServerEnv } from "./serverEnv";

const valid = {
  DATABASE_URL: "postgres://katchozorus:katchozorus@127.0.0.1:5433/katchozorus",
  BETTER_AUTH_SECRET: "x".repeat(32),
  BETTER_AUTH_URL: "http://localhost:3000",
  SMTP_URL: "smtp://127.0.0.1:1025",
  MAIL_FROM: "Katchozorus <no-reply@katchozorus.test>",
};

describe("server env", () => {
  it("accepts a complete configuration", () => {
    expect(readServerEnv(valid)).toEqual(valid);
  });

  it("lists every problem at once", () => {
    const read = () =>
      readServerEnv({ ...valid, DATABASE_URL: "mysql://db", BETTER_AUTH_SECRET: "short" });
    expect(read).toThrow(/DATABASE_URL/);
    expect(read).toThrow(/BETTER_AUTH_SECRET: must be at least 32 characters/);
  });

  it("rejects missing variables", () => {
    const { SMTP_URL: _omitted, ...rest } = valid;
    expect(() => readServerEnv(rest)).toThrow(/SMTP_URL/);
  });
});
