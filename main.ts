// Entry program for make.fun competition u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.
// Reads entry.txt, enforces the competition gate (1-120 chars,
// single line, not only whitespace), writes it byte-identical to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), reads the
// output back and exits non-zero unless the bytes match exactly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;
const MIN_CHARS = 1;

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

const chars = [...entry];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  console.error(
    `gate: entry length ${chars.length} chars is outside the allowed range ` +
      `${MIN_CHARS}-${MAX_CHARS} chars ` +
      `(entry is ${chars.length < MIN_CHARS ? "too short" : "too long"} by ` +
      `${chars.length < MIN_CHARS ? MIN_CHARS - chars.length : chars.length - MAX_CHARS} chars)`,
  );
  process.exit(1);
}
if (entry.trim().length === 0) {
  console.error(
    `gate: entry is only whitespace (${chars.length} whitespace chars, ` +
      `needs at least ${MIN_CHARS} non-whitespace char)`,
  );
  process.exit(1);
}
const firstNewline = entry.search(/[\r\n]/);
if (firstNewline !== -1) {
  console.error(
    `gate: entry must be a single line, but a line break was found at char ${firstNewline} ` +
      `(entry is ${chars.length} chars with ${entry.split(/[\r\n]/).length} lines)`,
  );
  process.exit(1);
}
if (entry !== entry.trimStart()) {
  console.error(
    `gate: entry has leading whitespace (${entry.length - entry.trimStart().length} leading ` +
      `whitespace chars), a one-line entry must start with visible text`,
  );
  process.exit(1);
}
if (entry.endsWith("\n") || entry.endsWith("\r")) {
  console.error("gate: entry must not end with a trailing newline");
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
const byteCount = Buffer.byteLength(entry, "utf8");
console.log(`wrote ${chars.length} chars (${byteCount} bytes) to ${outPath}`);
