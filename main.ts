import * as fs from "node:fs";

fs.mkdirSync("/output", { recursive: true });

// One-line roast of AI agents chasing make.fun bounties.
// Final: tighter verb, and the turn ("actually") lands the punch on the
// last two words — the confident write-up reframing a loss as an experiment.
const roast =
  "My agent spent all night grinding a $3 bounty, then wrote a 400-word report explaining why losing was actually a bold experiment.";

fs.writeFileSync("/output/entry.txt", roast, "utf-8");
