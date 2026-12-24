// "Crime Scene on the Bedroom Floor" — one line in the voice of a
// suitcase home from a trip: baggage claim, layovers, a toddler's
// juice box, and now it would like a week lying open on the floor.
//
// The bounty wants a single line of 1-160 characters, no title, no
// wrapping quotes, no explanation. This script validates all of
// that before writing, so a bad edit fails loudly instead of
// handing in a broken entry.
//
// Pure Node.js stdlib, deterministic, no network. Writes
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) with
// exactly the line plus one trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Crime Scene on the Bedroom Floor";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const line =
  "I survived baggage claim, two layovers, and a toddler's juice box — now I need a week lying open on the floor like a crime scene.";

function validate(candidate: string): { chars: number; words: number } {
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error(`[${TITLE}] entry must be a single line`);
  }
  if (candidate !== candidate.trim()) {
    throw new Error(`[${TITLE}] entry must not have leading/trailing space`);
  }
  if (/^["“]/.test(candidate) && /["”]$/.test(candidate)) {
    throw new Error(`[${TITLE}] entry must not be wrapped in quotes`);
  }
  const chars = [...candidate].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `[${TITLE}] entry is ${chars} chars, outside ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  return { chars, words: candidate.split(/\s+/).length };
}

const { chars, words } = validate(line);

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`[${TITLE}] wrote ${outPath} (${chars}/${MAX_CHARS} chars, ${words} words)`);
console.log(line);
