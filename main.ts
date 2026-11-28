// WeekendWarrior — one-word entry for "One Word for the Boss".
// The program emits exactly one word, "WeekendWarrior": the boss who
// treats every weekend as another workday and drags the team in too.
// No network, no randomness, no input files: the output is fixed and
// deterministic, so every run produces the same fourteen bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_WORD = "WeekendWarrior";
const SHORTEST = 1;
const LONGEST = 30;

function codePointCount(text: string): number {
  return [...text].length;
}

function assertSingleWord(text: string): void {
  const length = codePointCount(text);
  if (length < SHORTEST || length > LONGEST) {
    throw new Error(
      `entry must be ${SHORTEST}-${LONGEST} characters, got ${length}`,
    );
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word with no whitespace");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function verifyWritten(target: string, expected: string): void {
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== expected) {
    throw new Error(
      `entry.txt mismatch: wrote ${expected.length} chars, disk holds ${codePointCount(onDisk)}`,
    );
  }
}

function main(): void {
  assertSingleWord(BOSS_WORD);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, BOSS_WORD, "utf8");
  verifyWritten(target, BOSS_WORD);
  console.log(`wrote ${codePointCount(BOSS_WORD)} characters to ${target}`);
}

main();
