import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one line, 162 characters / 162 bytes (gate: 1-199 characters).
// No trailing newline: the file must contain exactly this text.
// Final text chosen after coordinator duel: H2H 10-2 vs original text and Astra 9.5/10.
const entry =
  "The vampire ice-cream man worked nights for 80 years. He bought SPF 50 sunscreen; it unlocked the noon route: 40 kids, zero leftovers. He bought a second freezer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
