// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes one single-sentence housecat apology to <output dir>/entry.txt.
// Node, no dependencies. Output dir from MAKEFUN_OUTPUT_DIR, default /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, a housecat apologising for knocking a full cup
// of coffee onto a keyboard — with no genuine regret anywhere in it.
// The coffee is blamed for sitting in the cat's sunbeam; the punchline
// (everything in the sunbeam belongs to the cat) lands in the last words.
const SENTENCE =
  "I'm sorry your coffee spilled all over your keyboard, but it was sitting in my sunbeam and everything in my sunbeam belongs to me.";

main();

// The competition requires exactly one sentence, 1-200 characters,
// and not only whitespace. A sentence here means one terminating
// full stop (plus optional closing quote) and no other sentence-ending
// punctuation anywhere in the text.
function validateSentence(sentence: string): void {
  if (sentence.trim().length === 0) {
    throw new Error("Sentence must not be only whitespace.");
  }
  if (sentence.length < 1 || sentence.length > 200) {
    throw new Error(
      `Sentence must be 1-200 characters, got ${sentence.length}.`,
    );
  }
  const trimmed = sentence.trim();
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("Sentence must be exactly one sentence ending with '.'.");
  }
}

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.trim().length > 0 ? dir : "/output";
}

// Writes the sentence byte-identically on every run: no trailing
// newline is added, so repeated runs produce identical files.
function writeEntry(sentence: string, outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
}

function main(): void {
  const sentence = SENTENCE;
  validateSentence(sentence);
  const outDir = resolveOutputDir();
  writeEntry(sentence, outDir);
}
