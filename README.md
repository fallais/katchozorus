# Katchozorus

A browser-based, handheld-style creature-collecting RPG starring dinosaurs and other prehistoric animals.

**[Play the demo](https://fallais.github.io/katchozorus/)**: the whole game, with saves kept in your browser.

<p align="center">
  <img src=".github/screenshots/overworld.png" alt="The player outside their cave, next to Fernhollow camp" width="100%">
</p>
<p align="center">
  <img src=".github/screenshots/cave.png" alt="The torchlit cave where the journey starts" width="49%">
  <img src=".github/screenshots/battle.png" alt="A battle against a wild Pteranodon" width="49%">
</p>
<p align="center">
  <img src=".github/world/laurasia.svg" alt="Map of Laurasia, the Jurassic continent, with its regions and level ranges" width="100%">
</p>

## Prerequisites

- Node.js 22+
- pnpm
- Docker (for the local Postgres)
- ffmpeg (only to re-encode the music)

## Setup

```bash
pnpm install
cp .env.example .env.local   # then fill in BETTER_AUTH_SECRET
docker compose up -d          # Postgres, and Mailpit for sign-in emails at http://localhost:8025
pnpm db:migrate
pnpm dev                      # http://localhost:3000
```

## Controls

Arrows/WASD move · Z or Space = A · X or Esc = B (hold to run) · Enter = Start, which also confirms in menus and dialogue. On touch screens an on-screen pad appears.

## Scripts

| Command               | Purpose                                   |
| --------------------- | ----------------------------------------- |
| `pnpm dev`            | Start the dev server                      |
| `pnpm build`          | Production build                          |
| `pnpm build:demo`     | Static demo without accounts, in `out/`   |
| `pnpm test`           | Run unit tests                            |
| `pnpm check`          | Typecheck, lint, format check and tests   |
| `pnpm format`         | Format the codebase                       |
| `pnpm audio`          | Download and re-encode the music          |
| `pnpm eval`           | Print a balance and game length report    |
| `pnpm db:generate`    | Create a migration from schema changes    |
| `pnpm db:migrate`     | Apply pending migrations                  |
| `pnpm build:migrator` | Bundle the migration runner for the image |
