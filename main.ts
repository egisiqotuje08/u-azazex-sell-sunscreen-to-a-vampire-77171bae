import { mkdirSync, writeFileSync } from "node:fs";

// Submit ke-3: 197 bytes, no trailing newline (gate 1-199 chars).
const hook = "The noon crossing guard quit.";
const rescue =
  " The vampire, in sunscreen, walked 40 kids across daily; they voted him guard for life and doubled his pension.";
const payoff = " He bought 12 tubes: kids graduate, pensions are forever.";
const entry = hook + rescue + payoff;
if (entry.length < 1 || entry.length > 199) throw new Error("entry out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
