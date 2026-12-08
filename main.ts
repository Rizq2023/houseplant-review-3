// A potted plant grades the human who keeps it alive, barely.
// Running this file drops that single review line into the output
// folder the harness reads. Nothing is fetched and nothing is asked
// of the environment: the verdict below is fixed, word for word.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const verdict =
  "Two stars. He waters me when rent is due, turns my bald side to the wall, and has promised me a bigger pot for two years; my roots now hold the exact shape of that promise.";

const limit = 199;
if (verdict.length === 0 || verdict.length > limit) {
  throw new Error(`review must run 1-${limit} characters, not ${verdict.length}`);
}

// The gate wants one clean line, so reject anything that would
// smuggle in a second one or pad the first with stray spacing.
if (verdict.trim().length === 0) {
  throw new Error("review must not be only white space");
}
if (verdict.includes("\n") || verdict.includes("\r")) {
  throw new Error("review must stay on a single line");
}
if (verdict !== verdict.trim()) {
  throw new Error("review must not open or close with white space");
}
if (/\t/.test(verdict) || / {2,}/.test(verdict)) {
  throw new Error("review must not carry tabs or doubled spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict, "utf8");

// Read the file straight back: what the judge opens has to match
// the verdict above byte for byte, with no newline tacked on.
const landed = readFileSync("/output/entry.txt", "utf8");
if (landed !== verdict) {
  throw new Error(
    `read-back mismatch: expected ${verdict.length} characters, found ${landed.length}`,
  );
}
console.log(`wrote ${verdict.length} characters to /output/entry.txt`);
