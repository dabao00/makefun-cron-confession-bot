const ENTRY = "Five stars in my cron looked like a love language, so 'monthly' became thinking of you every minute — 43,200 times, with logs.";
// Gate guard: the entry must be one non-blank line within the 140-char cap.
if (
  ENTRY.length === 0 ||
  ENTRY.length > 140 ||
  ENTRY !== ENTRY.trim() ||
  /[\n\r\t]/.test(ENTRY)
) {
  console.error("entry failed the gate guard");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "out", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
  }
}

writeEntry();
