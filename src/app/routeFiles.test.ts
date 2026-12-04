import { readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { describe, expect, it } from "vitest";

const APP_DIR = join(process.cwd(), "src/app");
const ROUTED =
  /^(page|layout|template|loading|error|not-found|global-error|default|route)\.[cm]?[jt]sx?$/;

const routedFiles = readdirSync(APP_DIR, { recursive: true, encoding: "utf8" })
  .map((path) => basename(path))
  .filter((name) => ROUTED.test(name));

/** The static demo builds with `pageExtensions: ["tsx"]` to leave the server routes out. */
describe("app route files", () => {
  it("are route handlers in .ts and everything else in .tsx", () => {
    for (const name of routedFiles) {
      expect(name, name).toMatch(name.startsWith("route.") ? /\.ts$/ : /\.tsx$/);
    }
  });

  it("include the page the demo serves", () => {
    expect(routedFiles).toContain("page.tsx");
  });
});
