#!/usr/bin/env node
// Text bounty entry: the whole deliverable is the one line below.
// The entrypoint writes the winning line to /output/entry.txt, byte-for-byte.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "SPF 50. One coat and the sun stops being your landlord: you walk out at noon, queue for bread like everyone else, and nobody checks your reflection.";

function main(): void {
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, LINE, "utf8");
}

main();
// revised in build pass 2: tightened output
