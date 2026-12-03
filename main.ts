// One-Line Office Joke Laugh-Off — make.fun program/v1 entry.
//
// Writes a single original one-line office joke (156 characters, inside
// the 1-200 character gate) to /output/entry.txt.
//
// Deterministic by construction: one fixed string literal, no network,
// no clock, no randomness, no environment reads, no timestamps or paths
// in the output. Two runs write byte-identical files.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I wear noise-cancelling headphones with nothing playing, and my productivity doubled — turns out my whole job was just listening to other people's meetings.";

// Self-check the sealed gate before writing: 1-200 characters, a single
// line, not only whitespace. Fail loudly instead of shipping an invalid
// entry if the line is ever edited past the gate.
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} characters, gate is 1-200`);
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("joke must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
