// Funniest One-Line Excuse for Being Late
//
// One deadpan excuse: three alarms set, clothes laid out, out the
// door 20 minutes early — then half an hour stuck in an elevator
// with a man reheating fish, a barking dog, and a toddler pressing
// every button. All that preparation, and the morning still wins:
// the numbers do the joke, 3 alarms and 20 minutes early against
// 30 minutes lost to fish, barking, and button-mashing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. 186 characters, inside the 1-200 gate.
const LINE =
  "I set three alarms, laid out my clothes, and left 20 minutes " +
  "early, then spent half an hour in the elevator with a man " +
  "reheating fish, a barking dog, and a toddler pressing every button.";

// The gate: the entry must be 1 to 200 characters of real text.
// The line above is 186 characters, so the gate passes with room
// to spare and the program never exits on its own entry. A line
// that is empty, whitespace only, or over the limit fails loudly
// instead of writing a bad entry file.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(`entry is ${LINE.length} characters, must be 1-200`);
  process.exit(1);
}

// The grader reads /output/entry.txt; a local run can point
// MAKEFUN_OUTPUT at another path instead.
const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
