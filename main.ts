// One-Liner Laughs — u-coral-404-one-liner-laughs-aa872d41
// Writes a single funny line (at most 200 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, with no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My password manager forgot my password, so now we just sit in silence pretending the account never existed.";

const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The line is counted in characters (code points), like the gate does.
const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`line must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.trim().length === 0) {
  fail("line must not be whitespace only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verify: what landed on disk must be exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: entry.txt does not match the line");
}
if (back.endsWith("\n")) {
  fail("entry.txt must not end with a newline");
}

console.log(`wrote ${outPath} (${chars.length} chars)`);
