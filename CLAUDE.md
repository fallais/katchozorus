@AGENTS.md

# Katchozorus

Browser Game Boy–style creature-collecting RPG with prehistoric animals. Next.js 16 (App Router) + Phaser 4 + TypeScript, Postgres via Drizzle, Better Auth (magic link), pnpm.

## Non-negotiables

- **Production-grade code only.** No shortcuts, no TODO stubs left behind, no `any`, no non-null assertions to silence the compiler, no swallowed errors. Every boundary input (HTTP, localStorage, DB) is validated.
- **Clean Architecture.** Dependencies point inward only:
  - `src/domain/` — entities, value objects, game rules (stats, type chart, damage, catch, XP, battle). Pure TypeScript: no Phaser, React, Next, Zod, DB, browser or Node APIs. Randomness and time are injected.
  - `src/application/` — use cases and ports (interfaces such as `SaveRepository`, `Rng`, `Clock`). Depends on `domain` only.
  - `src/infrastructure/` — adapters implementing ports: Drizzle/Postgres, Better Auth, localStorage, HTTP clients, Zod schemas for serialized data.
  - `src/presentation/` — Phaser scenes/UI (`game/`) and React components (`web/`). Calls use cases; holds no game rules.
  - `src/content/` — static game data (species, moves, items, encounters), typed against `domain`.
  - `src/app/` — Next.js routes; thin, delegate to use cases via the server composition root.
  - Wiring happens only in composition roots (`src/composition/`).
- Game content and rules must be 100% original: no Pokémon or other franchise names, terms, assets, formulas or text; no Jurassic Park designs or names. Real species names are fine.

## Engineering rules

- Strict TypeScript. Small, single-purpose modules. Prefer pure functions and immutable data in `domain`.
- React never drives the game loop or per-frame state. Phaser is mounted once, client-only.
- No allocations in hot update loops; preload assets in the Boot scene. Target 60 fps.
- Rendering is pixel art: layouts target a 640×360 (16:9) stage, 32 px tiles. The view grows around the stage (up to 1280×720) to fill the window; zoom is a whole number of device pixels from ×2 up, and scales to fit below that so text stays readable. 3/4 top-down view with depth cues (overhead layers, shadows).
- Every domain rule and use case has Vitest tests. Save payloads are versioned and migrated.
- Commit in small logical steps with clear messages.

## Writing style

- Comments: only when the _why_ is not obvious from the code. Never restate what code does, no banner or decorative comments.
- No extra Markdown files (no ARCHITECTURE.md, NOTES.md, CHANGELOG.md, etc.). Only `README.md`, `CONTRIBUTING.md`, this file, the GitHub templates in `.github/`, and `docs/`: the user's backlog of game ideas, one file per topic (`docs/README.md` lists them) and one per region's quest chain in `docs/stories/`.
- README stays short: what it is, screenshots, prerequisites, setup, scripts. Nothing else.

## Commands

- `pnpm dev` / `pnpm build` / `pnpm lint` / `pnpm typecheck` / `pnpm test`
