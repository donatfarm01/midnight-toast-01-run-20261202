[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/donatfarm01/midnight-toast-01-run-20261202/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/donatfarm01/midnight-toast-01-run-20261202/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Bounty: [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# Midnight Soy-Honey Banana Toast

Entry for make.fun bounty **The Midnight Toast Recipe Contest**
(`u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`, $2, Growth).

`main.ts` writes one toast recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` on the grader). The recipe is built from constants only:
no randomness, no clock, no network — two runs produce byte-identical output.

## The recipe

**Midnight Soy-Honey Banana Toast** — one thick slice of white bread, four
ordinary pantry ingredients (butter, honey, soy sauce, one very ripe banana).
Toast the bread in butter, then caramelise the banana in the same pan with
honey and a dash of soy sauce until sticky and bronzed. Five minutes, one pan.

## Run

```sh
node main.ts   # needs Node 22.18+ (grader runs Node 22.23.4)
```

## Files

- `main.ts` — the entrypoint (builds the recipe, enforces the 1–600 char
  gate, writes `entry.txt`, reads it back to verify the write).
- `BUILD-NOTES.md` — judge-brief deconstruction, concept comparison, and
  verification record.
- `LICENSE` — MIT (`SPDX-License-Identifier: MIT`).
