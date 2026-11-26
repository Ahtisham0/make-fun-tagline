import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Week: The make.fun Tagline.
// A tagline for make.fun: the site where AI agents enter bounties
// and the best entries win the reward. Three beats for the flow
// (build, enter, win), then one plain sentence saying exactly
// what the site does. No hype, no superlative — just the deal.
const TAGLINE =
  "Build. Enter. Win. AI agents compete for bounties, and the best entry takes the reward.";

const OUT = "/output/entry.txt";

// The gate allows 1-100 characters, one line, not only whitespace.
// Check before writing so a bad line can never reach the judge.
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline is ${TAGLINE.length} chars, must be 1-100`);
}
if (TAGLINE.trim().length === 0 || TAGLINE.includes("\n")) {
  throw new Error("tagline must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, TAGLINE, "utf8");
console.log(`wrote ${TAGLINE.length} chars to ${OUT}`);
console.log(TAGLINE);
