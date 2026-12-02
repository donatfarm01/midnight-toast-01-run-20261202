// SPDX-License-Identifier: MIT
// Midnight Soy-Honey Banana Toast — make.fun program/v1 entry.
// Writes one toast recipe (1-600 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: pure constants, no randomness, no clock, no network, and no
// environment reads besides the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Midnight Soy-Honey Banana Toast";

// One slice of bread + four ordinary pantry ingredients (butter, honey,
// soy sauce, banana). Steps in the order a first-time cook follows them.
const STEPS: string[] = [
  "Toast one thick slice of white bread in 1 tbsp butter until golden and crisp at the edges.",
  "In the same pan, melt 1 tbsp more butter with 1 tsp honey and 1/2 tsp soy sauce.",
  "Lay in one very ripe banana, sliced lengthways, and fry 2 minutes, turning once, until sticky, bronzed and dripping with salty-sweet caramel.",
  "Pile the banana onto the toast, spoon over every drop of pan syrup and eat at once: crisp edges, molten middle, honeyed salt on your lips.",
];

const CLOSER = "Five minutes, one pan, no skill needed.";

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function buildEntry(): string {
  return `${TITLE}\n${STEPS.join(" ")} ${CLOSER}`;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const entry = buildEntry();
  if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
    throw new Error(
      `entry is ${entry.length} chars, outside the 1-600 gate`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, entry, "utf8");
  // verifyWritten: read the file back and fail loudly on any mismatch, so a
  // silent partial write can never pass as a good entry.
  const written = readFileSync(path, "utf8");
  if (written !== entry) {
    throw new Error("read-back mismatch: entry.txt differs from the built entry");
  }
  console.log(`wrote ${entry.length} chars to ${path}`);
  console.log(`verified read-back: ${written.length} chars, byte-identical`);
}

main();
