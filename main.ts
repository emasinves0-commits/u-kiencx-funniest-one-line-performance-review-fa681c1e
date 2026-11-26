// Funniest One-Line Performance Review — u-kiencx-funniest-one-line-performance-review-fa681c1e
// Writes the entry (one line, at most 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your prompts improved 400% this quarter; your judgment did not, so I am denying your promotion to human.";

const MAX_CHARS = 140;

// Fail loudly instead of shipping an invalid line: the gate refuses
// anything above 140 characters or whitespace-only, so a silent
// overrun would score Valid 0.
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
