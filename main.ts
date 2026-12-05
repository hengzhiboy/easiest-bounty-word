// The Easiest Bounty in the World — one word, nothing else.
//
// The entry is a single word written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, standard library only, no network, fully deterministic:
// every run writes the exact same bytes.
//
// Why this word: "sonder" is the realisation that each random passerby
// is living a life as vivid and complex as your own. A whole philosophy
// of strangers in six letters — beautiful, strange, and instantly felt
// by anyone who has ever looked at a crowd and wondered.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "sonder";

// The gate: exactly one word, 1–280 characters, not only white space.
// Anything else fails loudly instead of shipping a broken entry.
// A single-word check in one place, so the rule cannot drift:
// length bounds first, then no whitespace anywhere in the word.
const isOneWord =
  WORD.length >= 1 &&
  WORD.length <= 280 &&
  /\S/.test(WORD) &&
  !/\s/.test(WORD);
if (!isOneWord) {
  throw new Error(
    `entry must be exactly one word of 1-280 characters, got ${JSON.stringify(WORD)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
