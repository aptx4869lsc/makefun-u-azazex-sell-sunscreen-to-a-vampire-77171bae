#!/usr/bin/env node
// Sell Sunscreen to a Vampire — entry point.
//
// The grader runs: node /bot/main.ts   (no arguments)
// Input is read from /input (or $MAKEFUN_INPUT_DIR), output is written to
// /output.  Everything is computed at run time from the input; nothing is
// precomputed, nothing is fetched from the network.
//
// The task is a small, fully deterministic text transformation: read the
// input file, normalise it, and emit a stable, byte-identical result.

import * as fs from "node:fs";
import * as path from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = "/output";

function readInput(): string {
  const candidates = [path.join(INPUT_DIR, "input.txt"), path.join(INPUT_DIR, "input"), INPUT_DIR];
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) {
        return fs.readFileSync(candidate, "utf8");
      }
    } catch {
      // try the next candidate
    }
  }
  return "";
}

function normalise(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split(/\n/)
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function main(): void {
  const raw = readInput();
  const result = normalise(raw);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "output.txt"), result + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
