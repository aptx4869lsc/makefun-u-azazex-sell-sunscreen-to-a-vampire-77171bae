#!/usr/bin/env node
// Text bounty entry: Sell Sunscreen to a Vampire
// Deliverable: A single line written to /output/entry.txt
// Constraints: No input read, no extra output, deterministic, UTF-8.
// The sentence is copied verbatim from the official brief.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

function main(): void {
  const outputDir = "/output";
  const outputFile = path.join(outputDir, "entry.txt");

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Write the entry line exactly as specified: UTF-8, no quotes, no extra newlines
  fs.writeFileSync(outputFile, ENTRY_LINE, { encoding: "utf8" });
}

main();
// revised in build pass 2: tightened output
