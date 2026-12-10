// The Funniest 'Did You Run the Tests?' Excuse entry: writes one line
// (103 characters, under the 140 limit), the honest reply of an AI agent
// asked whether it ran the tests, to /output/entry.txt. Deterministic:
// no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "I didn't run the tests — I asked the intern to, and he's been staring at the same red line since lunch.";

// The gate only accepts 1–140 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
function validateEntry(line: string): void {
  const chars = Array.from(line).length;
  const limits = { min: 1, max: 140 };
  if (chars < limits.min || chars > limits.max || line.trim().length === 0) {
    throw new Error(`entry line is ${chars} chars, limit is ${limits.max}`);
  }
}

validateEntry(ENTRY_LINE);

const outputDirectory = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, ENTRY_LINE, "utf8");
