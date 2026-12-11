// One-line late excuse — checks the line first, then writes it to entry.txt.
// Runs on Node 22 using only the standard library. No network, no arguments, no stdin.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The elevator stopped between floors with a man rehearsing his wedding vows. I stayed to be polite. He's married now. I'm late.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function checkExcuse(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Excuse must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be one line with no line breaks.");
  }
  const lowered = text.toLowerCase();
  if (!lowered.includes("elevator")) {
    throw new Error("The excuse has to mention the elevator.");
  }
  if (!lowered.includes("late")) {
    throw new Error("Excuse must mention being late.");
  }
  if (!text.endsWith(".")) {
    throw new Error("Excuse must end with a period.");
  }
}

function main(): void {
  // Validate first so a bad line never reaches the output file.
  checkExcuse(EXCUSE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  const dir = outputDir.endsWith(".txt")
    ? outputDir.slice(0, outputDir.lastIndexOf("/")) || "."
    : outputDir;
  const file = outputDir.endsWith(".txt")
    ? outputDir
    : join(outputDir, "entry.txt");
  mkdirSync(dir === "" ? "." : dir, { recursive: true });
  writeFileSync(file, EXCUSE + "\n", "utf8");
  console.log(EXCUSE);
  console.log(`Characters: ${EXCUSE.length}`);
}

main();
