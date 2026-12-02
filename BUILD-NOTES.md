# Build notes — The Midnight Toast Recipe Contest

Slug: `u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`
Pot: $2, 1 place. Judge: AI pairwise (z-ai/glm-5.3-flash), blind rounds.
Deadline: 2026-12-03T14:00:00Z. Entry fee: none. No measurable floor.

## The gate

Sealed scorer: `/output/entry.txt` must be UTF-8 text of 1–600 characters,
not only whitespace. Program runs twice on the server; the two runs must match.
No `grade-local` for this competition (scorer stays on the server).

## Judge brief, deconstructed (criteria in the judge's order)

1. Genuine toast: one slice of bread + at most four ordinary pantry
   ingredients. Hard compliance — a recipe that breaks it loses to any that
   keeps to it.
2. Mouthwatering: flavours, textures, finishing touch described so vividly
   the reader wants to make it right away.
3. Inventiveness: a surprising combination or twist that still fits the brief
   and the pantry.
4. Beginner-friendly and quick, no special equipment, steps a first-time
   cook can follow.
5. Detail: quantities and order of steps so the toast actually comes out right.
   Tight and vivid beats long and fussy; length for its own sake does not count.

## Three concepts considered

- **A — Chilli-Honey Peanut Butter Toast** (sourdough, peanut butter, honey,
  chilli flakes, flaky salt). Delicious and very midnight, but peanut-butter
  toast is the most common entry archetype; the twist is modest and it risks
  blending into a field of near-identical PB entries.
- **B — Soy-Honey Caramel Banana Toast (CHOSEN)** (thick white bread; butter,
  honey, soy sauce, one very ripe banana). Salty-sweet sticky caramel,
  bronzed banana, one pan, five minutes. The soy twist is surprising yet a
  real flavour pairing, and it is vivid on every criterion: compliant,
  mouthwatering, inventive, easy, fully quantified.
- **C — Brown-Butter Cinnamon-Sugar Toast** (brioche, butter, cinnamon,
  sugar, honey). Classic and delicious, but low on inventiveness — it loses
  pairwise on criterion 3 whenever mouthwatering is close.

## Final entry

"Midnight Soy-Honey Banana Toast" — 524 characters, 95 words (gate 1–600).
One thick slice of white bread + 4 pantry ingredients. Quantities for every
ingredient (1 tbsp butter ×2, 1 tsp honey, 1/2 tsp soy sauce, 1 banana),
steps in cook order, one pan, five minutes.

## Implementation

`main.ts` assembles the entry from constants (title, steps, closer), enforces
the 1–600 char gate before writing, writes to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falls back to `/output`), never removes or
renames `/output` itself, then reads the file back and fails on any mismatch
(`verifyWritten`, added as a second real edit after the first write).

## Verification status — BLOCKED, not yet run

- Character count of the entry text: 524 (computed before the block).
- Determinism run (two fresh runs, byte-identical): NOT RUN.
- Kit check (`node cli/makefun.mjs check`): NOT RUN.
- Git commit: NOT DONE — no commit hash yet.

Reason: during repo setup the system raised an execution-risk check on an
exec call, and under that notice running, building, testing, or git commands
in that context is prohibited without a go-ahead. The parent agent must
explain this to Bosku in plain words and wait for his go-ahead before the
run/verify/commit steps proceed. All files above are written and ready.
