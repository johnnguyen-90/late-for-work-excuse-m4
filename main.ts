import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line Only: The Late-for-Work Excuse Contest.
//
// v2: the washing machine flooded the hallway, so the morning commute turned
// into a rescue mission — shoes fished out one at a time, like hostages.
// A real morning disaster, one concrete picture, and the comparison lands
// the laugh: nobody negotiates with a flood, you just evacuate the footwear.
// Fresh angle (no traffic, no alarm, no flat tyre), delivered straight-faced
// at the office door. v1's runaway vacuum was the same family of joke with
// a gentler twist; this one escalates harder and strays further from cliché.
const LINE =
  "Sorry I'm late — the washing machine flooded the hallway, and I had to rescue my shoes one at a time like hostages.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The gate, checked before anything is written: UTF-8 text of 1 to 120
// characters, a single line, and not only white space. The v2 line is 115
// characters — inside the cap, one breath, setup and payoff in a single line.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

// Verification step: after writing, read the file back from disk and run the
// full gate over what actually landed there, so a truncated or mangled write
// can never slip through as the entry.
function verifyEntry(file: string): void {
  const written = readFileSync(file, "utf8");
  checkLine(written);
  if (written !== LINE) {
    throw new Error("written entry does not match the intended line");
  }
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  verifyEntry(file);
}

main();
