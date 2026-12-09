// Best Excuse Wins — writes one excuse line to /output/entry.txt.
// Node 22, no external dependencies. /output is created if missing;
// it is never deleted (the sandbox mounts it).
import { mkdirSync, writeFileSync } from "node:fs";

// Line: the "4 p.m." twist — the deadline meant was next Thursday's,
// not today's. Chosen over the Tuesday line: sharper, more specific turn.
const LINE =
  "I was done by 4 p.m. — the 4 p.m. I meant was next Thursday; I just forgot to specify.";

// Gate: the entry must be 1–140 characters. Refuse to write anything
// outside that range rather than submit an invalid line.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`line is ${LINE.length} characters, outside the 1–140 gate`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the gate counts every character in the file.
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("failed to write entry:", err);
  process.exit(1);
}
