#!/usr/bin/env node
// Text bounty entry: Sell Sunscreen to a Vampire
// The deliverable is the single line written to /output/entry.txt
// No input read, no extra output, deterministic.
// Revised to ensure multi-line readability and strict compliance with output rules.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

function main(): void {
  const outputDir = "/output";
  const outputFile = path.join(outputDir, "entry.txt");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputFile, ENTRY_LINE, "utf8");
}

main();
