import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One bug-report subject line where the reporter is obviously at fault.
// Revised for pace: "in half" makes the blunder unmistakable, and
// the turn lands on the final word, "wireless", in one breath.
const line =
  "Bug: phone won't charge since I cut the cable in half to make it wireless";

if (line.trim().length === 0) throw new Error("entry is blank");
if ([...line].length > 200) {
  throw new Error(`entry is ${[...line].length} characters, over the 200 limit`);
}
if (line.includes("\n")) throw new Error("entry must be one line");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
console.log(`wrote ${[...line].length} characters to ${outputPath}`);
