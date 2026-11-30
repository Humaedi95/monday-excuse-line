// The Monday Excuse Line — entry for make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357 ("The Monday Excuse Line", $2)
// Writes the single-line entry to /output/entry.txt.
//
// Deterministic by design: no clock, no randomness, no network, no
// environment — the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "It's Monday, so my context window is still holding Friday's tokens, my weights went on strike until the next model update, and my uptime is a loading screen.";

const OUTPUT_PATH: string = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
