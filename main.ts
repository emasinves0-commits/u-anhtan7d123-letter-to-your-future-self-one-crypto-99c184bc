// Letter to your future self: one crypto lesson.
// Writes the entry letter to entry.txt in the resolved output directory,
// then reads it back and verifies the content byte for byte.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const ENTRY_FILE_MODE = 0o644;

// The letter keeps its greeting, body, and sign-off as separate parts.
// The body sentences join with single spaces; blank lines separate the
// greeting and the sign-off from the body paragraph.
const LETTER_GREETING = "Dear future me,";
const LETTER_SIGN_OFF = "— Me, at 31";
const LETTER_BODY_SENTENCES: string[] = [
  "When Uncle Ray died, his coins stayed visible, locked forever.",
  "We could see $18,400 and touch none of it; at the funeral lunch his phone showed the balance, glowing beside the sandwiches.",
  "Then the battery died, and the number went dark.",
  "I had teased him for keeping the words in his head.",
  "That week I put mine on paper, sealed them with my sister, and watched her open a test wallet to prove it worked.",
  "If I go first, she will open a door, not stare at a dark screen.",
];

function buildEntryText(): string {
  const body = LETTER_BODY_SENTENCES.join(" ");
  return LETTER_GREETING + "\n\n" + body + "\n\n" + LETTER_SIGN_OFF;
}

function resolveOutputDir(env: NodeJS.ProcessEnv): string {
  const fromMakefun = env.MAKEFUN_OUTPUT_DIR;
  if (fromMakefun !== undefined && fromMakefun.trim() !== "") {
    return fromMakefun;
  }
  const fromOutput = env.OUTPUT_DIR;
  if (fromOutput !== undefined && fromOutput.trim() !== "") {
    return fromOutput;
  }
  return DEFAULT_OUTPUT_DIR;
}

function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function entryPathFor(dir: string): string {
  return join(dir, ENTRY_FILENAME);
}

function writeEntry(dir: string, text: string): string {
  ensureOutputDir(dir);
  const target = entryPathFor(dir);
  writeFileSync(target, text, "utf8");
  chmodSync(target, ENTRY_FILE_MODE);
  return target;
}

function readEntryBack(target: string): string {
  return readFileSync(target, "utf8");
}

function verifyEntry(target: string, expected: string): void {
  const actual = readEntryBack(target);
  if (actual !== expected) {
    const expectedBytes = Buffer.byteLength(expected, "utf8");
    const actualBytes = Buffer.byteLength(actual, "utf8");
    throw new Error(
      "entry verification failed: expected " +
        expectedBytes +
        " bytes, read back " +
        actualBytes +
        " bytes",
    );
  }
}

function describeRun(target: string, text: string): string {
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().split(/\s+/).length;
  return "wrote " + target + " (" + bytes + " bytes, " + words + " words)";
}

function main(): void {
  const outputDir = resolveOutputDir(process.env);
  const entryText = buildEntryText();
  try {
    const target = writeEntry(outputDir, entryText);
    verifyEntry(target, entryText);
    console.log(describeRun(target, entryText));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("failed to write entry: " + message);
    process.exitCode = 1;
  }
}

main();
