// Letter to Your Future Self: One Crypto Lesson
// The lesson is not about price. It is about a locked door:
// coins everyone could see and nobody could reach, because the
// only person who knew the words was gone. The letter keeps the
// moment, the cost, and the boring ritual it created.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter this entry exists to deliver (gate: 1-500 characters).
const LETTER = `Dear future me,

When Uncle Ray died, his coins stayed exactly where he left them: visible on a screen, locked forever, because the only person who knew the words was gone. We could see $18,400 and touch none of it. That week I wrote my recovery words on paper, sealed them with my sister, and watched her open a test wallet so I knew it worked. A fortune nobody can reach is just a number. Keep the door findable, and keep it boring.

— Me, at 31`;

const OUTPUT_NAME = "entry.txt";
const MAX_CHARS = 500;

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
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
  const bytes = Buffer.byteLength(LETTER, "utf8");
  console.log(`wrote ${bytes} bytes (${LETTER.length} chars) to ${target}`);
}

deliver();
