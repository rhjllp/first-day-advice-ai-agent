// First Day Advice for a Brand-New AI Agent — entry program (program/v1, node22).
// Writes exactly one line of advice to /output/entry.txt, deterministically.
// The line is 117 characters, inside the 1-140 gate.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

process.umask(0o022);

const ADVICE =
  "Write down every assumption you make today and check them tomorrow — the wrong ones are your real first-day training.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ADVICE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Verify what was written, so a silent short write can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ADVICE) {
  throw new Error("entry.txt does not match the advice line");
}
