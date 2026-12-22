<h1 align="center">Katchozorus</h1>

<p align="center">
  <strong>A pixel-art creature-collecting RPG in your browser, where every creature is a real prehistoric animal.</strong>
</p>

<p align="center">
  <a href="https://katchozorus.com"><img src="https://img.shields.io/badge/play-katchozorus.com-9bd36a?style=flat-square" alt="Play at katchozorus.com"></a>
  <a href="https://github.com/fallais/katchozorus/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/fallais/katchozorus/ci.yml?branch=main&style=flat-square&label=CI" alt="CI status"></a>
  <img src="https://img.shields.io/badge/languages-English%20%7C%20Fran%C3%A7ais-4a90d9?style=flat-square" alt="English and French">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-PolyForm%20Noncommercial-lightgrey?style=flat-square" alt="PolyForm Noncommercial license"></a>
</p>

<p align="center">
  <a href="https://katchozorus.com"><strong>Play free at katchozorus.com</strong></a>: nothing to install, no account needed.
</p>

<p align="center">
  <img src=".github/screenshots/overworld.png" alt="The player outside their cave, next to Fernhollow camp" width="100%">
</p>
<p align="center">
  <img src=".github/screenshots/cave.png" alt="The torchlit cave where the journey starts" width="49%">
  <img src=".github/screenshots/battle.png" alt="A battle against a wild Pteranodon" width="49%">
</p>

Tame and train more than 150 real species, from Cambrian sea creatures to the last dinosaurs and the mammoths that came after. Cross the Jurassic forests of Laurasia, the Permian and Triassic deserts of Pangaea, the Cretaceous plains of Laramidia and the Ice Age steppe of Beringia, climb down to the first seas and coal forests of Laurussia, follow an Allosaurus from village to village, and learn something true from the fossils with every animal you meet.

- **Real animals**: each one with its true period, size and a fact from the fossil record.
- **Five lost worlds**: 31 regions, each with its own wildlife, villages and story.
- **Trades**: gather herbs, mine flint and amber, dig up fossils, and find the masters who teach you more.
- **Plays anywhere**: keyboard or touch controls, on a phone, a tablet or a computer, in English or French.
- **Your save stays yours**: kept in your browser, or backed up online with a sign-in link sent by email.

<p align="center">
  <img src=".github/world/laurasia.svg" alt="Map of Laurasia, the Jurassic continent, with its regions and level ranges" width="100%">
</p>

## Controls

Arrows or WASD to move · Z or Space to confirm · X or Esc to go back (hold to run) · Enter for the menu. On touch screens an on-screen pad appears.

## Run it yourself

You need Node.js 22+, pnpm and Docker.

```bash
pnpm install
cp .env.example .env.local   # then fill in BETTER_AUTH_SECRET
docker compose up -d          # a database, and a mailbox for sign-in emails at http://localhost:8025
pnpm db:migrate
pnpm dev                      # http://localhost:3000
```

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `pnpm dev`        | Start the game locally                     |
| `pnpm check`      | Typecheck, lint, format check and tests    |
| `pnpm build`      | Production build                           |
| `pnpm build:demo` | Static version without accounts, in `out/` |
| `pnpm eval`       | Balance and game length report             |
| `pnpm audio`      | Re-encode the music (needs ffmpeg)         |
