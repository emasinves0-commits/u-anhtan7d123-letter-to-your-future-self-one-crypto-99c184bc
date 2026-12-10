// Letter to Your Future Self: One Crypto Lesson
// Revision candidate S1f (rev-stage): S1e sharpened with the
// battery-dies beat and a vow closing ("she will open a door,
// not stare at a dark screen"). GLM duel: 2-0 avg 2.0 vs S1e,
// split 1-1 vs control G3 — sub-gate, staged for parent/Tuan.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter this entry exists to deliver (gate: 1-500 characters).
const LETTER = `Dear future me,

When Uncle Ray died, his coins stayed visible, locked forever. We could see $18,400 and touch none of it; at the funeral lunch his phone showed the balance, glowing beside the sandwiches. Then the battery died, and the number went dark. I had teased him for keeping the words in his head. That week I put mine on paper, sealed them with my sister, and watched her open a test wallet to prove it worked. If I go first, she will open a door, not stare at a dark screen.

— Me, at 31`;

const OUTPUT_NAME = "entry.txt";
const MAX_CHARS = 500;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function sanityCheck(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} gate`);
  }
  if (!text.startsWith("Dear future me")) {
    throw new Error("entry must open as a letter to the future self");
  }
}

function deliver(): void {
  sanityCheck(LETTER);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, LETTER, "utf8");
  chmodSync(target, 0o644);
  const bytes = Buffer.byteLength(LETTER, "utf8");
  console.log(`wrote ${bytes} bytes (${LETTER.length} chars) to ${target}`);
}

deliver();
