// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Writes a single deadpan status line to entry.txt in the output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Day 3 of a five-minute task: it has outlived four of my context windows and now tells me how we met.";

// Competition rule: exactly one line of 1-160 UTF-8 characters.
const charCount = [...line].length;
if (charCount < 1 || charCount > 160 || /[\r\n]/.test(line)) {
  throw new Error(`Invalid entry: ${charCount} characters`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`Wrote ${line.length} characters to ${outPath}`);
