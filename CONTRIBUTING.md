# Contributing

Thanks for wanting to help!

## Before you start

Look at the [open issues](https://github.com/fallais/katchozorus/issues). If you want to take one, leave a comment so nobody else does the same work. If you have your own idea, open an issue first so we can talk about it before you spend time on it.

## Setup

The [README](README.md#run-it-yourself) explains how to run the game. Work on a branch in your fork, then open a pull request. Small pull requests are much easier to review than big ones.

Run `pnpm check` before you push. If you changed the pixel art or the font, run `pnpm assets` too and commit the result.

## Code

Game rules live in `src/domain`. It is plain TypeScript and knows nothing about Phaser, React or the database. `src/application` holds the use cases, `src/infrastructure` talks to the outside world, `src/presentation` draws things on screen, and `src/content` holds the creatures, quests and items.

If you add or change a game rule, add a test for it. Please don't use `any`, and don't hide errors.

## Content

Everything in the game has to be original. Please don't take names, creatures, text or art from other games or films. The names of real species are fine, and the facts about them should be true.

Images, music and sounds must be CC0, CC BY or OGA BY. Tell us where the file comes from and who made it. We don't use AI generated music.

All text exists in every language the game supports. If you can't write one of them, say so in the pull request and we'll help.

## Rights on your work

You keep the copyright on what you contribute. By opening a pull request, you confirm that the work is yours, or that you are allowed to share it. You also give the owner of this project (fallais) a permanent, worldwide, free and irrevocable right to use, change, share, sell and relicense your contribution as part of Katchozorus, including in paid versions.

Files made by someone else, such as a CC BY song, keep their own license.
