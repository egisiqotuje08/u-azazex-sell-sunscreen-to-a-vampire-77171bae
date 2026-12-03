import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one line, 191 characters / 191 bytes (gate: 1-199 characters).
// No trailing newline: the file must contain exactly this text.
// Submit ke-2 text: GLM duel 48W-0L BT 0.997 margin +3.10, 12-0 vs Submit ke-1 incumbent.
const entry =
  "Fire drill, noon, $200 fine for no-shows. The vampire wore sunscreen and carried Mrs. Lee down 4 floors; the building waived his rent. He bought 12 tubes: drills are monthly, rent is forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
