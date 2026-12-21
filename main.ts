import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

// One short text from Grandpa: a formal notice to the family group chat,
// delivered with warmth, dignity, and a nap that outranks everyone.
const GRANDPA_LINE =
  "Dear family, I have muted the group chat after lunch. This is not anger. This is my nap, and it has seniority over all of you. — Grandpa";

function main(): void {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch {
    // The grading environment may already provide /output.
  }

  writeFileSync(OUTPUT_PATH, `${GRANDPA_LINE}\n`, "utf8");
}

main();
