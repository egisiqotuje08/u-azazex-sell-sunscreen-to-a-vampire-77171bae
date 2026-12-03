import { mkdirSync, writeFileSync } from "node:fs";

// Submit ke-2: 191 bytes, no trailing newline (gate 1-199 chars).
const hook = "Fire drill, noon, $200 fine for no-shows.";
const rescue =
  " The vampire wore sunscreen and carried Mrs. Lee down 4 floors; the building waived his rent.";
const payoff = " He bought 12 tubes: drills are monthly, rent is forever.";
const entry = hook + rescue + payoff;
if (entry.length < 1 || entry.length > 199) throw new Error("entry out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
