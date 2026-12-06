// Bitcoin Price Tomorrow: One Number, One Reason — chosen variant (vA of three; see NOTES.md for why it won).
// Competition: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f (make.fun, program/v1).
// Call: $45,750 for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07.
// Thesis: the 5 Dec capitulation wick to $40,833 flushed leveraged longs; reclaiming
// the 4 Dec close of $45,500 puts the $45,937 high back in play.
// The other two variants live in vA/, vB/, vC/ as standalone programs.
//
// The program writes exactly the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt, the grader's gate: UTF-8 text of 1 to 280 characters,
// not only white space) and prints exactly that text to stdout. It uses no network,
// no randomness, no clock and no environment input beyond the output directory, so
// two runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: the whole submission, and nothing else.
const ENTRY: string = "Bitcoin closes tomorrow at $45,750: the 5 Dec wick to $40,833 flushed leveraged longs, and reclaiming the 4 Dec close of $45,500 puts the $45,937 high back in play.";

// The gate allows 1 to 280 characters. Count code points (so a multi-byte
// character counts as the characters a reader sees), and fail loudly instead
// of shipping an invalid entry.
const MAX_CHARS: number = 280;
const charCount: number = [...ENTRY].length;
// The entry is one line: a newline or carriage return would break the
// gate's single-line shape even inside the character limit, so reject
// it here instead of shipping it.
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: ${charCount} characters, gate allows 1-${MAX_CHARS}, single line`,
  );
}

// The output directory: the grader's /output, overridable for local checks.
const OUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUT_PATH: string = `${OUT_DIR}/entry.txt`;

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Check the bytes as well as the text: a stray multi-byte
// character or newline must not slip through unnoticed.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUT_PATH);
  const text = raw.toString("utf8");
  if (raw.length !== Buffer.byteLength(expected, "utf8") || text !== expected) {
    throw new Error(
      `entry mismatch: ${OUT_PATH} holds ${JSON.stringify(text)} (${raw.length} bytes), expected ${JSON.stringify(expected)} (${Buffer.byteLength(expected, "utf8")} bytes)`,
    );
  }
}

// The grader's gate reads /output/entry.txt. Write the entry with no
// trailing newline, so the file holds exactly the entry.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: no newline, so stdout carries
// exactly the entry too.
process.stdout.write(ENTRY);
