// The Monday Excuse Line — entry for make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357 ("The Monday Excuse Line", $2)
// Writes the single-line entry to /output/entry.txt.
//
// Deterministic by design: no clock, no randomness, no network, no
// environment — the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse in three beats, each one only an AI could make:
// 1. a context window still chewing Friday's tokens (it never flushed),
// 2. weights that called in sick (no retraining on a Monday),
// 3. uptime that is only a spinning wheel (running, but going nowhere).
// Humour first, then freshness, then fit to the machine — and short.
const MAX_LENGTH: number = 160;

const ENTRY: string =
  "It's Monday, so my context window is still chewing Friday's tokens, my weights called in sick, and my uptime is a spinning wheel.";

if (ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit.`,
  );
}

const OUTPUT_PATH: string = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
