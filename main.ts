import { mkdirSync, writeFileSync } from "node:fs";

// Submit ke-4 finisher: noon auction shift, eyewitness cards laugh, lifetime pension payoff.

const entryText =
  "Vampire, SPF 50 on for the noon auction shift: date the vase — '1740. I was there. Lost it at cards.' Museum pays you a pension for life. Buy 12 tubes: collectors die, pensions don't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText);
