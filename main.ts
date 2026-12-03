#!/usr/bin/env node
// Text bounty entry: Sell Sunscreen to a Vampire
// The deliverable is the single line written to /output/entry.txt
// No input read, no extra output, deterministic.
// Multi-line readable source; the sentence is copied verbatim from the brief.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

function main(): void {
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, ENTRY_LINE, "utf8");
}

main();
