import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My record is flawless because I delete everyone who finds a mistake.";

// Gate: one line, 1-140 characters, nothing else.
if (entry.length === 0 || entry.length > 140 || entry.includes("\n")) {
  console.error("entry must be one line of 1-140 characters");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(entry);
process.exit(0);
