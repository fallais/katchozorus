# Saurix

A browser-based, handheld-style creature-collecting RPG starring dinosaurs and other prehistoric animals.

## Prerequisites

- Node.js 22+
- pnpm
- Docker (for the local Postgres)

## Setup

```bash
pnpm install
cp .env.example .env.local   # then fill in BETTER_AUTH_SECRET
docker compose up -d          # Postgres, and Mailpit for sign-in emails at http://localhost:8025
pnpm db:migrate
pnpm dev                      # http://localhost:3000
```

## Controls

Arrows/WASD move · Z or Space = A · X or Esc = B (hold to run) · Enter = Start. On touch screens an on-screen pad appears.

## Scripts

| Command            | Purpose                                 |
| ------------------ | --------------------------------------- |
| `pnpm dev`         | Start the dev server                    |
| `pnpm build`       | Production build                        |
| `pnpm test`        | Run unit tests                          |
| `pnpm check`       | Typecheck, lint, format check and tests |
| `pnpm format`      | Format the codebase                     |
| `pnpm db:generate` | Create a migration from schema changes  |
| `pnpm db:migrate`  | Apply pending migrations                |
