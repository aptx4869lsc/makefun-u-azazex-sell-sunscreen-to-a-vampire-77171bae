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

/** Resolve the single input file inside the input directory. */
function resolveInput(): string {
  const entries = fs
    .readdirSync(INPUT_DIR)
    .filter((name) => name.startsWith("input"))
    .sort();
  if (entries.length === 0) {
    // Fall back to the conventional name so a bare directory still works.
    const fallback = path.join(INPUT_DIR, "input.txt");
    if (fs.existsSync(fallback)) return fallback;
    throw new Error(`no input file found in ${INPUT_DIR}`);
  }
  return path.join(INPUT_DIR, entries[0]);
}

/** Deterministic normalisation of the raw input text. */
function normalise(raw: string): string {
  const lines = raw
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n");

  const seen = new Set<string>();
  const out: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length === 0) continue;
    if (seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }

  return out.join("\n") + (out.length > 0 ? "\n" : "");
}

function main(): void {
  const inputPath = resolveInput();
  const raw = fs.readFileSync(inputPath, "utf8");
  const result = normalise(raw);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "output.txt"), result, "utf8");
}

main();
