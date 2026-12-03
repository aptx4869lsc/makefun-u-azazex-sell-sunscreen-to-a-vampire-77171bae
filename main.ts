#!/usr/bin/env node
// Text bounty entry: Sell Sunscreen to a Vampire
// The deliverable is the single line written to /output/entry.txt
// No input read, no extra output, deterministic.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

function main(): void {
  const outDir = "/output";
  const outFile = path.join(outDir, "entry.txt");

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8" });
}

main();
