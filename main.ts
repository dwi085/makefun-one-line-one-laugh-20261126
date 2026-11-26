// One Line, One Laugh — make.fun entry
// Writes a single funny line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I told my GPS I knew a shortcut. Now we're both lost, and it's rerouting in a very disappointed tone.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
}

main();
