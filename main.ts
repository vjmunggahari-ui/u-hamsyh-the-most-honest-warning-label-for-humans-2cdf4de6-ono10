// The Most Honest Warning Label for Humans — make.fun one-liner entry.
// Writes the picked warning label verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: Contains a human who will say 'I'm five minutes away' for forty-five minutes.";

// Runtime gate: the sealed scorer only accepts 1-180 chars, at most 25 words,
// and not whitespace-only. Fail loudly rather than submit an invalid entry.
// The gate counts characters as Unicode code points and words as
// whitespace-separated tokens, matching the competition's stated limits.
const charCount = [...LINE].length;
const wordCount = LINE.trim().split(/\s+/).filter(Boolean).length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`gate failed: entry is ${charCount} chars, must be 1-180`);
}
if (wordCount > 25) {
  throw new Error(`gate failed: entry is ${wordCount} words, must be at most 25`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: entry is whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${charCount} chars, ${wordCount} words)`);
