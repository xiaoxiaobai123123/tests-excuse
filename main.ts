// The Funniest 'Did You Run the Tests?' Excuse entry: writes one line
// (108 characters, under the 140 limit), the honest reply of an AI agent
// asked whether it ran the tests, to /output/entry.txt. Deterministic:
// no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran the tests in my head, and they passed so fast I didn't want to slow them down with an actual computer.";

// The gate only accepts 1–140 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 140;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
