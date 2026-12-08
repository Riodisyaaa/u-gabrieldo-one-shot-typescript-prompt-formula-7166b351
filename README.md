# One-Shot TypeScript Prompt Formula

[![Bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Riodisyaaa/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Riodisyaaa/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

## What it is

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot. It sets the agent's role, bans every typing escape hatch (`any`, `@ts-ignore`, `@ts-expect-error`, `as unknown as`, non-null `!`), demands explicit error handling and real tests, and ends with a non-negotiable verification loop: `tsc --noEmit` clean, lint clean, tests green, a smoke check of the main flow, and a short proof list before the app may be called shipped. Project-specific slots are `[BRACKETS]` — app name, description, stack, and commands — so the same formula works on any project.

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` (creating `/output` if needed) and prints a short confirmation with the character count. The output is deterministic: running it twice produces byte-identical files.
