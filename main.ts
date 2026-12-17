// Explain Your Job to Grandma in One Line
// One sentence, 17 words, explaining a penetration tester (ethical hacker)
// so a grandmother both understands it and laughs.
//
// The entrypoint is deliberately defensive: before writing anything, it
// re-checks the competition's hard rules against the chosen line and fails
// loudly instead of emitting an entry that would be rejected. The line
// itself is fixed text; the checks guard against accidental future edits
// (a stray second sentence, a word over the limit, a newline sneaking in)
// silently breaking an otherwise valid submission.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one line. Grandma knows burglars and open windows; "penetration
// tester" means nothing to her. The joke lands because the speaker sounds
// like the criminal while actually being the lock-checker.
const LINE =
  "Companies pay me to break into their computers first, before the real burglars find the open window.";

// Competition constraints, named so a failure message can cite them.
const MAX_WORDS = 25;
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

/** Count whitespace-separated words; empty strings count as zero. */
function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

/**
 * Count sentence-ending punctuation marks. A valid entry is exactly one
 * sentence, so the line must contain a single terminal ".", "!" or "?"
 * and it must be the final character — anything after it would start a
 * second sentence, and anything before a second terminator means the
 * line already ended once.
 */
function assertOneSentence(text: string): void {
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(
      `entry must be one sentence, found ${terminators.length} sentence terminators`,
    );
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry sentence must end with its terminator");
  }
}

/**
 * Validate the line against every hard rule of the competition and the
 * kit gate (UTF-8 text, 1-200 chars, one line). Throws with a specific
 * reason on the first violated rule; returns the measured stats so the
 * caller can log what was actually verified.
 */
function validateLine(text: string): { words: number; chars: number } {
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no newline characters");
  }

  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`,
    );
  }

  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }

  assertOneSentence(text);
  return { words, chars };
}

function main(): void {
  const { words, chars } = validateLine(LINE);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");

  console.log(LINE);
  console.log(
    `verified: one sentence, ${words}/${MAX_WORDS} words, ${chars}/${MAX_CHARS} chars -> ${OUTPUT_PATH}`,
  );
}

main();
