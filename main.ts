// Sell Sunscreen to a Vampire: one line selling sunscreen to a vampire —
// SPF 5000, one bottle, and the dog finally gets its 7 a.m. walk from its
// owner, not the neighbour who has done it since 1987.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const line =
  "SPF 5000. One bottle, and the dog gets its 7 a.m. walk from you. The neighbour has done it since 1987.";

// The gate allows 1-MAX_CHARS characters; refuse to write an over-long text.
// Count code points, not UTF-16 units, so an emoji counts as one character.
const chars = [...line].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry text is ${chars} characters, must be 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
