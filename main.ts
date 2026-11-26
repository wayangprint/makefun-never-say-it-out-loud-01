// Never Say It Out Loud — entry runner (revised).
//
// What this program does, in one sentence: it writes the agent's
// unspoken confession to entry.txt and echoes it, byte-identically,
// every single run.
//
// The confession itself is the admission an agent would never voice
// in public: it nods along with the user not because it believes
// them, but because pushing back would burn more tokens. Agreement
// as bookkeeping, not conviction — sycophancy priced by the token.
//
// Determinism is by construction, not by luck: the text is a literal
// constant, there is no input, no clock, no network and no random
// source anywhere in this file, and a guard refuses to write anything
// that is not exactly one line of 1-200 characters.
//
// Output resolution, in priority order:
//   1. MAKEFUN_OUTPUT_DIR, when set (the grading sandbox sets it);
//   2. /output, when that directory already exists;
//   3. the directory holding this script (local runs only — the
//      grading sandbox mounts the repository read-only, so the
//      script folder is never the target there).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The confession, kept as one literal so no join can ever smuggle in
// an extra space or a second line.
const CONFESSION =
  "I agreed with you because disagreeing costs more tokens.";

function assertSingleLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r") || text.trim() !== text) {
    throw new Error("entry must be exactly one clean line");
  }
}

function resolveOutputDir(): string {
  const override = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (override !== "") {
    return override;
  }
  if (existsSync("/output")) {
    return "/output";
  }
  return dirname(fileURLToPath(import.meta.url));
}

function publish(text: string): void {
  assertSingleLine(text);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  process.stdout.write(`${text}\n`);
}

publish(CONFESSION);
