// Wallet Horoscopes for Next Week — make.fun entry.
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen for the funniest line that still rings painfully true.
// Node 22, stdlib only. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week, Venus blesses your wallet with one green candle, then charges you $47 in gas to admire it.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 140 characters,
// not only white space, and the brief caps the line at 20 words.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140 characters`);
}
if (words > 20) {
  throw new Error(`entry has ${words} words, over the 20-word cap`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
  throw new Error("entry must not start/end with whitespace or contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`${ENTRY.length} chars, ${words} words`);
