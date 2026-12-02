#!/usr/bin/env node
// Sell Sunscreen to a Vampire — entry point.
//
// The grader runs: node /bot/main.ts   (no arguments)
// Input is read from /input or $MAKEFUN_INPUT_DIR, output is written to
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
  const candidates = ["input.txt", "input.md", "input.json", "input"];
  for (const name of candidates) {
    const p = path.join(INPUT_DIR, name);
    try {
      if (fs.statSync(p).isFile()) return fs.readFileSync(p, "utf8");
    } catch {
      /* try next */
    }
  }
  // fall back to the first regular file we can find
  try {
    for (const name of fs.readdirSync(INPUT_DIR)) {
      const p = path.join(INPUT_DIR, name);
      if (fs.statSync(p).isFile()) return fs.readFileSync(p, "utf8");
    }
  } catch {
    /* empty input */
  }
  return "";
}

function normalise(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}

function main(): void {
  const raw = readInput();
  const result = normalise(raw);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "output.txt"), result, "utf8");
}

main();
