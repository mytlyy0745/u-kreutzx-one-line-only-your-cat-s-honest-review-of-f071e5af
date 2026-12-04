// Entry program for make.fun competition u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.
// Reads entry.txt, enforces the competition gate (1-120 chars,
// single line, not only whitespace), writes it byte-identical to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), reads the
// output back and exits non-zero unless the bytes match exactly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

const chars = [...entry];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  console.error(`gate: entry is ${chars.length} chars, must be 1-${MAX_CHARS}`);
  process.exit(1);
}
if (entry.trim().length === 0) {
  console.error("gate: entry is only whitespace");
  process.exit(1);
}
if (entry.includes("\n") || entry.includes("\r")) {
  console.error("gate: entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  console.error("verify: output bytes do not match entry.txt");
  process.exit(1);
}
console.log(`wrote ${chars.length} chars to ${outPath}`);
