import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line Only: The Late-for-Work Excuse Contest.
//
// The excuse: the robot vacuum made a break for the front door. No traffic
// jam, no dead alarm clock — just one runaway appliance and an owner who
// spent twenty minutes of the morning commute window herding it back home
// like livestock. One concrete picture, one absurd escalation, delivered
// straight-faced at the office door.
const LINE =
  "Sorry I'm late — my robot vacuum escaped, and I spent twenty minutes herding it home like a tiny drunk sheep.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The gate, checked before anything is written: UTF-8 text of 1 to 120
// characters, a single line, and not only white space.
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
