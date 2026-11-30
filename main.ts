// Your Fridge's Worst Advice — make.fun bounty entry.
// Writes one line of terrible advice a smart fridge gives its owner
// to /output/entry.txt. Gate: UTF-8 text, 1-280 characters, not only
// whitespace, a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I froze your leftovers rock-solid so the germs can't move — just eat them frozen, thawing is how they escape.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
