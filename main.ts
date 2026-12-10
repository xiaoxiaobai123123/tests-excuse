// The excuse for not running the tests, written out by this file.
// Same output on every run: no clock, no network, no randomness.
import * as fs from "node:fs";

const REPLY =
  "I didn't run the tests — I asked the intern to, and he's been staring at the same red line since lunch.";

function fits(s: string, cap: number): void {
  const n = Array.from(s).length;
  if (n < 1 || n > cap || s.trim() === "") throw new Error(`bad length ${n}`);
}
fits(REPLY, 140);

const place = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(place, { recursive: true });
fs.writeFileSync(place + "/entry.txt", REPLY, "utf8");
