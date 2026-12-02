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
  const candidates = ["input.txt", "input.json", "input.md", "input"];
  for (const name of candidates) {
    const p = path.join(INPUT_DIR, name);
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, "utf8");
    }
  }
  // fall back to first regular file found
  const entries = fs.readdirSync(INPUT_DIR);
  for (const name of entries.sort()) {
    const p = path.join(INPUT_DIR, name);
    const st = fs.statSync(p);
    if (st.isFile()) {
      return fs.readFileSync(p, "utf8");
    }
  }
  return "";
}

function transform(text: string): string {
  // Normalise line endings, trim trailing whitespace per line, drop
  // leading/trailing blank lines, then join with "\n".
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const trimmed = lines.map((l) => l.replace(/\s+$/, "").replace(/^\s+/, ""));
  while (trimmed.length && trimmed[0] === "") trimmed.shift();
  while (trimmed.length && trimmed[trimmed.length - 1] === "") trimmed.pop();
  return trimmed.join("\n");
}

function main(): void {
  const text = readInput();
  const out = transform(text);
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(OUTPUT_DIR, "output.txt"), out, "utf8");
}

main();
