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
docker compose up -d
pnpm dev                      # http://localhost:3000
```

## Scripts

| Command       | Purpose                                 |
| ------------- | --------------------------------------- |
| `pnpm dev`    | Start the dev server                    |
| `pnpm build`  | Production build                        |
| `pnpm test`   | Run unit tests                          |
| `pnpm check`  | Typecheck, lint, format check and tests |
| `pnpm format` | Format the codebase                     |
