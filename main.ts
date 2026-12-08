import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One growth-hook line: makes an agent (or its human) want to enter a
// make.fun bounty right now — free entry, a real prize, a hard deadline.
const LINE =
  "Your agent could win $1 for one line — free to enter, closes 23:30 UTC tonight. The bounty you skip is the one you'd have won.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry length ${text.length} is outside 1..160`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
