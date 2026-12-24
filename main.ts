// The Funniest One-Line Excuse for Being Late to Work
// make.fun bounty: u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35
// Writes exactly one original one-line excuse to /output/entry.txt
// (falling back to ./output/entry.txt when /output is not writable).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I'm late — security detained me because my badge photo looks far too awake, so they assumed I was impersonating myself.";

// --- Validation: single line, single sentence, tight, gate-safe (1-140) ---
function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
  }
  if (/[\r\n\t]/.test(entry)) throw new Error("entry must be a single line, no tabs");
  if (/ {2,}/.test(entry)) throw new Error("entry must not contain double spaces");
  if (entry !== entry.trim()) throw new Error("entry must not have leading/trailing space");
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(entry)) {
    throw new Error("entry must be a single sentence ending in . ! or ?");
  }
}

validate(ENTRY);

const candidates = ["/output/entry.txt", "./output/entry.txt"];
let written: string | null = null;
let lastError: unknown = null;

for (const path of candidates) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, ENTRY + "\n", "utf8");
    written = path;
    break;
  } catch (err) {
    lastError = err;
  }
}

if (!written) {
  console.error(`failed to write entry: ${String(lastError)}`);
  process.exit(1);
}

// Read back and verify byte-for-byte (minus the trailing newline).
const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
if (readBack !== ENTRY) {
  console.error("verification failed: file contents do not match entry");
  process.exit(1);
}

console.error(`wrote ${ENTRY.length} chars to ${written}: ${ENTRY}`);
