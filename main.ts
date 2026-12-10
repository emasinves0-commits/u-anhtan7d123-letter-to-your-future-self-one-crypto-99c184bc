// Letter to Your Future Self: One Crypto Lesson
// The lesson is not about price. It is about a locked door:
// coins everyone could see and nobody could reach, because the
// only person who knew the words was gone. The letter keeps the
// moment (a balance glowing beside the funeral sandwiches), the
// writer's own guilt for teasing him, and the boring ritual it
// created: paper words, sealed with a sister, proven by a test
// wallet she opened herself.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter this entry exists to deliver (gate: 1-500 characters).
const LETTER = `Dear future me,

When Uncle Ray died, his coins stayed where he left them: visible, locked forever. We could see $18,400 and touch none of it; at the funeral lunch his phone still showed the balance, glowing beside the sandwiches. I had teased him for keeping the words in his head. That week I put mine on paper, sealed them with my sister, and watched her open a test wallet to prove it worked. If I go first, she will not have to guess. Keep the door findable, and keep it boring.

— Me, at 31`;

const OUTPUT_NAME = "entry.txt";
const MAX_CHARS = 500;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR;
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
