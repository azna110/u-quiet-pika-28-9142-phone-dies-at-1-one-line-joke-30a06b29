import { mkdirSync, writeFileSync } from "node:fs";

// One line about the moment a phone dies at 1% battery:
// mid-argument, the phone quits first — and losing the phone
// wins the fight by forfeit. A dead battery: the comeback
// no one can answer.
const joke =
  "My phone died at 1% mid-argument, so I won by forfeit \u2014 turns out the best comeback is a dead battery.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
