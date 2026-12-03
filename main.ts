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
  const outDir = "/output";
  const outPath = path.join(outDir, "entry.txt");

  // Ensure output directory exists
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Write the exact entry line, UTF-8, no trailing newline
  fs.writeFileSync(outPath, ENTRY_LINE, { encoding: "utf8" });
}

main();
